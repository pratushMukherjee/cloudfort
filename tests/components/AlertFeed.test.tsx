import { describe, it, expect } from "vitest";
import { mockAlerts } from "@/lib/mock-data";
import {
  sortAlertsBySeverity,
  getSeverityColor,
  getAlertStatusColor,
} from "@/lib/utils";
import type { AlertData, AlertSeverity, AlertStatus, CloudProvider } from "@/lib/types";

// Test the business logic behind AlertFeed without DOM rendering
function filterAlerts(
  alerts: AlertData[],
  filters: {
    severity?: AlertSeverity | "all";
    provider?: CloudProvider | "all";
    status?: AlertStatus | "all";
  }
): AlertData[] {
  return alerts.filter((a) => {
    const matchesSeverity =
      !filters.severity || filters.severity === "all" || a.severity === filters.severity;
    const matchesProvider =
      !filters.provider || filters.provider === "all" || a.provider === filters.provider;
    const matchesStatus =
      !filters.status || filters.status === "all" || a.status === filters.status;
    return matchesSeverity && matchesProvider && matchesStatus;
  });
}

describe("AlertFeed logic", () => {
  it("sorts alerts by severity for display", () => {
    const sorted = sortAlertsBySeverity(mockAlerts);
    expect(sorted[0].severity).toBe("critical");

    // Verify critical alerts come before high
    const firstHighIndex = sorted.findIndex((a) => a.severity === "high");
    const lastCriticalIndex =
      sorted.length -
      1 -
      [...sorted].reverse().findIndex((a) => a.severity === "critical");
    expect(lastCriticalIndex).toBeLessThan(firstHighIndex);
  });

  it("filters by severity correctly", () => {
    const critical = filterAlerts(mockAlerts, { severity: "critical" });
    expect(critical.every((a) => a.severity === "critical")).toBe(true);

    const all = filterAlerts(mockAlerts, { severity: "all" });
    expect(all.length).toBe(mockAlerts.length);
  });

  it("filters by provider correctly", () => {
    const azure = filterAlerts(mockAlerts, { provider: "azure" });
    expect(azure.every((a) => a.provider === "azure")).toBe(true);
  });

  it("filters by status correctly", () => {
    const open = filterAlerts(mockAlerts, { status: "open" });
    expect(open.every((a) => a.status === "open")).toBe(true);
  });

  it("combines multiple filters", () => {
    const result = filterAlerts(mockAlerts, {
      severity: "high",
      provider: "aws",
      status: "open",
    });
    expect(
      result.every(
        (a) =>
          a.severity === "high" &&
          a.provider === "aws" &&
          a.status === "open"
      )
    ).toBe(true);
  });

  it("returns severity badge colors for all levels", () => {
    const severities: AlertSeverity[] = [
      "critical",
      "high",
      "medium",
      "low",
      "info",
    ];
    for (const severity of severities) {
      const color = getSeverityColor(severity);
      expect(color).toBeTruthy();
      expect(color.length).toBeGreaterThan(0);
    }
  });

  it("returns status badge colors for all statuses", () => {
    const statuses: AlertStatus[] = [
      "open",
      "investigating",
      "resolved",
      "dismissed",
    ];
    for (const status of statuses) {
      const color = getAlertStatusColor(status);
      expect(color).toBeTruthy();
      expect(color.length).toBeGreaterThan(0);
    }
  });
});
