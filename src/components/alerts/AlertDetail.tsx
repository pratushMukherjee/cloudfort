"use client";

import type { AlertData, AlertStatus } from "@/lib/types";

interface Props {
  alert: AlertData;
  onStatusChange: (id: number, status: AlertStatus) => void;
}

export default function AlertDetail({ alert, onStatusChange }: Props) {
  const statusTransitions: Record<string, AlertStatus[]> = {
    open: ["investigating", "resolved", "dismissed"],
    investigating: ["resolved", "dismissed"],
    resolved: ["open"],
    dismissed: ["open"],
  };

  const availableStatuses = statusTransitions[alert.status] || [];

  return (
    <div className="mt-3 border-t pt-3" onClick={(e) => e.stopPropagation()}>
      <p className="text-sm text-gray-600">{alert.description}</p>

      {alert.resourceId && (
        <div className="mt-2">
          <span className="text-xs font-medium text-gray-500">Resource: </span>
          <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700">
            {alert.resourceId}
          </code>
        </div>
      )}

      {alert.metadata && (
        <div className="mt-2">
          <span className="text-xs font-medium text-gray-500">Metadata:</span>
          <pre className="mt-1 overflow-x-auto rounded bg-gray-100 p-2 text-xs text-gray-700">
            {JSON.stringify(alert.metadata, null, 2)}
          </pre>
        </div>
      )}

      {availableStatuses.length > 0 && (
        <div className="mt-3 flex gap-2">
          <span className="text-xs text-gray-500">Change status:</span>
          {availableStatuses.map((status) => (
            <button
              key={status}
              onClick={() => onStatusChange(alert.id, status)}
              className="btn-secondary text-xs capitalize"
            >
              {status}
            </button>
          ))}
        </div>
      )}

      {alert.resolvedAt && (
        <p className="mt-2 text-xs text-gray-400">
          Resolved at: {new Date(alert.resolvedAt).toLocaleString()}
        </p>
      )}
    </div>
  );
}
