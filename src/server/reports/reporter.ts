import * as z from 'zod';

import { version } from '~/package.json';

import { bodyOf, commentOf, titleOf, type QuestionReport } from './issue';

const ISSUES = 'https://api.github.com/repos/Melv1C/quizparty/issues';
const PAGE = 100;

const HOUR = 60 * 60 * 1000;
const MAX_REPORTS_PER_HOUR = 30;
const MAX_REPORTS_OF_ADDRESS = 10;

const PATIENCE = 10_000;

const issueSchema = z.object({
  number: z.int(),
  title: z.string(),
  state: z.enum(['open', 'closed']),
  state_reason: z.string().nullable(),
});

type Request = (
  url: string,
  init: { method: string; headers: Record<string, string>; body?: string; signal: AbortSignal },
) => Promise<Response>;

interface Access {
  token: string;
  label: string;
  request: Request;
}

const openTracker = ({ token, label, request }: Access) => {
  const numbers = new Map<string, number>();

  const call = async (method: string, path: string, content?: object) => {
    const response = await request(`${ISSUES}${path}`, {
      method,
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}` },
      body: content && JSON.stringify(content),
      signal: AbortSignal.timeout(PATIENCE),
    });

    if (!response.ok) {
      throw new Error(`GitHub answered ${response.status}`);
    }

    const answer: unknown = await response.json();

    return answer;
  };

  const search = async (title: string, page = 1): Promise<z.infer<typeof issueSchema> | null> => {
    const query = new URLSearchParams({
      labels: label,
      state: 'all',
      per_page: String(PAGE),
      page: String(page),
    });

    const issues = z.array(issueSchema).parse(await call('GET', `?${query}`));

    const found = issues.find(issue => issue.title === title);

    return found ?? (issues.length < PAGE ? null : search(title, page + 1));
  };

  const find = async (title: string) => {
    const number = numbers.get(title);

    return number === undefined
      ? search(title)
      : issueSchema.parse(await call('GET', `/${number}`));
  };

  return async (report: QuestionReport) => {
    const title = titleOf(report.question);

    const known = await find(title);

    if (known === null) {
      const content = { title, body: bodyOf(report), labels: [label] };

      const { number } = issueSchema.parse(await call('POST', '', content));

      // WARNING: GitHub can take a moment to list a new issue: without its number, the next report opens another one
      numbers.set(title, number);

      return;
    }

    await call('POST', `/${known.number}/comments`, { body: commentOf(report) });

    if (known.state === 'closed' && known.state_reason !== 'not_planned') {
      await call('PATCH', `/${known.number}`, { state: 'open' });
    }
  };
};

/**
 * Sends the reports to GitHub, one after the other: an issue for each question, then a comment for each new
 * report. Without a token and a label, past the hourly limit of everyone or of its address, or when GitHub fails, a
 * report only goes to the logs.
 */
export function createReporter({
  token,
  label,
  request = fetch,
  log = console.warn,
}: {
  token: string | undefined;
  label: string | undefined;
  request?: Request;
  log?: (line: string) => void;
}) {
  const send = token && label ? openTracker({ token, label, request }) : null;
  let sent: { address: string; time: number }[] = [];
  let last = Promise.resolve();

  const logReport = ({ question, reason, answer }: QuestionReport, why: string) => {
    const { text, type } = question;
    const report = JSON.stringify({ question: text, type, reason, answer, version });

    log(`Question report not sent to GitHub (${why}): ${report}`);
  };

  return async (report: QuestionReport, address: string) => {
    const now = Date.now();

    sent = sent.filter(({ time }) => time > now - HOUR);

    if (send === null) {
      logReport(report, 'no token or label');

      return;
    }

    if (sent.length >= MAX_REPORTS_PER_HOUR) {
      logReport(report, 'too many this hour');

      return;
    }

    if (sent.filter(other => other.address === address).length >= MAX_REPORTS_OF_ADDRESS) {
      logReport(report, 'too many from this address this hour');

      return;
    }

    sent.push({ address, time: now });

    const sendNext = async (previous: Promise<void>) => {
      await previous;

      try {
        await send(report);
      } catch (error) {
        logReport(report, String(error));
      }
    };

    last = sendNext(last);

    await last;
  };
}
