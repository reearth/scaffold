import { defineConfig } from "i18next-cli";

export default defineConfig({
  locales: ["en", "ja"],
  extract: {
    input: ["src/**/*.{ts,tsx}"],
    output: "src/i18n/locales/{{language}}.json",
    // Keys are phrases that may contain `:` and `.`.
    defaultNS: false,
    nsSeparator: false,
    keySeparator: false,
  },
});
