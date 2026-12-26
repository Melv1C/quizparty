import { expect, join, open, openPhone, openTv, test } from './fixtures';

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
