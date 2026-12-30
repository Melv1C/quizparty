import { readFileSync } from 'node:fs';

import project from '~/package.json' with { type: 'json' };

const dockerfile = readFileSync('Dockerfile', 'utf8');

const versions = [
  {
    name: 'Vite+',
    expected: project.devDependencies['vite-plus'],
    inImage: /^FROM ghcr\.io\/voidzero-dev\/vite-plus:(?<version>\S+)/mu.exec(dockerfile)?.groups
      ?.version,
  },
  {
    name: 'Node',
    expected: project.devEngines.runtime.version,
    inImage: /^FROM node:(?<version>[\d.]+)/mu.exec(dockerfile)?.groups?.version,
  },
];

for (const { name, expected, inImage } of versions) {
  if (inImage !== expected) {
    console.error(
      `The production image has ${name} ${inImage ?? '(not found)'}, but package.json has ${expected}.\n` +
        `Change the ${name} version in the Dockerfile to ${expected}.`,
    );

    process.exitCode = 1;
  }
}
