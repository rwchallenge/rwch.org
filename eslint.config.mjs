import path from 'path';
import { fileURLToPath } from 'url';

import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import ts from 'typescript-eslint';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import eslintPluginAstro from 'eslint-plugin-astro';

import { defineConfig } from 'eslint/config';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const multilineStatement = { selector: '*', lineMode: 'multiline' };

export default defineConfig(
  js.configs.recommended,
  eslintPluginPrettierRecommended,
  ...ts.configs.strict,
  ...eslintPluginAstro.configs.recommended,
  {
    name: 'Ignore patterns',
    ignores: [
      '.astro',
      '.github',
      '.vscode',
      'dist',
      'node_modules',
      'public',
      'originals',
      '.image-cache',
    ],
  },
  {
    name: 'Application rules (Astro)',
    files: ['**/*.astro'],
    plugins: {
      '@typescript-eslint': ts.plugin,
    },
  },
  {
    name: 'Application rules (Typescript)',
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: ts.parser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: dirname,
      },
    },
    plugins: {
      '@typescript-eslint': ts.plugin,
    },
    rules: {
      '@typescript-eslint/no-empty-object-type': [
        'error',
        {
          allowInterfaces: 'with-single-extends',
        },
      ],
    },
  },
  {
    name: 'Disable triple slash reference for auto-generated env.d.ts',
    files: ['src/env.d.ts'],
    rules: {
      '@typescript-eslint/triple-slash-reference': 'off',
    },
  },
  // Keep this after Prettier's preset, which disables curly.
  {
    name: 'app/statement-style',
    files: ['**/*.{ts,tsx,astro,mjs,js}'],
    plugins: { '@stylistic': stylistic },
    rules: {
      curly: ['error', 'all'],
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: multilineStatement },
        { blankLine: 'always', prev: multilineStatement, next: '*' },
      ],
    },
  },
);
