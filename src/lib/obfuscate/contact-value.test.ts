import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { decodeContactValue, encodeContactValue } from "./contact-value";

describe("contact value obfuscation", () => {
  beforeEach(() => {
    vi.stubEnv("PUBLIC_CONTACT_MASK_SEED", "contact-value-test-seed");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("round-trips contact values including non-ASCII characters", () => {
    const value = "jan+contact@exämple.nl";

    expect(decodeContactValue(encodeContactValue(value))).toBe(value);
  });

  it("requires the mask seed environment variable", () => {
    vi.stubEnv("PUBLIC_CONTACT_MASK_SEED", "");

    expect(() => encodeContactValue("hello@example.com")).toThrow(
      "Missing required environment variable: PUBLIC_CONTACT_MASK_SEED",
    );
  });

  it("produces a deterministic encoded value that is not plain text", () => {
    const encoded = encodeContactValue("hello@example.com");

    expect(encodeContactValue("hello@example.com")).toBe(encoded);
    expect(encoded).not.toContain("hello@example.com");
    expect(encoded).not.toBe(
      Buffer.from("hello@example.com", "utf8").toString("base64"),
    );
  });

  it("rejects malformed encoded values", () => {
    expect(() => decodeContactValue("not-hex")).toThrow(
      "Invalid encoded contact value",
    );
    expect(() => decodeContactValue("abc")).toThrow(
      "Invalid encoded contact value",
    );
  });
});
