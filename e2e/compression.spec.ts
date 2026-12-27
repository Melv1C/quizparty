import { expect, test } from './fixtures';

test('the server compresses its scripts and styles for the browsers that accept it', async ({
  request,
}) => {
  const home = await request.get('/');

  const page = await home.text();

  const script = /\/assets\/[^"]+\.js/u.exec(page)?.[0];
  const style = /\/assets\/[^"]+\.css/u.exec(page)?.[0];

  for (const path of [script, style]) {
    expect(path).toBeDefined();

    for (const [accepted, sent] of [
      ['br', 'br'],
      ['gzip', 'gzip'],
      ['identity', undefined],
    ] as const) {
      const response = await request.get(String(path), {
        headers: { 'Accept-Encoding': accepted },
      });

      expect(response.status()).toBe(200);

      expect(response.headers()['content-encoding'], `${path} for ${accepted}`).toBe(sent);
    }
  }
});
