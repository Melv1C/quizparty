import { expect, join, open, openLobby, openPhone, openTv, test } from './fixtures';

test('the TV asks for the sound, then keeps its volume after a reload', async ({ page: tv }) => {
  await openTv(tv);

  const ask = tv.getByRole('button', { name: 'Active le son' });
  const volume = tv.getByRole('slider', { name: 'Volume' });
  const mute = tv.getByRole('button', { name: 'Couper le son' });

  await ask.click();

  await expect(ask).toBeHidden();

  await volume.fill('0.3');

  await mute.click();

  await open(tv, '/tv');

  await expect(volume).toHaveValue('0.3');

  await expect(mute).toHaveAttribute('aria-pressed', 'true');

  await mute.click();

  await expect(mute).toHaveAttribute('aria-pressed', 'false');
});

test('a remote page starts low, then keeps its own volume after a reload', async ({
  page: tv,
  browser,
}) => {
  const remote = await openPhone(browser, `/jouer/${await openTv(tv)}`);

  await join(remote, 'Tom');

  const ask = remote.getByRole('button', { name: 'Active le son' });
  const volume = remote.getByRole('slider', { name: 'Volume' });

  await ask.click();

  await expect(volume).toHaveValue('0.2');

  await volume.fill('0.4');

  await remote.reload();

  await ask.click();

  await expect(volume).toHaveValue('0.4');
});

test('the console names each sound that does not load, and the game goes on', async ({
  page: tv,
  browser,
}) => {
  const warnings: string[] = [];

  tv.on('console', message => {
    if (message.type() === 'warning' && message.text().includes('did not load')) {
      warnings.push(message.text());
    }
  });

  await tv.route('/sounds/join.mp3', async route => route.fulfill({ status: 404 }));

  await tv.route('/sounds/lobby.mp3', async route => route.fulfill({ body: 'not a sound' }));

  await openLobby(tv, browser);

  await expect
    .poll(() => warnings.toSorted())
    .toStrictEqual([
      'Sound join did not load: Error: HTTP 404',
      expect.stringContaining('Sound lobby did not load: EncodingError'),
    ]);
});
