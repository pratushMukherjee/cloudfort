import { describe, it, expect } from "vitest";
import { getScoreColor, getScoreLabel, getScoreBgColor } from "@/lib/utils";

// Test the business logic behind SecurityScoreCard without DOM rendering
describe("SecurityScoreCard logic", () => {
  it("displays correct color for high scores", () => {
    expect(getScoreColor(95)).toBe("text-green-500");
    expect(getScoreBgColor(95)).toBe("bg-green-500");
    expect(getScoreLabel(95)).toBe("Excellent");
  });

  it("displays correct color for medium scores", () => {
    expect(getScoreColor(65)).toBe("text-yellow-500");
    expect(getScoreBgColor(65)).toBe("bg-yellow-500");
    expect(getScoreLabel(65)).toBe("Good");
  });

  it("displays correct color for low scores", () => {
    expect(getScoreColor(30)).toBe("text-red-500");
    expect(getScoreBgColor(30)).toBe("bg-red-500");
    expect(getScoreLabel(30)).toBe("Critical");
  });

  it("handles boundary values correctly", () => {
    // 80 is the boundary for green
    expect(getScoreColor(80)).toBe("text-green-500");
    expect(getScoreColor(79)).toBe("text-yellow-500");

    // 60 is the boundary for yellow
    expect(getScoreColor(60)).toBe("text-yellow-500");
    expect(getScoreColor(59)).toBe("text-orange-500");

    // 40 is the boundary for orange
    expect(getScoreColor(40)).toBe("text-orange-500");
    expect(getScoreColor(39)).toBe("text-red-500");
  });
});
