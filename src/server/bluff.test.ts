import { describe, expect, it } from 'vite-plus/test';

import { proposalsOn, roundOn, startBluff, TRUTH } from './test-bluff';

describe('a bluff', () => {
  it('goes from the lies to the vote, then to the points of the truth and of the traps', () => {
    const { tv, lea, tom, zoe, write, voteFor } = startBluff();

    expect(tv.shows()).toMatchObject({ round: { type: 'bluff', step: 'question', choices: [] } });

    write('Un Pélican', 'la girafe', 'Bernard-l’ermite');

    expect(tv.shows()).toMatchObject({ round: { step: 'vote' } });

    expect(proposalsOn(tv.shows()).toSorted()).toStrictEqual([
      'BERNARD-L’ERMITE',
      'GIRAFE',
      TRUTH,
      'PELICAN',
    ]);

    voteFor(lea, TRUTH);

    voteFor(tom, 'PELICAN');

    voteFor(zoe, 'PELICAN');

    expect(tv.shows()).toMatchObject({
      players: [
        { name: 'Léa', gain: 150, points: 150, isRight: true },
        { name: 'Tom', gain: 0, points: 0, isRight: false },
        { name: 'Zoé', gain: 0, points: 0, isRight: false },
      ],
      round: { step: 'reveal' },
    });

    expect([lea, tom].map(({ shows }) => shows())).toMatchObject([
      { isRight: true, bluff: { trapped: 2 } },
      { isRight: false, bluff: { trapped: 0 } },
    ]);
  });

  it.each([
    { pace: 'fast', write: 30, vote: 20 },
    { pace: 'normal', write: 45, vote: 30 },
    { pace: 'relaxed', write: 60, vote: 45 },
  ])('gives $write seconds to write and $vote to vote when it is $pace', ({ pace, ...seconds }) => {
    const { tv, wait } = startBluff({ pace });
    const [write, vote] = [seconds.write * 1000, seconds.vote * 1000];

    expect(tv.shows()).toMatchObject({ round: { timeLeft: write, fullTime: write } });

    wait(write - 1);

    expect(tv.shows()).toMatchObject({ round: { step: 'question' } });

    wait(1);

    expect(tv.shows()).toMatchObject({
      round: { step: 'vote', timeLeft: vote, fullTime: vote },
    });

    wait(vote - 1);

    expect(tv.shows()).toMatchObject({ round: { step: 'vote' } });

    wait(1);

    expect(tv.shows()).toMatchObject({ round: { step: 'reveal' } });
  });

  it.each([
    { what: 'the truth', lie: 'un LAMA' },
    { what: 'one of its other wordings, with a typo', lie: 'l’alpga' },
    { what: 'the lie of someone else', lie: 'La Giraffe' },
  ])('refuses $what, always in the same way, until another lie', ({ lie }) => {
    const { tv, lea, tom, answer } = startBluff();

    answer(lea, 'girafe');

    answer(tom, lie);

    expect(tom.shows()).toMatchObject({ answer: null, bluff: { takenLie: lie, ownLie: null } });
    expect(tv.shows()).toMatchObject({ players: [{}, { hasAnswered: false }, {}] });

    answer(tom, 'Ornithorynque');

    expect(tom.shows()).toMatchObject({ answer: 'Ornithorynque' });
  });

  it('takes one lie of 26 characters at most from each player', () => {
    const { lea, answer } = startBluff();

    answer(lea, 'x'.repeat(27));

    expect(lea.shows()).toMatchObject({ answer: null });

    answer(lea, 'y'.repeat(26));

    answer(lea, 'girafe');

    expect(lea.shows()).toMatchObject({ answer: 'y'.repeat(26) });
  });

  it.each([
    { lies: [], proposals: ['AUTRUCHE', 'BOEUF', TRUTH, 'ZEBRE'] },
    { lies: ['Zebre', 'autruches'], proposals: ['AUTRUCHES', 'BOEUF', TRUTH, 'ZEBRE'] },
    { lies: ["L'âne", 'koala', 'puma'], proposals: ['ANE', 'KOALA', TRUTH, 'PUMA'] },
    { lies: ["l'", 'koala', 'puma'], proposals: ['KOALA', TRUTH, 'L’', 'PUMA'] },
  ])('completes the lies $lies up to 4 proposals', ({ lies, proposals }) => {
    const { tv, players, write, wait } = startBluff();

    write(...lies);

    wait(45_000);

    const shown = proposalsOn(tv.shows());

    expect(shown.toSorted()).toStrictEqual(proposals);

    for (const player of players) {
      expect(proposalsOn(player.shows())).toStrictEqual(shown);
    }
  });

  it('takes one vote from each player, never for their own lie', () => {
    const { lea, tom, zoe, answer, write, voteFor, wait } = startBluff();

    write('girafe', 'koala');

    wait(45_000);

    voteFor(lea, 'GIRAFE');

    answer(lea, 4);

    answer(lea, 'koala');

    expect(lea.shows()).toMatchObject({ round: { step: 'vote' }, answer: null });

    voteFor(lea, 'KOALA');

    voteFor(lea, TRUTH);

    voteFor(zoe, TRUTH);

    voteFor(tom, 'GIRAFE');

    expect(lea.shows()).toMatchObject({ gain: 25, isRight: false, bluff: { trapped: 1 } });
    expect(tom.shows()).toMatchObject({ gain: 25, isRight: false, bluff: { trapped: 1 } });
    expect(zoe.shows()).toMatchObject({ gain: 100, isRight: true, bluff: { trapped: null } });
  });

  it('tells no lie before the vote, and no author, vote or truth before the result', () => {
    const { tv, lea, tom, zoe, write, voteFor } = startBluff();

    write('girafe', 'koala');

    expect(lea.shows()).toMatchObject({ answer: 'girafe' });

    for (const screen of [tv, tom, zoe]) {
      expect(JSON.stringify(screen.shows())).not.toMatch(/girafe/iu);
    }

    zoe.send({ type: 'answer', answer: 'puma' });

    voteFor(lea, TRUTH);

    voteFor(tom, 'GIRAFE');

    for (const screen of [tv, lea, tom, zoe]) {
      expect(screen.shows()).toMatchObject({
        round: { step: 'vote', authors: [], rightAnswer: null, funFact: null },
      });
    }

    const secret = { answer: null, gain: 0, isRight: false };
    const hidden = [secret, secret, secret];

    expect(tv.shows()).toMatchObject({ players: hidden });
    expect(zoe.shows()).toMatchObject({ stage: { players: hidden } });
    expect(lea.shows()).toMatchObject({ gain: 0, isRight: false, bluff: { trapped: null } });

    voteFor(zoe, 'GIRAFE');

    const proposals = proposalsOn(tv.shows());

    const author: Record<string, string | null> = {
      GIRAFE: 'Léa',
      KOALA: 'Tom',
      PUMA: 'Zoé',
      [TRUTH]: null,
    };

    expect(roundOn(tv.shows())).toMatchObject({
      step: 'reveal',
      rightAnswer: proposals.indexOf(TRUTH),
      authors: proposals.map(text => author[text]),
    });
  });

  it('gives back the time that was left after a pause, and refuses lies and votes meanwhile', () => {
    const { tv, lea, answer, voteFor, wait } = startBluff();

    wait(15_000);

    lea.send({ type: 'pause' });

    answer(lea, 'girafe');

    wait(60_000);

    lea.send({ type: 'resume' });

    expect(tv.shows()).toMatchObject({ round: { step: 'question', timeLeft: 30_000 } });
    expect(lea.shows()).toMatchObject({ answer: null });

    wait(40_000);

    lea.send({ type: 'pause' });

    voteFor(lea, TRUTH);

    wait(60_000);

    lea.send({ type: 'resume' });

    expect(tv.shows()).toMatchObject({ round: { step: 'vote', timeLeft: 20_000 } });
    expect(lea.shows()).toMatchObject({ answer: null });
  });

  it('gives no points when the captain skips it, and twice as many on the last question', () => {
    const { tv, lea, tom, zoe, write, voteFor, wait } = startBluff();

    const skip = () => {
      wait(1000);

      lea.send({ type: 'skip' });
    };

    write('girafe', 'koala', 'puma');

    voteFor(lea, TRUTH);

    voteFor(tom, 'GIRAFE');

    skip();

    write('girafe');

    skip();

    expect(tv.shows()).toMatchObject({
      players: [{ points: 0 }, { points: 0 }, { points: 0 }],
      round: { step: 'question', position: 3 },
    });

    for (let position = 3; position < 10; position += 1) {
      skip();
    }

    write('girafe', 'koala', 'puma');

    voteFor(lea, TRUTH);

    voteFor(tom, 'GIRAFE');

    voteFor(zoe, 'GIRAFE');

    expect(tv.shows()).toMatchObject({
      players: [{ gain: 300 }, { gain: 0 }, { gain: 0 }],
      round: { step: 'reveal', isLast: true },
    });
  });
});
