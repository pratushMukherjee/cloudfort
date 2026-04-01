"use client";

import type { ComplianceScore } from "@/lib/types";
import { getScoreColor, getProviderColor } from "@/lib/utils";

interface Props {
  scores: ComplianceScore[];
}

export default function ComplianceStatus({ scores }: Props) {
  return (
    <div className="card">
      <h3 className="mb-4 text-sm font-semibold text-gray-700">
        Compliance by Provider
      </h3>
      <div className="space-y-4">
        {scores.map((item) => (
          <div key={item.provider} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: getProviderColor(item.provider) }}
                />
                <span className="text-sm font-medium text-gray-700 uppercase">
                  {item.provider}
                </span>
              </div>
              <span className={`text-sm font-bold ${getScoreColor(item.score)}`}>
                {item.score}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${item.score}%`,
                  backgroundColor: getProviderColor(item.provider),
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>{item.passed} passed</span>
              <span>{item.failed} failed</span>
              <span>{item.total} total</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
