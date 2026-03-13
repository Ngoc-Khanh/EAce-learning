import { readdirSync, statSync } from 'fs';
import { join } from 'path';
import { pathsToModuleNameMapper } from 'ts-jest';

const foldersAtRoot = readdirSync(join(process.cwd(), 'src')).filter((name) =>
  statSync(join(process.cwd(), 'src', name)).isDirectory(),
);

const paths = Object.fromEntries(
  foldersAtRoot.flatMap((folder) => [
    [`${folder}/*`, [`${folder}/*`]],
    [folder, [folder]],
  ]),
);

const mapped = pathsToModuleNameMapper(paths, {
  prefix: '<rootDir>/',
});

export default {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: 'src',
  testRegex: '.*\\.spec\\.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  collectCoverageFrom: ['**/*.(t|j)s'],
  coverageDirectory: '../coverage',
  testEnvironment: 'node',
  moduleNameMapper: mapped,
};
