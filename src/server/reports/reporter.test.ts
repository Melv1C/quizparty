import { describe, expect, it, vi } from 'vite-plus/test';

import type { Question } from '@/features/game/engine/question';

import type { QuestionReport } from './issue';
import { createReporter } from './reporter';

const HOUR = 60 * 60 * 1000;

const QUESTION: Question = {
  type: 'choice',
  text: 'Quelle est la capitale de la Belgique ?',
  choices: ['Gand', 'Bruxelles'],
  rightAnswer: 1,
  theme: 'Géographie',
  explanation: 'Bruxelles a 19 communes.',
};

const TITLE = 'Question signalée : Quelle est la capitale de la Belgique ?';

const HOME = '192.0.2.1';

const REPORT: QuestionReport = { question: QUESTION, reason: 'wrong-answer', answer: 0 };

interface FakeIssue {
  number: number;
  title: string;
  body: string;
  labels: string[];
  state: 'open' | 'closed';
  state_reason: 'completed' | 'not_planned' | 'reopened' | null;
  comments: string[];
}

const fakeGitHub = () => {
  const issues: FakeIssue[] = [];
  const outage = { isOn: false };

  const add = (issue: Partial<FakeIssue>) => {
    const added: FakeIssue = {
      number: issues.length + 1,
      title: '',
      body: '',
      labels: [],
      state: 'open',
      state_reason: null,
      comments: [],
      ...issue,
    };

    issues.push(added);

    return added;
  };

  const list = (query: URLSearchParams) => {
    const page = Number(query.get('page'));
    const size = Number(query.get('per_page'));

    return issues
      .toReversed()
      .filter(({ labels }) => labels.includes(query.get('labels') ?? ''))
      .filter(({ state }) => query.get('state') === 'all' || state === 'open')
      .slice((page - 1) * size, page * size);
  };

  const respond = (method: string, url: URL, body: string) => {
    const [number, comments] = url.pathname.split('/').slice(5);
    const sent = JSON.parse(body) as Partial<FakeIssue>;

    if (number === undefined) {
      return method === 'POST' ? add(sent) : list(url.searchParams);
    }

    const issue = issues.find(other => other.number === Number(number))!;

    if (comments !== undefined) {
      issue.comments.push(sent.body ?? '');
    } else if (method === 'PATCH') {
      Object.assign(issue, sent, { state_reason: 'reopened' });
    }

    return issue;
  };

  const request = async (url: string, { method, body }: { method: string; body?: string }) => {
    await Promise.resolve();

    return outage.isOn
      ? new Response('', { status: 503 })
      : Response.json(respond(method, new URL(url), body ?? '{}'));
  };

  return { issues, outage, add, request };
};

const startReporter = (settings: { token?: string; label?: string } = {}) => {
  const github = fakeGitHub();
  const logs: string[] = [];

  const send = createReporter({
    token: 'secret',
    label: 'question-report',
    ...settings,
    request: github.request,
    log: line => {
      logs.push(line);
    },
  });

  const report = async (content: QuestionReport, address = HOME) => send(content, address);

  return { ...github, logs, report };
};

