const { defineConfig } = require('eslint/config');
const expo = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expo,
  { ignores: ['node_modules/*', 'dist/*', 'android/*', 'ios/*', '.expo/*'] },
  {
    rules: {
      // Icon files are resolved by metro.config.js.
      'import/no-named-as-default-member': 'off',
      'import/no-unresolved': ['error', { ignore: ['^lucide-react-native/icons/'] }],
    },
  },
  {
    files: ['src/__tests__/**', 'jest.setup.js'],
    languageOptions: {
      globals: {
        describe: 'readonly', it: 'readonly', expect: 'readonly', jest: 'readonly', beforeEach: 'readonly',
      },
    },
  },
  { files: ['scripts/**', '*.config.js'], languageOptions: { globals: { __dirname: 'readonly' } } },
]);
