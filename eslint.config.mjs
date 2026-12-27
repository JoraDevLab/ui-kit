// ESLint for the kit repository (flat config, ESLint 9). Run from the kit root: `npm run lint`.
// Formatting is left to Prettier (.prettierrc.json): none of the presets below has style rules.
import js from '@eslint/js';
import angular from 'angular-eslint';
import storybook from 'eslint-plugin-storybook';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/',
      '**/dist/',
      '**/storybook-static/',
      '**/test-results/',
      '**/.angular/',
      '**/documentation/',
      'docs-site/.astro/',
      'packages/ui-kit-core/css/',
      'packages/ui-kit-core/js/*.min.js',
      // Static HTML served to the prose stories, not Angular templates.
      'packages/ui-kit-angular/src/lib/prose/fixtures/',
      '.release/',
      '.release-*/',
    ],
  },

  // Plain JavaScript: build/release scripts and config files run on Node.
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  // Browser scripts shipped to consumers or inlined into pages.
  {
    files: [
      'packages/ui-kit-core/js/**/*.js',
      'packages/ui-kit-core/snippets/**/*.js',
      'docs-site/public/**/*.js',
      'docs-site/src/components/**/*.js',
    ],
    languageOptions: { globals: globals.browser },
    // `catch (e) {}` stays: the snippets are copied into consumer pages, some of which may
    // target browsers without optional catch binding.
    rules: { 'no-unused-vars': ['error', { caughtErrors: 'none' }] },
  },

  // TypeScript everywhere (library, stories, e2e, configs).
  {
    files: ['**/*.ts'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      // `_`-prefixed names are intentionally unused (callback signatures, destructuring).
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
    },
  },

  // Angular library: components, directives, services.
  {
    files: ['packages/ui-kit-angular/src/**/*.ts'],
    extends: [...angular.configs.tsRecommended],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/component-selector': ['error', { type: 'element', prefix: 'jui', style: 'kebab-case' }],
      '@angular-eslint/directive-selector': ['error', { type: 'attribute', prefix: 'jui', style: 'camelCase' }],
    },
  },
  {
    files: ['packages/ui-kit-angular/src/**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {
      // Warnings: the remaining hits are real keyboard gaps whose fix changes component behaviour.
      '@angular-eslint/template/click-events-have-key-events': 'warn',
      '@angular-eslint/template/interactive-supports-focus': 'warn',
    },
  },

  // Stories.
  ...storybook.configs['flat/recommended'],
);
