import js from "@eslint/js";
import ts from "typescript-eslint";
import svelte from "eslint-plugin-svelte";
import prettier from "eslint-config-prettier";
import globals from "globals";

/** @type {import('eslint').Linter.Config[]} */
export default [
  js.configs.recommended,
  ...ts.configs.recommended,
  ...svelte.configs["flat/recommended"],
  prettier,
  ...svelte.configs["flat/prettier"],
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    files: ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: [".svelte"],
        parser: ts.parser,
        svelteConfig: (await import("./svelte.config.js")).default,
      },
    },
  },
  {
    // Warn on `any` and unused vars rather than error, so the gate stays
    // green on the existing codebase while flagging new occurrences.
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      // No `paths.base` in this app: links are built from the language prefix,
      // so wrapping every href/goto in resolve() buys nothing.
      "svelte/no-navigation-without-resolve": "off",
      // Many lists have no unique id at hand; a wrong key crashes at runtime,
      // a missing one only costs performance. Add keys case by case.
      "svelte/require-each-key": "warn",
    },
  },
  {
    // `let { x = $bindable() } = $props()` counts as a useless assignment.
    files: ["**/*.svelte"],
    rules: { "no-useless-assignment": "off" },
  },
  {
    ignores: [
      ".svelte-kit/",
      "build/",
      "dist/",
      ".vercel/",
      "node_modules/",
      "static/",
    ],
  },
];
