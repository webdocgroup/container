/** @type {import('jest').Config} */
process.env.TZ = 'UTC';

module.exports = {
    transform: {
        '^.+\\.tsx?$': [
            '@swc/jest',
            { jsc: { parser: { syntax: 'typescript' } } },
        ],
    },
    testEnvironment: 'node',
    rootDir: './',
    fakeTimers: {
        enableGlobally: true,
    },
};
