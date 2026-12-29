import { describe, expect, it } from 'vite-plus/test';

import { secretOn, timeLeftOn } from './hub-screens';
import { proposalsOn, roundOn, startBluff, TRUTH } from './test-bluff';

type Screens = ReturnType<typeof startBluff>;

const WAYS_OUT = [
  {
    how: 'leaves',
    remove: ({ tom }: Screens) => {
      tom.send({ type: 'leave' });
    },
  },
  {
    how: 'is kicked',
    remove: ({ lea }: Screens) => {
      lea.send({ type: 'kick', name: 'Tom' });
    },
  },
];

const authorsOn = (tv: Screens['tv']) => {
  const round = roundOn(tv.shows());

  return round?.type === 'bluff'
    ? Object.fromEntries(round.choices.map((text, index) => [text, round.authors[index]]))
    : {};
};

describe('a bluff whose players come and go', () => {
  it.each(WAYS_OUT)(
    'keeps the lie of a player who $how after writing it, and refuses it to the others',
    ({ remove }) => {
      const screens = startBluff();
      const { tv, lea, zoe, answer, write, voteFor, finishStep } = screens;

      write('girafe', 'koala');

      remove(screens);

      answer(zoe, 'Un koala');

      expect(zoe.shows()).toMatchObject({ answer: null, bluff: { takenLie: 'Un koala' } });

      answer(zoe, 'puma');

      voteFor(lea, 'KOALA');

      voteFor(zoe, 'GIRAFE');

      finishStep();

      finishStep();

      expect(authorsOn(tv)).toStrictEqual({
        GIRAFE: 'Léa',
        KOALA: 'Tom',
        PUMA: 'Zoé',
        [TRUTH]: null,
      });

      expect(tv.shows()).toMatchObject({
        players: [
          { name: 'Léa', gain: 25, points: 25 },
          { name: 'Zoé', gain: 0, points: 0 },
        ],
        round: { step: 'reveal' },
      });
    },
  );

  it.each(WAYS_OUT)(
    'counts the votes for the lie of a player who $how during the vote',
    ({ remove }) => {
      const screens = startBluff();
      const { tv, lea, zoe, write, voteFor, finishStep } = screens;

      write('girafe', 'koala', 'puma');

      voteFor(lea, 'KOALA');

      remove(screens);

      voteFor(zoe, TRUTH);

      finishStep();

      finishStep();

      expect(authorsOn(tv)).toMatchObject({ KOALA: 'Tom' });

      expect(tv.shows()).toMatchObject({
        players: [
          { name: 'Léa', gain: 0, answer: proposalsOn(tv.shows()).indexOf('KOALA') },
          { name: 'Zoé', gain: 100 },
        ],
        round: { step: 'reveal' },
      });
    },
  );

  it('makes a player who joins during the lies or the vote wait for the next question', () => {
    const { tv, lea, openPhone, answer, write, wait } = startBluff();

    const join = (name: string) => {
      const phone = openPhone(tv.code);

      phone.send({ type: 'join', name, look: {} });

      return phone;
    };

    const max = join('Max');

    answer(max, 'koala');

    write('girafe', 'panda', 'puma');

    const eva = join('Eva');

    for (const late of [max, eva]) {
      answer(late, 0);

      expect(late.shows()).toMatchObject({
        isWaiting: true,
        answer: null,
        bluff: { ownLie: null },
        round: { step: 'vote' },
      });
    }

    expect(proposalsOn(tv.shows())).not.toContain('KOALA');

    wait(1000);

    lea.send({ type: 'skip' });

    answer(max, 'koala');

    answer(eva, 'panda');

    expect(max.shows()).toMatchObject({ isWaiting: false, answer: 'koala' });
    expect(eva.shows()).toMatchObject({ isWaiting: false, answer: 'panda' });
  });

  it('gives 5 seconds to a phone that drops while writing, then 5 more at the vote', () => {
    const { tv, lea, tom, zoe, write, voteFor, wait } = startBluff();

    write('girafe', 'koala');

    zoe.close();

    wait(4999);

    expect(tv.shows()).toMatchObject({ round: { step: 'question' } });

    wait(1);

    expect(tv.shows()).toMatchObject({ round: { step: 'vote' } });

    voteFor(lea, 'KOALA');

    voteFor(tom, 'GIRAFE');

    wait(4999);

    expect(tv.shows()).toMatchObject({ round: { step: 'vote' } });

    wait(1);

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
  });

  it('does not wait at the vote for a phone gone since before the question', () => {
    const { tv, lea, tom, zoe, write, voteFor, wait } = startBluff();

    zoe.close();

    wait(6000);

    lea.send({ type: 'skip' });

    write('girafe', 'koala');

    voteFor(lea, 'KOALA');

    voteFor(tom, 'GIRAFE');

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
  });

  it('gives 5 seconds to a phone that drops during the vote, never beyond the timer', () => {
    const { tv, lea, tom, zoe, write, voteFor, wait } = startBluff();

    write('girafe', 'koala', 'puma');

    voteFor(lea, 'KOALA');

    voteFor(tom, 'GIRAFE');

    wait(timeLeftOn(tv.shows()) - 2000);

    zoe.close();

    wait(1999);

    expect(tv.shows()).toMatchObject({ round: { step: 'vote' } });

    wait(1);

    expect(tv.shows()).toMatchObject({ round: { step: 'run' } });
  });

  it('brings a phone and a TV that reload back to the step, with the lie and the vote', () => {
    const { tv, lea, tom, zoe, openTv, openPhone, openRemote, write, voteFor, wait } = startBluff();

    write('girafe', 'koala');

    const secret = secretOn(tom.shows());

    tom.close();

    wait(1000);

    const written = openPhone(tv.code, secret);

    expect(written.shows()).toMatchObject({ answer: 'koala', round: { step: 'question' } });

    zoe.send({ type: 'answer', answer: 'puma' });

    voteFor(lea, 'KOALA');

    voteFor(written, 'GIRAFE');

    written.close();

    const proposals = proposalsOn(tv.shows());

    const own = {
      answer: proposals.indexOf('GIRAFE'),
      bluff: { ownLie: proposals.indexOf('KOALA') },
    };

    for (const open of [openPhone, openRemote]) {
      const back = open(tv.code, secret);

      expect(back.shows()).toMatchObject({ ...own, round: { step: 'vote', choices: proposals } });

      back.close();
    }

    tv.close();

    expect(openTv(tv.secret).shows()).toMatchObject({
      players: [{ hasAnswered: true }, { hasAnswered: true }, { hasAnswered: false }],
      round: { step: 'vote', choices: proposals },
    });
  });

  it('reports the question as a bluff, with what the player voted for', () => {
    const { lea, tom, zoe, reports, write, voteFor, finishStep } = startBluff();

    write('girafe', 'koala', 'puma');

    voteFor(lea, 'KOALA');

    voteFor(tom, TRUTH);

    voteFor(zoe, TRUTH);

    finishStep();

    finishStep();

    lea.send({ type: 'report', reason: 'several-answers' });

    expect(lea.shows()).toMatchObject({ report: 'sent' });

    expect(reports).toMatchObject([
      { question: { type: 'bluff' }, reason: 'several-answers', answer: 'KOALA' },
    ]);
  });
});
