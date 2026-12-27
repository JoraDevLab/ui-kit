// Kit rules on top of stylelint-config-standard-scss: BEM class names, colours only in custom
// properties, every feature supported by the browserslist. PREFIXED_IN_SOURCE stay hand-written
// for Sass consumers without autoprefixer; any other vendor prefix is an error.

import browserslist from 'browserslist';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const browsers = browserslist.loadConfig({ path: dirname(fileURLToPath(import.meta.url)) });

const KEBAB = '[a-z][a-z0-9]*(?:-[a-z0-9]+)*';
const MODIFIER = '[a-z0-9]+(?:-[a-z0-9]+)*';
const BEM = new RegExp(`^${KEBAB}(?:__${KEBAB})?(?:--${MODIFIER})?$`);
const SASS_NAME = new RegExp(`^_?${KEBAB}$`);

const PREFIXED_IN_SOURCE = ['background-clip', 'mask', 'backdrop-filter', 'user-select'];
const DURATION = /\b\d*\.?\d+m?s\b/;

export default {
  extends: ['stylelint-config-standard-scss'],
  plugins: ['stylelint-no-unsupported-browser-features'],
  rules: {
    'property-no-vendor-prefix': [true, { ignoreProperties: PREFIXED_IN_SOURCE.map((p) => `-webkit-${p}`) }],
    'selector-class-pattern': [BEM, { message: (c) => `Expected class "${c}" to be BEM in kebab-case` }],
    'custom-property-pattern': [
      /^_?[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/,
      {
        message: (p) => `Expected custom property "--${p}" to be kebab-case (private: --_jui-*)`,
      },
    ],
    'scss/at-mixin-pattern': [SASS_NAME],
    'scss/at-function-pattern': [SASS_NAME],
    'scss/dollar-variable-pattern': [SASS_NAME],
    'value-keyword-case': [
      'lower',
      { ignoreKeywords: ['currentColor'], ignoreProperties: [/^--jui-f-/, 'font-family'] },
    ],
    'media-feature-range-notation': 'prefix',

    // Formatting only: off.
    'alpha-value-notation': null,
    'color-function-notation': null,
    'color-function-alias-notation': null,
    'color-hex-length': null,
    'at-rule-empty-line-before': null,
    'rule-empty-line-before': null,
    'comment-empty-line-before': null,
    'declaration-empty-line-before': null,
    'custom-property-empty-line-before': null,
    'scss/dollar-variable-empty-line-before': null,
    'scss/double-slash-comment-empty-line-before': null,
    'scss/comment-no-empty': null,
    'declaration-block-single-line-max-declarations': null,

    // Colours only in custom properties (tokens). Motion: no `transition: all`, durations from
    // the --jui-dur-* tokens; an infinite loop keeps its own rhythm (it stops under reduced motion).
    'declaration-property-value-disallowed-list': [
      {
        '/^(?!--)/': [/#[0-9a-f]{3,8}\b/i, /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/],
        '/^transition(?:-property)?$/': [/\ball\b/],
        '/^(?:transition|transition-duration|animation-duration)$/': [DURATION],
        animation: [new RegExp(`^(?!.*\\binfinite\\b).*${DURATION.source}`)],
      },
      {
        message: (prop) =>
          /^(?:transition|animation)/.test(prop)
            ? `"${prop}": name the animated properties (no "all"), take durations from --jui-dur-* tokens`
            : `Hardcoded colour in "${prop}": use a --jui-* token`,
      },
    ],
    'color-named': ['never', { ignoreProperties: [/^--/] }],

    'plugin/no-unsupported-browser-features': [
      true,
      {
        browsers,
        ignorePartialSupport: true,
        ignore: ['css-nesting', 'css-when-else', 'css3-cursors'],
        severity: 'error',
      },
    ],
  },
};
