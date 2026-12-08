import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // I contenuti sono testi in italiano pieni di apostrofi e virgolette.
      "react/no-unescaped-entities": "off",
      // Le immagini sono asset statici di dimensioni eterogenee, mostrati come nel sito originale.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
