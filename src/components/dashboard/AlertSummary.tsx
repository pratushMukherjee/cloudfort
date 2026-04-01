"use client";

import type { SeverityCount } from "@/lib/types";
import { getSeverityColor } from "@/lib/utils";

interface Props {
  counts: SeverityCount[];
  totalOpen: number;
}

export default function AlertSummary({ counts, totalOpen }: Props) {
  return (
    <div className="card">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-700">Alert Summary</h3>
        <span className="badge bg-red-100 text-red-800">
          {totalOpen} open
        </span>
      </div>
      <div className="space-y-3">
        {counts.map(({ severity, count }) => (
          <div key={severity} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`badge ${getSeverityColor(severity)}`}>
                {severity}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-200">
                <div
                  className={`h-full rounded-full ${getSeverityColor(severity).split(" ")[0]}`}
                  style={{
                    width: `${Math.min(100, (count / Math.max(...counts.map((c) => c.count), 1)) * 100)}%`,
                  }}
                />
              </div>
              <span className="text-sm font-medium text-gray-700">{count}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
