import { describe, it, expect, vi } from "vitest";
import { formatDate, formatMonthYear } from "./format";

const setupErrorTest = (input: Date) => {
  const spy = vi.spyOn(console, "error").mockImplementation(() => {});
  const result = formatDate(input);

  expect(result).toBe("");
  expect(spy).toHaveBeenCalled();
  expect(spy.mock.calls[0][0]).toContain("Error formatting date:");
  spy.mockRestore();
};

describe("formatDate", () => {
  it("formats a valid date using nl-NL locale", () => {
    const date = new Date("2020-01-02T03:04:05Z");
    const result = formatDate(date);
    expect(result).toBe("2-1-2020");
  });

  it("returns empty string and logs an error for an invalid date", () => {
    setupErrorTest(new Date("not-a-date"));
  });

  it("returns empty string and logs an error for an invalid date object", () => {
    setupErrorTest(new Date(NaN));
  });
});

describe("formatMonthYear", () => {
  const setupMonthYearErrorTest = (input: Date) => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const result = formatMonthYear(input);

    expect(result).toBe("");
    expect(spy).toHaveBeenCalled();
    expect(spy.mock.calls[0][0]).toContain("Error formatting month and year:");
    spy.mockRestore();
  };

  it("formats a valid date to abbreviated month and year", () => {
    const date = new Date("2016-01-15T00:00:00Z");
    const result = formatMonthYear(date);
    expect(result).toBe("Jan 2016");
  });

  it("formats using Date constructor (local)", () => {
    const date = new Date(2016, 0, 1); // Jan 1, 2016 local
    const result = formatMonthYear(date);
    expect(result).toBe("Jan 2016");
  });

  it("formats end of year correctly", () => {
    const date = new Date("2016-12-31T23:59:59Z");
    const result = formatMonthYear(date);
    expect(result).toBe("Dec 2016");
  });

  it("formats leap day correctly", () => {
    const date = new Date("2020-02-29T12:00:00Z");
    const result = formatMonthYear(date);
    expect(result).toBe("Feb 2020");
  });

  it("uses the expected September abbreviation (edge case: Sep vs Sept)", () => {
    const date = new Date("2017-09-10T00:00:00Z");
    const result = formatMonthYear(date);
    expect(result).toBe("Sep 2017");
  });

  it("formats old dates", () => {
    const date = new Date("1900-05-10T00:00:00Z");
    const result = formatMonthYear(date);
    expect(result).toBe("May 1900");
  });

  it("returns empty string and logs an error for an invalid date", () => {
    setupMonthYearErrorTest(new Date("not-a-date"));
  });

  it("returns empty string and logs an error for an invalid date object", () => {
    setupMonthYearErrorTest(new Date(NaN));
  });
});
