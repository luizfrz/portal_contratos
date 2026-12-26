import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const sizeLimit = (max) => ['error', { max, skipBlankLines: true, skipComments: true }]
const forbidImports = (group, message) => ({
  'no-restricted-imports': ['error', { patterns: [{ group, message }] }],
})

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'next-env.d.ts']),
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      complexity: ['error', 8],
      'max-depth': ['error', 3],
      'max-params': ['error', 3],
      'max-lines': sizeLimit(200),
      'max-lines-per-function': sizeLimit(40),
      'no-warning-comments': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
    },
  },
  { files: ['src/**/*.tsx'], rules: { 'max-lines-per-function': sizeLimit(100) } },
  { files: ['src/services/mock/seed.ts'], rules: { 'max-lines': 'off', 'max-lines-per-function': 'off' } },
  {
    files: ['src/domain/**'],
    rules: forbidImports(
      ['react', 'react-dom', 'next', 'next/*', '**/services/**', '**/components/**', '**/screens/**', '**/hooks/**'],
      'The domain must not depend on UI, framework or services.',
    ),
  },
  {
    files: ['src/app/**', 'src/screens/**', 'src/components/**', 'src/hooks/**'],
    rules: forbidImports(['**/services/mock', '**/services/mock/**', '**/services/http', '**/services/http/**'], 'Depend on services/portal.'),
  },
])
