import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { globalIgnores } from "eslint/config";

import eslintConfigPrettier from "eslint-config-prettier/flat";
import eslintPluginAstro from "eslint-plugin-astro";

export default tseslint.config(
  ...eslintPluginAstro.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,astro}"],
    ...js.configs.recommended,
    languageOptions: { globals: globals.browser },
  },
  globalIgnores([".astro", ".husky", "dist", "node_modules", "build"]),
  tseslint.configs.recommended,
  eslintConfigPrettier,
);
