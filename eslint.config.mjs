import nextPlugin from "@next/eslint-plugin-next";
import tsParser from "@typescript-eslint/parser";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig(
  globalIgnores([".next/", "next-env.d.ts", "out/", "build/"]),
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx}"],
    extends: [nextPlugin.configs["core-web-vitals"]],
    languageOptions: {
      parser: tsParser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
);