describe(createReporter, () => {
  it('opens an issue with the question, the reason and the answer of the player', async () => {
    const { issues, logs, report } = startReporter();

    await report(REPORT);

    expect(issues).toMatchObject([{ title: TITLE, labels: ['question-report'], comments: [] }]);

    for (const part of [
      'A · Gand',
      'B · Bruxelles',
      'Géographie',
      '19 communes',
      'Réponse fausse',
    ]) {
      expect(issues[0].body).toContain(part);
    }

    expect(logs).toStrictEqual([]);
  });

  it('says in each report whether the question was played as a bluff', async () => {
    const { issues, report } = startReporter();

    const bluff: QuestionReport = {
      ...REPORT,
      question: { ...QUESTION, type: 'bluff', otherWordings: [] },
      answer: 'GAND',
    };

    await report(REPORT);

    await report(bluff);

    expect(issues).toHaveLength(1);
    expect(issues[0].body).not.toContain('bluff');
    expect(issues[0].comments).toStrictEqual([expect.stringMatching(/bluff[^]*GAND/u)]);
  });

  it('keeps one issue for each question, even for two reports at once', async () => {
    const { issues, add, report } = startReporter();
    const other = { ...QUESTION, text: 'Quelle est la capitale de la France ?' };

    for (let i = 0; i < 100; i += 1) {
      add({ title: `Question signalée : ${i}`, labels: ['question-report'] });
    }

    const [known] = issues;

    await Promise.all([
      report(REPORT),
      report({ ...REPORT, reason: 'outdated', answer: null }),
      report({ ...REPORT, question: other }),
      report({ ...REPORT, question: { ...QUESTION, text: '0' } }),
    ]);

    expect(issues.slice(100)).toMatchObject([
      { title: TITLE, comments: [expect.stringContaining('Plus à jour')] },
      { title: 'Question signalée : Quelle est la capitale de la France ?', comments: [] },
    ]);

    expect(known.comments).toStrictEqual([expect.stringContaining('Réponse fausse')]);
  });

  it('leaves the issues of another label alone', async () => {
    const { issues, add, report } = startReporter({ label: 'question-report-staging' });

    add({ title: TITLE, labels: ['question-report'] });

    await report(REPORT);

    expect(issues).toMatchObject([
      { comments: [] },
      { title: TITLE, labels: ['question-report-staging'] },
    ]);
  });

  it.each([
    ['completed', 'open'],
    ['not_planned', 'closed'],
  ] as const)('comments on an issue closed as %s, then leaves it %s', async (reason, state) => {
    const { issues, add, report } = startReporter();

    add({ title: TITLE, labels: ['question-report'], state: 'closed', state_reason: reason });

    await report(REPORT);

    expect(issues).toMatchObject([{ state, comments: [expect.any(String)] }]);
  });

  it('sees that an issue it opened was closed since', async () => {
    const { issues, report } = startReporter();

    await report(REPORT);

    Object.assign(issues[0], { state: 'closed', state_reason: 'not_planned' });

    await report(REPORT);

    expect(issues).toMatchObject([{ state: 'closed', comments: [expect.any(String)] }]);
  });

  it.each([{ token: '' }, { label: undefined }])('only logs with %o', async settings => {
    const { issues, logs, report } = startReporter(settings);

    await report(REPORT);

    expect(issues).toStrictEqual([]);
    expect(logs).toStrictEqual([expect.stringContaining(QUESTION.text)]);
  });

  it('only logs after 30 reports in an hour', async () => {
    vi.useFakeTimers();

    const { issues, logs, report } = startReporter();

    await Promise.all(
      Array.from({ length: 31 }, async (_, i) =>
        report({ ...REPORT, question: { ...QUESTION, text: `Question ${i}` } }, `Visitor ${i}`),
      ),
    );

    expect(issues).toHaveLength(30);
    expect(logs).toStrictEqual([expect.stringContaining('Question 30')]);

    vi.advanceTimersByTime(HOUR);

    await report(REPORT);

    expect(issues).toHaveLength(31);
  });

  it('only logs after 10 reports of one address in an hour, which leaves the others their share', async () => {
    vi.useFakeTimers();

    const { issues, logs, report } = startReporter();

    const reportAll = async (count: number, address: string) =>
      Promise.all(
        Array.from({ length: count }, async (_, i) =>
          report({ ...REPORT, question: { ...QUESTION, text: `${address}, ${i}` } }, address),
        ),
      );

    await reportAll(40, 'Flooder');

    expect(issues).toHaveLength(10);
    expect(logs).toHaveLength(30);

    await reportAll(10, 'Neighbour');

    expect(issues).toHaveLength(20);

    vi.advanceTimersByTime(HOUR);

    await reportAll(1, 'Flooder');

    expect(logs).toHaveLength(30);
  });

  it('logs a report that GitHub refuses, and sends the next one', async () => {
    const { issues, outage, logs, report } = startReporter();

    outage.isOn = true;

    await report(REPORT);

    outage.isOn = false;

    expect(logs).toStrictEqual([expect.stringMatching(/503.*capitale de la Belgique/u)]);

    await report(REPORT);

    expect(issues).toHaveLength(1);
  });

  it('keeps what a player typed in a code block', async () => {
    const { issues, report } = startReporter();

    const question: Question = {
      type: 'text',
      text: 'Qui a peint la Joconde ?',
      rightAnswer: 'Léonard de Vinci',
      variants: [],
      theme: 'Art et monuments',
      explanation: 'Elle n’a pas de sourcils.',
    };

    await report({ question, reason: 'several-answers', answer: '``` @Melv1C' });

    expect(issues[0].body).toContain('\n````text\n``` @Melv1C\n````');
  });
});
