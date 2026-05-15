import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import ThemeToggle from "./ThemeToggle.astro";

console.log("ThemeToggle type", typeof ThemeToggle, ThemeToggle);

test("Initial state of ThemeToggle renders correctly", async () => {
  const container = await AstroContainer.create();
  const result = await container.renderToString(ThemeToggle);

  console.log(result.slice(0, 500));

  expect(result).toMatchSnapshot();
});

// Unfortunately, I cannot test client side logic using AstroContainer, so need to rely on manual testing the script functionality.
