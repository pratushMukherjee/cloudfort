"use client";

import { useState, useEffect } from "react";
import TopologyMap from "@/components/topology/TopologyMap";
import { mockInfraNodes } from "@/lib/mock-data";
import type { InfraNodeData } from "@/lib/types";

export default function TopologyPage() {
  const [nodes] = useState<InfraNodeData[]>(mockInfraNodes);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  const healthyCount = nodes.filter((n) => n.status === "healthy").length;
  const warningCount = nodes.filter((n) => n.status === "warning").length;
  const criticalCount = nodes.filter((n) => n.status === "critical").length;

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
          Infrastructure Topology
        </h2>
        <p className="text-sm text-gray-500">
          Multi-cloud infrastructure hierarchy with real-time health monitoring
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="card flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
            <span className="text-lg font-bold text-blue-600">
              {nodes.length}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Total Nodes</p>
            <p className="text-xs text-gray-500">Across all providers</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
            <span className="text-lg font-bold text-green-600">
              {healthyCount}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Healthy</p>
            <p className="text-xs text-gray-500">Operating normally</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100">
            <span className="text-lg font-bold text-yellow-600">
              {warningCount}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Warning</p>
            <p className="text-xs text-gray-500">Needs review</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">
            <span className="text-lg font-bold text-red-600">
              {criticalCount}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Critical</p>
            <p className="text-xs text-gray-500">Immediate attention</p>
          </div>
        </div>
      </div>

      <TopologyMap nodes={nodes} />
    </div>
  );
}
