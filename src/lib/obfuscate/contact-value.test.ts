import { describe, expect, it } from "vitest";
import { decodeContactValue, encodeContactValue } from "./contact-value";

describe("contact value obfuscation", () => {
  it("round-trips contact values including non-ASCII characters", () => {
    const value = "jan+contact@exämple.nl";

    expect(decodeContactValue(encodeContactValue(value))).toBe(value);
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
