import js from '@eslint/js'
import globals from 'globals'
import reactPlugin from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import typescript from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'

export default [
  // 1. Игнорируемые файлы и папки
  {
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      '**/build/**',
      '**/coverage/**',
      '*.config.js',
      '*.config.ts'
    ]
  },

  // 2. Базовые настройки для обычного JS
  {
    files: ['**/*.{js,jsx}'],
    ...js.configs.recommended,
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },

  // 3. Настройки для TypeScript файлов (TS/TSX)
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      '@typescript-eslint': typescript,
      react: reactPlugin
    },
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      }
    },
    rules: {
      // Перенесли рекомендованные правила TS сюда, где объявлен плагин
      ...js.configs.recommended.rules,
      ...typescript.configs.recommended.rules,

      // Ваши правила
      'quotes': ['warn', 'single', {avoidEscape: true}],
      'jsx-quotes': ['warn', 'prefer-single'],
      '@typescript-eslint/no-unused-vars': 'warn',
      'no-unused-vars': 'off',
      'no-undef': 'off',
      'indent': ['warn', 2, {
        'SwitchCase': 1,
        'ignoredNodes': [
          'PropertyDefinition[decorators]',
          'PropertyDefinition[decorators] > Decorator'
        ]
      }],
      'block-spacing': ['warn', 'never'],
      'object-curly-spacing': ['warn', 'never'],
      'array-bracket-spacing': ['warn', 'never'],
      'space-before-blocks': 'warn',
      'object-curly-newline': ['warn', {'ImportDeclaration': {'minProperties': 8, 'multiline': true}}],
      'eol-last': ['warn', 'always'],
      'semi': ['warn', 'never'],
      'no-duplicate-imports': ['warn']
    }
  },

  // 4. Настройки для React (JSX/TSX)
  {
    files: ['**/*.{tsx,jsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react-refresh/only-export-components': [
        'warn',
        {allowConstantExport: false}
      ]
    }
  }
]
