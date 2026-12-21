// free signals: https://194-242-56-10.sslip.io/m/gh
import js from '@eslint/js';
import react from 'eslint-plugin-react';
import globals from 'globals';

export default [
  { ignores: ['build/', 'app/public/'] },
  js.configs.recommended,
  react.configs.flat.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node, ...globals.vitest } },
    settings: { react: { version: 'detect' } },
    rules: {
      'no-unused-vars': ['error', { ignoreRestSiblings: true }],
      'require-yield': 'off',
      'react/prop-types': 'off', // React 19 no longer checks propTypes
    },
  },
];
