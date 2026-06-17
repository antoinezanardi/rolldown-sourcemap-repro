import { defineConfig } from "rolldown";

export default defineConfig({
  input: "src/index.js",
  output: { format: "esm", dir: "dist", sourcemap: true },
  plugins: [
    {
      name: "test-plugin",
      transform(code, id) {
        if (id.endsWith("index.js")) {
          // Explicit `map: null` suppresses SOURCEMAP_BROKEN
          return { code: code + "\n// transformed", map: null };
        }
      },
    },
  ],
  onLog(level, log, handler) {
    if (level === "warn") handler("error", log);
    else handler(level, log);
  },
});
