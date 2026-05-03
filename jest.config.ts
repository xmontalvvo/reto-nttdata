import type { Config } from 'jest';

const config: Config = {
  preset: 'jest-preset-angular',
  moduleDirectories: ['node_modules', '<rootDir>'],
  testMatch: ['**/+(*.)+(spec).+(ts)'],
  collectCoverageFrom: [
    'src/app/**/*.ts',
    '!src/app/**/*.spec.ts',
  ],
  coverageDirectory: 'coverage',
};

export default config;
