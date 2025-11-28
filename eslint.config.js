// import { defineConfig } from "eslint/config";

// export default defineConfig([
//   {
//     files: ["**/*.js", "**/*.cjs", "**/*.mjs"],
//     rules: {
//       "prefer-const": "warn",
//       "no-constant-binary-expression": "error",
//     },
//     extends: ["some-other-config-you-use", "prettier"],
//   },
// ]);

import someConfig from "some-other-config-you-use";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default [
  someConfig,
  {
    rules: {
      indent: "error",
    },
  },
  eslintConfigPrettier,
];
