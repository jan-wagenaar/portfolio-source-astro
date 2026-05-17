/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

export default getViteConfig({
  test: {
    setupFiles: ["./src/test/setup.ts"],
    coverage: {
      reporter: ["text"],
    },
  },
});
