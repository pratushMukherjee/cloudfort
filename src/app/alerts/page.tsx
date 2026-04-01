"use client";

import { useEffect, useState } from "react";
import AlertFeed from "@/components/alerts/AlertFeed";
import { mockAlerts } from "@/lib/mock-data";
import type { AlertData, AlertStatus } from "@/lib/types";
import { sortAlertsBySeverity } from "@/lib/utils";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertData[]>(sortAlertsBySeverity(mockAlerts));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/alerts")
      .then((res) => res.json())
      .then((data) => {
        if (data.data && data.data.length > 0) {
          setAlerts(sortAlertsBySeverity(data.data));
        }
      })
      .catch(() => {
        // Fall back to mock data silently
      })
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id: number, status: AlertStatus) => {
    try {
      await fetch("/api/alerts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
    } catch {
      // Update locally as fallback
    }

    setAlerts((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status,
              resolvedAt:
                status === "resolved" ? new Date().toISOString() : a.resolvedAt,
            }
          : a
      )
    );
  };

  const openCount = alerts.filter((a) => a.status === "open").length;
  const investigatingCount = alerts.filter(
    (a) => a.status === "investigating"
  ).length;
  const criticalCount = alerts.filter(
    (a) => a.severity === "critical" && a.status !== "resolved"
  ).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-cf-accent border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Cross-Cloud Alert Aggregator
        </h2>
        <p className="text-sm text-gray-500">
          Normalized alerts from AWS GuardDuty, Azure Sentinel, and GCP Security
          Command Center
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">
            <span className="text-lg font-bold text-red-600">{openCount}</span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Open Alerts</p>
            <p className="text-xs text-gray-500">Require attention</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100">
            <span className="text-lg font-bold text-yellow-600">
              {investigatingCount}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Investigating</p>
            <p className="text-xs text-gray-500">In progress</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
            <span className="text-lg font-bold text-purple-600">
              {criticalCount}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Critical</p>
            <p className="text-xs text-gray-500">Unresolved critical alerts</p>
          </div>
        </div>
      </div>

      <AlertFeed alerts={alerts} onStatusChange={handleStatusChange} />
    </div>
  );
}
