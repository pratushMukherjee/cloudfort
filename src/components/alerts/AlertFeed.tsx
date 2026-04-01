"use client";

import { useState } from "react";
import type { AlertData, AlertSeverity, AlertStatus, CloudProvider } from "@/lib/types";
import { getSeverityColor, getAlertStatusColor, formatRelativeTime } from "@/lib/utils";
import AlertDetail from "./AlertDetail";

interface Props {
  alerts: AlertData[];
  onStatusChange: (id: number, status: AlertStatus) => void;
}

export default function AlertFeed({ alerts, onStatusChange }: Props) {
  const [selectedAlert, setSelectedAlert] = useState<AlertData | null>(null);
  const [severityFilter, setSeverityFilter] = useState<AlertSeverity | "all">("all");
  const [providerFilter, setProviderFilter] = useState<CloudProvider | "all">("all");
  const [statusFilter, setStatusFilter] = useState<AlertStatus | "all">("all");

  const filtered = alerts.filter((a) => {
    const matchesSeverity = severityFilter === "all" || a.severity === severityFilter;
    const matchesProvider = providerFilter === "all" || a.provider === providerFilter;
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    return matchesSeverity && matchesProvider && matchesStatus;
  });

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value as AlertSeverity | "all")}
          className="input w-36"
        >
          <option value="all">All Severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
          <option value="info">Info</option>
        </select>
        <select
          value={providerFilter}
          onChange={(e) => setProviderFilter(e.target.value as CloudProvider | "all")}
          className="input w-36"
        >
          <option value="all">All Providers</option>
          <option value="aws">AWS</option>
          <option value="azure">Azure</option>
          <option value="gcp">GCP</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as AlertStatus | "all")}
          className="input w-40"
        >
          <option value="all">All Statuses</option>
          <option value="open">Open</option>
          <option value="investigating">Investigating</option>
          <option value="resolved">Resolved</option>
          <option value="dismissed">Dismissed</option>
        </select>
        <span className="text-sm text-gray-500">
          {filtered.length} alert{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="space-y-2">
        {filtered.map((alert) => (
          <div
            key={alert.id}
            onClick={() => setSelectedAlert(selectedAlert?.id === alert.id ? null : alert)}
            className="cursor-pointer rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`badge ${getSeverityColor(alert.severity)}`}>
                    {alert.severity}
                  </span>
                  <span className={`badge ${getAlertStatusColor(alert.status)}`}>
                    {alert.status}
                  </span>
                  <span className="text-xs uppercase text-gray-400">
                    {alert.provider}
                  </span>
                </div>
                <h4 className="mt-1.5 text-sm font-medium text-gray-900">
                  {alert.title}
                </h4>
                <p className="mt-0.5 text-xs text-gray-500">
                  {alert.source} &middot; {formatRelativeTime(alert.createdAt)}
                </p>
              </div>
            </div>

            {selectedAlert?.id === alert.id && (
              <AlertDetail alert={alert} onStatusChange={onStatusChange} />
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-12 text-center text-gray-400">
          No alerts match the selected filters.
        </div>
      )}
    </div>
  );
}
