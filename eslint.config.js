import js from '@eslint/js'
import ts from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import vue from 'eslint-plugin-vue'
import vueA11y from 'eslint-plugin-vuejs-accessibility'
import globals from 'globals'

export default [
  {
    ignores: [
      'dist/**',
      'test-results/**',
      'playwright-report/**',
      'vendor/**',
      'src/data/contentResponse.js',
      'src/data/terminalCommands.js',
      'src/data/profileResponse.*.js',
    ],
  },
  js.configs.recommended,
  ...ts.configs['flat/recommended'],
  ...vue.configs['flat/essential'],
  ...vueA11y.configs['flat/recommended'],
  {
    files: ['**/*.vue'],
    rules: {
      'vuejs-accessibility/label-has-for': ['error', { required: { some: ['nesting', 'id'] } }],
    },
  },
  {
    // Native <dialog> closes on Escape, pointer handlers are conveniences with keyboard
    // equivalents, and modal autofocus is deliberate focus management covered by e2e tests.
    files: [
      'src/App.vue',
      'src/components/{AboutDialog,OpenFolderDialog,PreferencesDialog,Splitter,TerminalPanel}.vue',
    ],
    rules: {
      'vuejs-accessibility/no-autofocus': 'off',
      'vuejs-accessibility/no-static-element-interactions': 'off',
      'vuejs-accessibility/click-events-have-key-events': 'off',
    },
  },
  {
    // Combobox pattern: focus stays on the trigger, which owns the keyboard handling and
    // exposes the active option through aria-activedescendant.
    files: ['src/components/SelectMenu.vue'],
    rules: {
      'vuejs-accessibility/no-autofocus': 'off',
      'vuejs-accessibility/click-events-have-key-events': 'off',
      'vuejs-accessibility/interactive-supports-focus': 'off',
      'vuejs-accessibility/mouse-events-have-key-events': 'off',
    },
  },
  {
    files: ['src/**/*.{ts,vue}'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['**/*.vue'],
    languageOptions: { parserOptions: { parser: tsParser } },
  },
  {
    files: ['*.config.{js,ts}', 'tests/**/*.ts', 'e2e/**/*.ts'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
]
