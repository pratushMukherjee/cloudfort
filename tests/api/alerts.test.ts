import { describe, it, expect } from "vitest";
import { mockAlerts } from "@/lib/mock-data";
import type { AlertData, AlertFilters } from "@/lib/types";

// Simulate the filtering logic from the alerts service
function filterAlerts(
  alerts: AlertData[],
  filters: AlertFilters
): AlertData[] {
  let result = [...alerts];

  if (filters.severity) {
    result = result.filter((a) => a.severity === filters.severity);
  }
  if (filters.provider) {
    result = result.filter((a) => a.provider === filters.provider);
  }
  if (filters.status) {
    result = result.filter((a) => a.status === filters.status);
  }
  if (filters.limit) {
    result = result.slice(0, filters.limit);
  }

  return result;
}

describe("Alerts API logic", () => {
  it("returns all alerts when no filters applied", () => {
    const result = filterAlerts(mockAlerts, {});
    expect(result.length).toBe(mockAlerts.length);
    expect(result.length).toBeGreaterThanOrEqual(15);
  });

  it("filters alerts by severity", () => {
    const result = filterAlerts(mockAlerts, { severity: "critical" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((a) => a.severity === "critical")).toBe(true);
  });

  it("filters alerts by provider", () => {
    const result = filterAlerts(mockAlerts, { provider: "azure" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((a) => a.provider === "azure")).toBe(true);
  });

  it("filters alerts by status", () => {
    const result = filterAlerts(mockAlerts, { status: "open" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((a) => a.status === "open")).toBe(true);
  });

  it("applies limit to results", () => {
    const result = filterAlerts(mockAlerts, { limit: 3 });
    expect(result.length).toBe(3);
  });

  it("combines severity and provider filters", () => {
    const result = filterAlerts(mockAlerts, {
      severity: "high",
      provider: "aws",
    });
    expect(
      result.every((a) => a.severity === "high" && a.provider === "aws")
    ).toBe(true);
  });

  it("each alert has required fields", () => {
    for (const alert of mockAlerts) {
      expect(alert.id).toBeDefined();
      expect(alert.title).toBeTruthy();
      expect(alert.description).toBeTruthy();
      expect(["critical", "high", "medium", "low", "info"]).toContain(
        alert.severity
      );
      expect(["open", "investigating", "resolved", "dismissed"]).toContain(
        alert.status
      );
      expect(["aws", "azure", "gcp"]).toContain(alert.provider);
    }
  });

  it("resolved alerts have resolvedAt timestamp", () => {
    const resolved = mockAlerts.filter((a) => a.status === "resolved");
    expect(resolved.length).toBeGreaterThan(0);
    for (const alert of resolved) {
      expect(alert.resolvedAt).toBeTruthy();
    }
  });

  it("contains alerts from multiple providers", () => {
    const providers = new Set(mockAlerts.map((a) => a.provider));
    expect(providers.size).toBeGreaterThanOrEqual(3);
  });
});

describe("Alert status validation", () => {
  const validStatuses = ["open", "investigating", "resolved", "dismissed"];

  it("validates known status values", () => {
    for (const status of validStatuses) {
      expect(validStatuses.includes(status)).toBe(true);
    }
  });

  it("rejects unknown status values", () => {
    expect(validStatuses.includes("unknown")).toBe(false);
    expect(validStatuses.includes("")).toBe(false);
    expect(validStatuses.includes("pending")).toBe(false);
  });
});
