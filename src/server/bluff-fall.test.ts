import { describe, expect, it } from 'vite-plus/test';

import { roundOn } from './hub-screens';
import { proposalsOn, startBluff, TRUTH } from './test-bluff';

describe('the fall of the lies', () => {
  it('tells no lie before the vote, and no vote, author or truth before the run and the fall', () => {
    const { tv, lea, tom, zoe, write, voteFor, finishStep } = startBluff();

    write('girafe', 'koala');

    expect(lea.shows()).toMatchObject({ answer: 'girafe' });

    for (const screen of [tv, tom, zoe]) {
      expect(JSON.stringify(screen.shows())).not.toMatch(/girafe/iu);
    }

    zoe.send({ type: 'answer', answer: 'puma' });

    voteFor(lea, TRUTH);

    voteFor(tom, 'GIRAFE');

    const untold = { authors: [], rightAnswer: null, explanation: null };

    for (const screen of [tv, lea, tom, zoe]) {
      expect(screen.shows()).toMatchObject({ round: { step: 'vote', ...untold } });
    }

    const secret = { answer: null, gain: 0, isRight: false };
    const hidden = [secret, secret, secret];

    expect(tv.shows()).toMatchObject({ players: hidden });
    expect(zoe.shows()).toMatchObject({ stage: { players: hidden } });

    voteFor(zoe, 'GIRAFE');

    const proposals = proposalsOn(tv.shows());
    const [lie, truth] = [proposals.indexOf('GIRAFE'), proposals.indexOf(TRUTH)];
    const votes = [truth, lie, lie].map(answer => ({ answer, gain: 0, isRight: false }));

    expect(tv.shows()).toMatchObject({ players: votes, round: { step: 'run', ...untold } });

    finishStep();

    const author: Record<string, string | null> = {
      GIRAFE: 'Léa',
      KOALA: 'Tom',
      PUMA: 'Zoé',
      [TRUTH]: null,
    };

    const told = { rightAnswer: truth, authors: proposals.map(text => author[text]) };

    for (const screen of [tv, zoe]) {
      expect(roundOn(screen.shows())).toMatchObject({ step: 'fall', ...told, explanation: null });
    }

    for (const phone of [lea, tom]) {
      expect(phone.shows()).toMatchObject({
        gain: 0,
        isRight: false,
        bluff: { trapped: null },
        round: { step: 'fall', ...untold },
      });
    }

    finishStep();

    for (const screen of [tv, lea, tom, zoe]) {
      expect(roundOn(screen.shows())).toMatchObject({ step: 'reveal', ...told });
    }
  });

  it.each([
    { votes: [TRUTH, TRUTH, TRUTH], seconds: 2.7 },
    { votes: [TRUTH, 'GIRAFE', 'GIRAFE'], seconds: 3.25 },
    { votes: ['KOALA', 'PUMA', 'GIRAFE'], seconds: 4.35 },
  ])('makes its 3 lies fall in $seconds seconds after the votes $votes', ({ votes, seconds }) => {
    const { tv, players, write, voteFor, finishStep } = startBluff();

    write('girafe', 'koala', 'puma');

    for (const [index, text] of votes.entries()) {
      voteFor(players[index], text);
    }

    finishStep();

    expect(tv.shows()).toMatchObject({ round: { step: 'fall', timeLeft: seconds * 1000 } });
  });
});
