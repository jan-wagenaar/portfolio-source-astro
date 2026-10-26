import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import ThemeToggle from "./ThemeToggle.astro";

test("Initial state of ThemeToggle renders correctly", async () => {
  const container = await AstroContainer.create();
  const result = await container.renderToString(ThemeToggle);

  expect(result).toContain('<input id="theme-toggle" type="checkbox"');
  expect(result).toContain('role="switch"');
  expect(result).toContain('aria-label="Toggle dark mode"');
  expect(result).toContain('id="theme-toggle-track"');
  expect(result).toContain('id="theme-toggle-thumb"');
  expect(result).toContain('id="theme-toggle-sun"');
  expect(result).toContain('id="theme-toggle-moon"');
});

// Unfortunately, I cannot test client side logic using AstroContainer, so need to rely on manual testing the script functionality.
