module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'lib/**/*.js'
  ],
  testMatch: [
    '**/__tests__/**/*.spec.js'
  ],
  reporters: [
    'default',
    ['jest-ctrf-json-reporter', {
      outputFile: 'ctrf-report.json',
      outputDir: 'test-results'
    }]
  ]
};
