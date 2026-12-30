import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig } from "eslint/config";
import globals from "globals";

export default defineConfig([
  js.configs.recommended,
  {
    files: ["**/*.js"],
    plugins: { "@stylistic": stylistic },
    languageOptions: {
      sourceType: "script",
      globals: globals.node, // lets ESLint know that `console` exists
    },
    rules: {
      "@stylistic/indent": ["error", 4],
      "@stylistic/semi": ["error", "always"],
      "@stylistic/quotes": ["error", "double"],
      "@stylistic/space-infix-ops": "error",
      "@stylistic/comma-spacing": "error",
      "@stylistic/space-before-blocks": "error",
      "@stylistic/space-before-function-paren": ["error", {
        named: "never", anonymous: "always", asyncArrow: "always",
      }],
      "@stylistic/block-spacing": "error",
      "@stylistic/brace-style": ["error", "1tbs"],
      "@stylistic/padded-blocks": ["error", "never"],
    },
  },
]);
