import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, test } from "vitest";
import Footer from "./Footer.astro";

describe("Footer component", () => {
  test("renders home logo link and social links", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(Footer);

    expect(result).toContain('href="/"');

    const externalLinkCount = (result.match(/href="https?:\/\//g) || []).length;
    expect(externalLinkCount).toBe(2);
  });

  test("renders the social link container centered", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(Footer);

    expect(result).toContain("justify-center");
    expect(result).toContain("grid-column:footer-center");
  });
});
