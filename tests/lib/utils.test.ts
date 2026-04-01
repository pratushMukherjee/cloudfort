import { describe, it, expect } from "vitest";
import {
  getScoreColor,
  getScoreBgColor,
  getScoreLabel,
  sortAlertsBySeverity,
  getSeverityWeight,
  getSeverityColor,
  calculateSecurityScore,
  countAlertsBySeverity,
  calculateComplianceScores,
  validateDatasetName,
  validateCategory,
  normalizeAlertSeverity,
  calculateReportScore,
  truncate,
  groupBy,
  formatDate,
} from "@/lib/utils";
import type { SecurityMetricData, AlertData } from "@/lib/types";

describe("getScoreColor", () => {
  it("returns green for scores 80 and above", () => {
    expect(getScoreColor(80)).toBe("text-green-500");
    expect(getScoreColor(95)).toBe("text-green-500");
    expect(getScoreColor(100)).toBe("text-green-500");
  });

  it("returns yellow for scores 60-79", () => {
    expect(getScoreColor(60)).toBe("text-yellow-500");
    expect(getScoreColor(79)).toBe("text-yellow-500");
  });

  it("returns orange for scores 40-59", () => {
    expect(getScoreColor(40)).toBe("text-orange-500");
    expect(getScoreColor(59)).toBe("text-orange-500");
  });

  it("returns red for scores below 40", () => {
    expect(getScoreColor(0)).toBe("text-red-500");
    expect(getScoreColor(39)).toBe("text-red-500");
  });
});

describe("getScoreBgColor", () => {
  it("returns correct background colors for score ranges", () => {
    expect(getScoreBgColor(90)).toBe("bg-green-500");
    expect(getScoreBgColor(70)).toBe("bg-yellow-500");
    expect(getScoreBgColor(50)).toBe("bg-orange-500");
    expect(getScoreBgColor(20)).toBe("bg-red-500");
  });
});

describe("getScoreLabel", () => {
  it("returns correct labels for each score range", () => {
    expect(getScoreLabel(85)).toBe("Excellent");
    expect(getScoreLabel(65)).toBe("Good");
    expect(getScoreLabel(45)).toBe("Fair");
    expect(getScoreLabel(25)).toBe("Critical");
  });
});

describe("sortAlertsBySeverity", () => {
  it("sorts alerts with critical first, then by date", () => {
    const alerts: AlertData[] = [
      { id: 1, title: "Low alert", description: "", severity: "low", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: null, createdAt: "2026-03-28T10:00:00Z", resolvedAt: null },
      { id: 2, title: "Critical alert", description: "", severity: "critical", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: null, createdAt: "2026-03-28T09:00:00Z", resolvedAt: null },
      { id: 3, title: "High alert", description: "", severity: "high", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: null, createdAt: "2026-03-28T11:00:00Z", resolvedAt: null },
    ];

    const sorted = sortAlertsBySeverity(alerts);
    expect(sorted[0].severity).toBe("critical");
    expect(sorted[1].severity).toBe("high");
    expect(sorted[2].severity).toBe("low");
  });

  it("sorts same-severity alerts by date (newest first)", () => {
    const alerts: AlertData[] = [
      { id: 1, title: "Old alert", description: "", severity: "high", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: null, createdAt: "2026-03-27T10:00:00Z", resolvedAt: null },
      { id: 2, title: "New alert", description: "", severity: "high", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: null, createdAt: "2026-03-28T10:00:00Z", resolvedAt: null },
    ];

    const sorted = sortAlertsBySeverity(alerts);
    expect(sorted[0].id).toBe(2);
    expect(sorted[1].id).toBe(1);
  });

  it("does not mutate the original array", () => {
    const alerts: AlertData[] = [
      { id: 1, title: "A", description: "", severity: "low", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: null, createdAt: "2026-03-28T10:00:00Z", resolvedAt: null },
    ];
    const sorted = sortAlertsBySeverity(alerts);
    expect(sorted).not.toBe(alerts);
  });
});

