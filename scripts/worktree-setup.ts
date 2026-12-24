import { once } from 'node:events';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';

const ENV_FILE = '.env';
const FIRST_DEV_PORT = 3100;
const DEV_PORT_RANGE = 900;

async function isPortFree(port: number) {
  const server = createServer().listen(port);

  try {
    await once(server, 'listening');
  } catch {
    return false;
  }

  server.close();

  await once(server, 'close');

  return true;
}

async function pickDevPort() {
  const offset = Array.from(process.cwd(), char => char.codePointAt(0) ?? 0).reduce(
    (hash, code) => (hash * 31 + code) % 2 ** 32,
    0,
  );

  for (let i = 0; i < DEV_PORT_RANGE; i += 1) {
    const port = FIRST_DEV_PORT + ((offset + i) % DEV_PORT_RANGE);

    if (await isPortFree(port)) {
      return port;
    }
  }

  throw new Error(
    `No free port between ${FIRST_DEV_PORT} and ${FIRST_DEV_PORT + DEV_PORT_RANGE - 1}.`,
  );
}

if (!existsSync(ENV_FILE)) {
  const port = await pickDevPort();

  const content = readFileSync('.env.example', 'utf8').replace(
    /^BASE_URL=.*$/mu,
    `BASE_URL="http://localhost:${port}"`,
  );

  writeFileSync(ENV_FILE, content, { mode: 0o600 });
}

process.loadEnvFile(ENV_FILE);

console.log(`Ready. Run \`vp run dev\` and open ${process.env.BASE_URL}`);
