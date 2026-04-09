module.exports = {
    testEnvironment: 'jsdom',
    testMatch: ['**/tests/**/*.test.js'],
    collectCoverageFrom: ['js/**/*.js', '!js/config.js'],
    coverageDirectory: 'coverage',
    verbose: true,
    setupFilesAfterEnv: ['./tests/setup.js']
};
