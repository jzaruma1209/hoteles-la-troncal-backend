module.exports = {
  testEnvironment: "node",
  coverageDirectory: "coverage",
  collectCoverageFrom: [
    "src/**/*.js",
    "!src/tests/**",
    "!src/migrations/**",
    "!src/seeders/**",
    "!src/server.js",
  ],
  testMatch: ["**/tests/**/*.test.js"],
  verbose: true,
  testTimeout: 30000,
  maxWorkers: 1, // Ejecutar tests en serie para evitar conflictos de DB
  forceExit: true,
  detectOpenHandles: true,
};
