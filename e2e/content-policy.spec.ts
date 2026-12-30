import { expect, test } from './fixtures';

const POLICY =
  /^script-src 'self' 'nonce-(?<nonce>[\w+/=-]{22,})'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'$/u;

test('every page allows the scripts of the site only, with a new nonce each time', async ({
  request,
}) => {
  const nonces = new Set<string | undefined>();

  const paths = ['/', '/tv', '/creer', '/jouer/1234', '/nowhere'];

  for (const path of paths) {
    const response = await request.get(path);

    const policy = response.headers()['content-security-policy'] ?? '';

    expect(policy, path).toMatch(POLICY);

    nonces.add(POLICY.exec(policy)?.groups?.nonce);
  }

  expect(nonces.size).toBe(paths.length);
});