describe("getSeverityWeight", () => {
  it("returns correct weights for each severity", () => {
    expect(getSeverityWeight("critical")).toBe(0);
    expect(getSeverityWeight("high")).toBe(1);
    expect(getSeverityWeight("medium")).toBe(2);
    expect(getSeverityWeight("low")).toBe(3);
    expect(getSeverityWeight("info")).toBe(4);
  });
});

describe("getSeverityColor", () => {
  it("returns appropriate Tailwind classes for each severity", () => {
    expect(getSeverityColor("critical")).toContain("bg-red");
    expect(getSeverityColor("high")).toContain("bg-orange");
    expect(getSeverityColor("medium")).toContain("bg-yellow");
    expect(getSeverityColor("low")).toContain("bg-blue");
    expect(getSeverityColor("info")).toContain("bg-gray");
  });
});

describe("calculateSecurityScore", () => {
  it("calculates weighted average across categories", () => {
    const metrics: SecurityMetricData[] = [
      { id: 1, name: "A", value: 80, category: "compliance", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
      { id: 2, name: "B", value: 70, category: "vulnerability", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
      { id: 3, name: "C", value: 90, category: "access", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
      { id: 4, name: "D", value: 85, category: "network", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
    ];

    const score = calculateSecurityScore(metrics);
    // compliance(80*0.35) + vulnerability(70*0.30) + access(90*0.20) + network(85*0.15) = 28+21+18+12.75 = 79.75
    // 79.75/1.0 = ~80
    expect(score).toBe(80);
  });

  it("returns 0 for empty metrics", () => {
    expect(calculateSecurityScore([])).toBe(0);
  });

  it("handles a single category", () => {
    const metrics: SecurityMetricData[] = [
      { id: 1, name: "A", value: 90, category: "compliance", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
    ];
    const score = calculateSecurityScore(metrics);
    expect(score).toBe(90);
  });
});

describe("countAlertsBySeverity", () => {
  it("counts alerts correctly for each severity level", () => {
    const alerts: AlertData[] = [
      { id: 1, title: "", description: "", severity: "critical", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: null, createdAt: "", resolvedAt: null },
      { id: 2, title: "", description: "", severity: "critical", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: null, createdAt: "", resolvedAt: null },
      { id: 3, title: "", description: "", severity: "high", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: null, createdAt: "", resolvedAt: null },
      { id: 4, title: "", description: "", severity: "info", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: null, createdAt: "", resolvedAt: null },
    ];

    const counts = countAlertsBySeverity(alerts);
    const criticalCount = counts.find((c) => c.severity === "critical");
    const highCount = counts.find((c) => c.severity === "high");
    const infoCount = counts.find((c) => c.severity === "info");
    const mediumCount = counts.find((c) => c.severity === "medium");

    expect(criticalCount?.count).toBe(2);
    expect(highCount?.count).toBe(1);
    expect(infoCount?.count).toBe(1);
    expect(mediumCount?.count).toBe(0);
  });
});

describe("calculateComplianceScores", () => {
  it("groups compliance metrics by provider", () => {
    const metrics: SecurityMetricData[] = [
      { id: 1, name: "A", value: 85, category: "compliance", provider: "aws", timestamp: "" },
      { id: 2, name: "B", value: 90, category: "compliance", provider: "aws", timestamp: "" },
      { id: 3, name: "C", value: 75, category: "compliance", provider: "azure", timestamp: "" },
      { id: 4, name: "D", value: 60, category: "vulnerability", provider: "aws", timestamp: "" },
    ];

    const scores = calculateComplianceScores(metrics);
    expect(scores).toHaveLength(2);

    const aws = scores.find((s) => s.provider === "aws");
    expect(aws).toBeDefined();
    expect(aws!.score).toBe(88); // (85+90)/2 = 87.5 => 88
    expect(aws!.total).toBe(2);
    expect(aws!.passed).toBe(2);
  });
});

describe("validateDatasetName", () => {
  it("validates correct names", () => {
    expect(validateDatasetName("My Dataset").valid).toBe(true);
    expect(validateDatasetName("test-123_name").valid).toBe(true);
  });

  it("rejects empty names", () => {
    expect(validateDatasetName("").valid).toBe(false);
    expect(validateDatasetName("  ").valid).toBe(false);
  });

  it("rejects names over 100 characters", () => {
    const longName = "a".repeat(101);
    expect(validateDatasetName(longName).valid).toBe(false);
  });

  it("rejects names with special characters", () => {
    expect(validateDatasetName("name@#$").valid).toBe(false);
    expect(validateDatasetName("name!").valid).toBe(false);
  });
});

describe("validateCategory", () => {
  it("accepts valid categories", () => {
    expect(validateCategory("firewall")).toBe(true);
    expect(validateCategory("iam")).toBe(true);
    expect(validateCategory("network")).toBe(true);
    expect(validateCategory("compliance")).toBe(true);
  });

  it("rejects invalid categories", () => {
    expect(validateCategory("invalid")).toBe(false);
    expect(validateCategory("")).toBe(false);
  });
});

describe("normalizeAlertSeverity", () => {
  it("normalizes AWS severity levels", () => {
    expect(normalizeAlertSeverity("aws-guardduty", "8")).toBe("critical");
    expect(normalizeAlertSeverity("aws-guardduty", "5")).toBe("high");
  });

  it("normalizes Azure severity levels", () => {
    expect(normalizeAlertSeverity("azure-sentinel", "high")).toBe("critical");
    expect(normalizeAlertSeverity("azure-sentinel", "medium")).toBe("high");
    expect(normalizeAlertSeverity("azure-sentinel", "informational")).toBe("info");
  });

  it("passes through standard severity levels", () => {
    expect(normalizeAlertSeverity("custom", "critical")).toBe("critical");
    expect(normalizeAlertSeverity("custom", "high")).toBe("high");
    expect(normalizeAlertSeverity("custom", "low")).toBe("low");
  });

  it("defaults to medium for unknown values", () => {
    expect(normalizeAlertSeverity("custom", "unknown")).toBe("medium");
  });
});

describe("calculateReportScore", () => {
  it("calculates combined score from alerts and metrics", () => {
    const score = calculateReportScore(5, 20, 80);
    // resolvedRatio = 1 - 5/20 = 0.75, alertScore = 75
    // combined = 80*0.6 + 75*0.4 = 48 + 30 = 78
    expect(score).toBe(78);
  });

  it("returns metric score when no alerts exist", () => {
    expect(calculateReportScore(0, 0, 85)).toBe(85);
  });

  it("clamps score between 0 and 100", () => {
    const score = calculateReportScore(0, 10, 100);
    expect(score).toBeGreaterThanOrEqual(0);
    expect(score).toBeLessThanOrEqual(100);
  });
});

describe("truncate", () => {
  it("returns the string unchanged if within limit", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  it("truncates and adds ellipsis when over limit", () => {
    expect(truncate("hello world", 8)).toBe("hello...");
  });

  it("handles exact length", () => {
    expect(truncate("hello", 5)).toBe("hello");
  });
});

describe("formatDate", () => {
  it("formats a Date object to YYYY-MM-DD", () => {
    expect(formatDate(new Date("2026-03-28T10:00:00Z"))).toBe("2026-03-28");
  });

  it("formats a date string to YYYY-MM-DD", () => {
    expect(formatDate("2026-01-15T08:00:00Z")).toBe("2026-01-15");
  });
});

describe("groupBy", () => {
  it("groups items by the given key function", () => {
    const items = [
      { name: "a", type: "x" },
      { name: "b", type: "y" },
      { name: "c", type: "x" },
    ];
    const grouped = groupBy(items, (i) => i.type);
    expect(grouped["x"]).toHaveLength(2);
    expect(grouped["y"]).toHaveLength(1);
  });

  it("returns empty object for empty array", () => {
    const grouped = groupBy([], () => "key");
    expect(Object.keys(grouped)).toHaveLength(0);
  });
});
