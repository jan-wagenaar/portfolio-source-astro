import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { expect, test } from "vitest";
import Footer from "./Footer.astro";

test("Footer renders logo and social links", async () => {
  const container = await AstroContainer.create();
  const result = await container.renderToString(Footer);

  expect(result).toContain('href="/"');
  expect(result).toContain('href="https://www.linkedin.com/in/jan-wagenaar/"');
  expect(result).toContain('href="https://github.com/jan-wagenaar"');
});
