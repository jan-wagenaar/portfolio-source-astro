import { describe, it, expect, vi } from "vitest";
import formatDate from "./format";

const setupErrorTest = (input: string) => {
  const spy = vi.spyOn(console, "error").mockImplementation(() => {});
  const result = formatDate(input);

  expect(result).toBe("");
  expect(spy).toHaveBeenCalled();
  expect(spy.mock.calls[0][0]).toContain("Error formatting date:");
  spy.mockRestore();
};

describe("formatDate", () => {
  it("formats a valid ISO date string using nl-NL locale", () => {
    const dateString = "2020-01-02T03:04:05Z";
    const result = formatDate(dateString);
    expect(result).toBe("2-1-2020");
  });

  it("returns empty string and logs an error for an invalid date string", () => {
    setupErrorTest("not-a-date");
  });

  it("returns empty string and logs an error for an empty string input", () => {
    setupErrorTest("");
  });
});
