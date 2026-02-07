import { describe, it, expect } from "vitest";
import { cn, formatDate, formatDateTime, getInitials, truncate } from "@/lib/utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });
  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "visible")).toBe("base visible");
  });
});

describe("formatDate", () => {
  it("formats Date object", () => {
    const d = new Date("2026-02-07T12:00:00Z");
    expect(formatDate(d)).toMatch(/Feb.*7.*2026/);
  });
  it("formats ISO string", () => {
    expect(formatDate("2026-02-07")).toMatch(/Feb.*7.*2026/);
  });
});

describe("formatDateTime", () => {
  it("formats date and time", () => {
    const d = new Date("2026-02-07T14:30:00Z");
    expect(formatDateTime(d)).toMatch(/Feb.*7.*2026/);
    expect(formatDateTime(d)).toMatch(/\d|:/);
  });
});

describe("getInitials", () => {
  it("returns first letters of each word", () => {
    expect(getInitials("John Doe")).toBe("JD");
  });
  it("handles single word", () => {
    expect(getInitials("John")).toBe("J");
  });
  it("limits to 2 characters", () => {
    expect(getInitials("Alpha Beta Gamma")).toBe("AB");
  });
  it("handles empty string", () => {
    expect(getInitials("")).toBe("");
  });
});

describe("truncate", () => {
  it("returns full string when under length", () => {
    expect(truncate("hi", 10)).toBe("hi");
  });
  it("truncates with ellipsis when over length", () => {
    expect(truncate("hello world", 5)).toBe("hello...");
  });
});
