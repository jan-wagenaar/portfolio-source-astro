import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import ThemeToggle from "./ThemeToggle.astro";

test("ThemeToggle renders correctly", async () => {
  const container = await AstroContainer.create();
  const result = await container.renderToString(ThemeToggle);

  expect(result).toContain("theme-toggle");
});
