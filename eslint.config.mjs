import nx from '@nx/eslint-plugin';

export default [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: [
      '**/dist',
      '**/build',
      '**/vite.config.*.timestamp*',
      '**/vitest.config.*.timestamp*',
    ],
  },
  {
    files: ['**/*.ts', '**/*.js'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          depConstraints: [
            {
              sourceTag: 'scope:backend',
              onlyDependOnLibsWithTags: [
                'scope:shared',
                'scope:database',
                'scope:validations',
                'scope:services',
                'scope:backend',
              ],
            },
            {
              sourceTag: 'scope:shared',
              onlyDependOnLibsWithTags: ['scope:shared'],
            },
            {
              sourceTag: 'scope:database',
              onlyDependOnLibsWithTags: [
                'scope:shared',
                'scope:database',
                'scope:services',
                'scope:validations',
              ],
            },
            {
              sourceTag: 'scope:validations',
              onlyDependOnLibsWithTags: [
                'scope:shared',
                'scope:database',
                'scope:services',
                'scope:validations',
              ],
            },
            {
              sourceTag: 'scope:services',
              onlyDependOnLibsWithTags: [
                'scope:shared',
                'scope:database',
                'scope:services',
                'scope:validations',
              ],
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.ts', '**/*.cts', '**/*.mts', '**/*.js', '**/*.cjs', '**/*.mjs'],
    rules: {},
  },
];
