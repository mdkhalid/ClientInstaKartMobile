/** @type {import('jest').Config} */
module.exports = {
  roots: ['<rootDir>'],
  testEnvironment: 'jsdom',
  testPathIgnorePatterns: ['node_modules', '.expo'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^react-native$': 'react-native',
    '^react-native-gesture-handler$': 'react-native-gesture-handler',
  },
  transform: {
    '^.+\\.js$': 'babel-jest',
    '^.+\\.tsx?$': ['ts-jest', { isolatedModules: true }],
  },
  testRegex: '(/__tests__/.*|(\\.|/)(test|spec)\\.[tj]sx?$)',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'json', 'native'],
  transformIgnorePatterns: [
    'node_modules/(?!(axios|@testing-library))',
  ],
};