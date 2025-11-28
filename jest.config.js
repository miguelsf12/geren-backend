module.exports = {
  testEnvironment: "node",
  verbose: true,
  collectCoverageFrom: ["src/**/*.js", "!src/**/*.test.js"],
  moduleFileExtensions: ["js", "json", "jsx", "ts", "tsx"],
  coverageDirectory: "coverage",
};
