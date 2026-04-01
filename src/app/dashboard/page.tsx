"use client";

import { useEffect, useState } from "react";
import SecurityScoreCard from "@/components/dashboard/SecurityScoreCard";
import MetricsChart from "@/components/dashboard/MetricsChart";
import AlertSummary from "@/components/dashboard/AlertSummary";
import ComplianceStatus from "@/components/dashboard/ComplianceStatus";
import {
  mockMetrics,
  mockAlerts,
} from "@/lib/mock-data";
import {
  calculateSecurityScore,
  countAlertsBySeverity,
  calculateComplianceScores,
  groupBy,
} from "@/lib/utils";
import type { SecurityMetricData, MetricDataPoint } from "@/lib/types";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<SecurityMetricData[]>(mockMetrics);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/metrics")
      .then((res) => res.json())
      .then((data) => {
        if (data.data && data.data.length > 0) {
          setMetrics(data.data);
        }
      })
      .catch(() => {
        // Fall back to mock data silently
      })
      .finally(() => setLoading(false));
  }, []);

  const overallScore = calculateSecurityScore(metrics);
  const severityCounts = countAlertsBySeverity(mockAlerts);
  const complianceScores = calculateComplianceScores(metrics);
  const openAlertCount = mockAlerts.filter((a) => a.status === "open").length;

  const byCategory = groupBy(metrics, (m) => m.category);
  const categoryChartData: MetricDataPoint[] = Object.entries(byCategory).map(
    ([category, items]) => ({
      name: category.charAt(0).toUpperCase() + category.slice(1),
      value: Math.round(items.reduce((sum, m) => sum + m.value, 0) / items.length),
    })
  );

  const byProvider = groupBy(metrics, (m) => m.provider);
  const providerChartData: MetricDataPoint[] = Object.entries(byProvider).map(
    ([provider, items]) => ({
      name: provider.toUpperCase(),
      value: Math.round(items.reduce((sum, m) => sum + m.value, 0) / items.length),
    })
  );

  const metricLineData: MetricDataPoint[] = metrics.slice(0, 12).map((m) => ({
    name: m.name.length > 15 ? m.name.slice(0, 15) + "..." : m.name,
    value: m.value,
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-cf-accent border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <SecurityScoreCard score={overallScore} label="Overall Security" trend="up" />
        <SecurityScoreCard
          score={Math.round(
            (byCategory["compliance"]?.reduce((s, m) => s + m.value, 0) || 0) /
              (byCategory["compliance"]?.length || 1)
          )}
          label="Compliance"
          trend="stable"
        />
        <SecurityScoreCard
          score={Math.round(
            (byCategory["vulnerability"]?.reduce((s, m) => s + m.value, 0) || 0) /
              (byCategory["vulnerability"]?.length || 1)
          )}
          label="Vulnerability"
          trend="down"
        />
        <SecurityScoreCard
          score={Math.round(
            (byCategory["access"]?.reduce((s, m) => s + m.value, 0) || 0) /
              (byCategory["access"]?.length || 1)
          )}
          label="Access Control"
          trend="up"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MetricsChart data={categoryChartData} title="Average Score by Category" type="bar" />
        <MetricsChart data={providerChartData} title="Average Score by Provider" type="pie" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <MetricsChart data={metricLineData} title="Individual Metrics" type="line" />
        <AlertSummary counts={severityCounts} totalOpen={openAlertCount} />
        <ComplianceStatus scores={complianceScores} />
      </div>
    </div>
  );
}
