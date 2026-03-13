import { describe, it, expect } from "vitest";
import { isExternalUrl } from "./isExternalUrl";

describe("isExternalUrl", () => {
  describe("external URLs (should return true)", () => {
    it("recognises https:// URLs", () => {
      expect(isExternalUrl("https://example.com")).toBe(true);
    });

    it("recognises http:// URLs", () => {
      expect(isExternalUrl("http://example.com")).toBe(true);
    });

    it("recognises protocol-relative // URLs", () => {
      expect(isExternalUrl("//example.com/path")).toBe(true);
    });

    it("recognises https:// URLs with a path", () => {
      expect(isExternalUrl("https://example.com/some/path?q=1#anchor")).toBe(
        true
      );
    });
  });

  describe("internal URLs (should return false)", () => {
    it("rejects absolute internal paths starting with /", () => {
      expect(isExternalUrl("/about")).toBe(false);
    });

    it("rejects relative paths starting with ./", () => {
      expect(isExternalUrl("./page")).toBe(false);
    });

    it("rejects relative paths starting with ../", () => {
      expect(isExternalUrl("../page")).toBe(false);
    });

    it("rejects hash-only anchors", () => {
      expect(isExternalUrl("#section")).toBe(false);
    });

    it("rejects bare relative paths", () => {
      expect(isExternalUrl("contact")).toBe(false);
    });
  });
});
