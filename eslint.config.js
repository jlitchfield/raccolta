import campo from '@campo-design/lint/eslint';

export default [
  // Built files hold Web Awesome's own code, which Campo's rules aren't for.
  { ignores: ['dist/', '.11ty-vite/'] },
  { files: ['**/*.{js,jsx}'], ...campo.configs.recommended },
];
