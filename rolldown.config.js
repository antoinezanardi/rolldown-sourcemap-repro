import { defineConfig } from "rolldown";

export default defineConfig({
  input: "src/index.js",
  output: { format: "esm", dir: "dist", sourcemap: true },
  plugins: [
    {
      name: "test-plugin",
      transform(code, id) {
        if (id.endsWith("index.js")) {
          // Omitting `map` triggers SOURCEMAP_BROKEN when sourcemaps are enabled.
          // Setting `map: null` explicitly would suppress the warning.
          return { code: code + "\n// transformed" };
        }
      },
    },
  ],
  onLog(level, log, handler) {
    // failOnWarn-style escalation: treat SOURCEMAP_BROKEN as an error
    if (level === "warn") handler("error", log);
    else handler(level, log);
  },
});
