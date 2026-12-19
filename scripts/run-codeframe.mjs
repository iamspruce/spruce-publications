#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUB_ROOT = resolve(__dirname, '..');
const CODEFRAME_DIR = resolve(
  PUB_ROOT,
  process.env.CODEFRAME_DIR || '../codeframe',
);

if (!existsSync(CODEFRAME_DIR)) {
  console.error(
    `Could not find codeframe at ${CODEFRAME_DIR}. Clone iamspruce/codeframe next to spruce-publications or set CODEFRAME_DIR.`,
  );
  process.exit(1);
}

const [cmd, ...rest] = process.argv.slice(2);

if (cmd === 'dev') {
  const child = spawn('pnpm', ['--filter', '@codeframe/web', 'dev'], {
    cwd: CODEFRAME_DIR,
    stdio: 'inherit',
    env: {
      ...process.env,
      CF_EXAMPLES_DIR: resolve(PUB_ROOT, 'publications'),
      CF_PUBLIC_ROOT: PUB_ROOT,
    },
  });
  child.on('exit', (code) => process.exit(code ?? 0));
} else {
  const modeArgs =
    cmd === 'screenshot'
      ? ['--mode=screenshots']
      : cmd === 'capture'
        ? ['--mode=both']
        : ['--mode=videos'];

  const child = spawn(
    'node',
    [
      '--experimental-strip-types',
      resolve(CODEFRAME_DIR, 'scripts/record-demos.ts'),
      `--dir=${PUB_ROOT}`,
      ...modeArgs,
      ...rest,
    ],
    {
      cwd: CODEFRAME_DIR,
      stdio: 'inherit',
      env: process.env,
    },
  );
  child.on('exit', (code) => process.exit(code ?? 0));
}
