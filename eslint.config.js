'use strict';

const js = require('@eslint/js');
const security = require('eslint-plugin-security');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  security.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: { sourceType: 'commonjs', globals: { ...globals.node } },
    rules: {
      // Umbrales por defecto de ESLint, alineados con knowledge/clean-code.md
      complexity: ['warn', 20],
      'max-depth': ['warn', 4],
      'max-params': ['warn', 3],
      'max-lines-per-function': ['warn', 50],
      'max-lines': ['warn', 300],
      'no-var': 'warn',
      'prefer-const': 'warn',
      eqeqeq: 'warn',
      'no-throw-literal': 'warn',
      'prefer-promise-reject-errors': 'warn',
      'require-await': 'warn',
      'no-nested-ternary': 'warn',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
    },
  },
  { ignores: ['node_modules/', 'reportes/', 'informes/'] },
];