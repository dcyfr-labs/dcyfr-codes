import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const localRules = await import("./eslint-local-rules/index.js");

const eslintConfig = defineConfig([
  globalIgnores([
    "node_modules/**",
    ".next/**",
    ".vercel/**",
    "out/**",
    "build/**",
    "dist/**",
    "coverage/**",
    "test-results/**",
    "playwright-report/**",
    "eslint-local-rules/**",
    "next-env.d.ts",
  ]),
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx}"],
    plugins: {
      "dcyfr-local": {
        rules: localRules.default,
      },
    },
    rules: {
      // Design token enforcement — matches dcyfr-labs/dcyfr-labs policy.
      // Primitive color guard (text-white, bg-black, etc.) added after the 2026-04-19
      // light-theme visibility regression showed the rule had a gap for theme-blind classes.
      //
      // Spacing + typography rules are intentionally OFF — per
      // openspec/changes/archive/2026-05-28-dcyfr-registry-utility-token-migration,
      // the design system accepts Tailwind defaults as the sanctioned
      // baseline. The rule files stay in eslint-local-rules/ so a future
      // theme engine can re-enable them with an allow-list-aware variant
      // when the spacing/typography vocabulary is built. Color tokens
      // and legacy-palette guards remain ON (those token surfaces are
      // already well-defined).
      "dcyfr-local/no-hardcoded-spacing": "off",
      "dcyfr-local/no-hardcoded-colors": "error",
      "dcyfr-local/no-hardcoded-typography": "off",
      "dcyfr-local/no-deprecated-design-tokens": "error",
      "dcyfr-local/no-legacy-dcyfr-palette": "error",
    },
  },
]);

export default eslintConfig;
