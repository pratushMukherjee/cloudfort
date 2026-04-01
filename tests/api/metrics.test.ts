import { describe, it, expect } from "vitest";
import { mockMetrics } from "@/lib/mock-data";
import type { SecurityMetricData, MetricFilters } from "@/lib/types";

// Simulate the filtering logic from the metrics service
function filterMetrics(
  metrics: SecurityMetricData[],
  filters: MetricFilters
): SecurityMetricData[] {
  let result = [...metrics];

  if (filters.category) {
    result = result.filter((m) => m.category === filters.category);
  }
  if (filters.provider) {
    result = result.filter((m) => m.provider === filters.provider);
  }
  if (filters.limit) {
    result = result.slice(0, filters.limit);
  }

  return result;
}

describe("Metrics API logic", () => {
  it("returns all metrics when no filters applied", () => {
    const result = filterMetrics(mockMetrics, {});
    expect(result.length).toBe(mockMetrics.length);
    expect(result.length).toBeGreaterThan(0);
  });

  it("filters metrics by category", () => {
    const result = filterMetrics(mockMetrics, { category: "compliance" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((m) => m.category === "compliance")).toBe(true);
  });

  it("filters metrics by provider", () => {
    const result = filterMetrics(mockMetrics, { provider: "aws" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((m) => m.provider === "aws")).toBe(true);
  });

  it("applies limit to results", () => {
    const result = filterMetrics(mockMetrics, { limit: 5 });
    expect(result.length).toBe(5);
  });

  it("combines category and provider filters", () => {
    const result = filterMetrics(mockMetrics, {
      category: "compliance",
      provider: "aws",
    });
    expect(result.length).toBeGreaterThan(0);
    expect(
      result.every((m) => m.category === "compliance" && m.provider === "aws")
    ).toBe(true);
  });

  it("each metric has required fields", () => {
    for (const metric of mockMetrics) {
      expect(metric.id).toBeDefined();
      expect(metric.name).toBeTruthy();
      expect(typeof metric.value).toBe("number");
      expect(metric.value).toBeGreaterThanOrEqual(0);
      expect(metric.value).toBeLessThanOrEqual(100);
      expect(metric.category).toBeTruthy();
      expect(metric.provider).toBeTruthy();
    }
  });
});
