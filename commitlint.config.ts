import type { UserConfig } from '@commitlint/types';

const Configuration: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      1,
      'always',
      ['client', 'strapi', 'db', 'docker', 'ci', 'e2e', 'deps', 'doc'],
    ],
  },
};

export default Configuration;
