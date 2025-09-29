module.exports = {
  testEnvironment: 'node',
  testMatch: [
    '**/test/**/*.test.js',
    '**/test/**/*.test.jsx',
    '**/test/**/*.test.ts',
    '**/test/**/*.test.tsx',
    '**/test/**/*.js',
    '**/test/**/*.jsx',
    '**/test/**/*.ts',
    '**/test/**/*.tsx'
  ],
  collectCoverageFrom: [
    'api/**/*.js',
    'utils/**/*.js',
    '!**/node_modules/**',
    '!**/test/**'
  ],
  testTimeout: 15000,
  // Untuk menghandle test async
  bail: 1, // Hentikan test saat ada satu yang gagal
  verbose: true // Tampilkan detail test
};