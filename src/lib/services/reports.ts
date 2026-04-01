import type { PrismaClient } from "@prisma/client";
import type { ReportData, ReportType } from "../types";
import { calculateReportScore } from "../utils";

export async function generateReport(
  prisma: PrismaClient,
  type: ReportType
): Promise<ReportData> {
  const [metrics, alerts, openAlerts] = await Promise.all([
    prisma.securityMetric.findMany({
      where: type === "compliance" ? { category: "compliance" } : undefined,
    }),
    prisma.alert.count(),
    prisma.alert.count({ where: { status: "open" } }),
  ]);

  const avgMetricScore =
    metrics.length > 0
      ? metrics.reduce((sum, m) => sum + m.value, 0) / metrics.length
      : 0;

  const score = calculateReportScore(openAlerts, alerts, avgMetricScore);

  const content = {
    type,
    generatedAt: new Date().toISOString(),
    summary: {
      totalMetrics: metrics.length,
      averageScore: Math.round(avgMetricScore),
      totalAlerts: alerts,
      openAlerts,
      overallScore: score,
    },
    categories: await getCategoryBreakdown(prisma),
    providers: await getProviderBreakdown(prisma),
    recommendations: generateRecommendations(type, score),
  };

  const report = await prisma.report.create({
    data: {
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Report - ${new Date().toISOString().split("T")[0]}`,
      type,
      content: JSON.stringify(content),
      score,
    },
  });

  return {
    id: report.id,
    title: report.title,
    type: report.type as ReportType,
    content: JSON.parse(report.content),
    score: report.score,
    generatedAt: report.generatedAt.toISOString(),
  };
}

async function getCategoryBreakdown(
  prisma: PrismaClient
): Promise<Record<string, { avg: number; count: number }>> {
  const metrics = await prisma.securityMetric.groupBy({
    by: ["category"],
    _avg: { value: true },
    _count: { category: true },
  });

  const result: Record<string, { avg: number; count: number }> = {};
  for (const m of metrics) {
    result[m.category] = {
      avg: Math.round(m._avg.value || 0),
      count: m._count.category,
    };
  }
  return result;
}

async function getProviderBreakdown(
  prisma: PrismaClient
): Promise<Record<string, { avgScore: number; alertCount: number }>> {
  const [metricsByProvider, alertsByProvider] = await Promise.all([
    prisma.securityMetric.groupBy({
      by: ["provider"],
      _avg: { value: true },
    }),
    prisma.alert.groupBy({
      by: ["provider"],
      _count: { provider: true },
    }),
  ]);

  const result: Record<string, { avgScore: number; alertCount: number }> = {};

  for (const m of metricsByProvider) {
    result[m.provider] = {
      avgScore: Math.round(m._avg.value || 0),
      alertCount: 0,
    };
  }

  for (const a of alertsByProvider) {
    if (!result[a.provider]) {
      result[a.provider] = { avgScore: 0, alertCount: 0 };
    }
    result[a.provider].alertCount = a._count.provider;
  }

  return result;
}

function generateRecommendations(
  type: ReportType,
  score: number
): string[] {
  const recommendations: string[] = [];

  if (score < 60) {
    recommendations.push(
      "URGENT: Overall security posture is below acceptable threshold. Immediate remediation required."
    );
  }

  switch (type) {
    case "compliance":
      recommendations.push("Review and update compliance policies quarterly");
      recommendations.push("Enable automated compliance scanning across all providers");
      if (score < 80) {
        recommendations.push("Address CIS benchmark failures in production environments");
      }
      break;
    case "vulnerability":
      recommendations.push("Implement automated patching for critical CVEs within 48 hours");
      recommendations.push("Enable container image scanning in CI/CD pipelines");
      if (score < 70) {
        recommendations.push("Conduct emergency vulnerability assessment on all public-facing assets");
      }
      break;
    case "incident":
      recommendations.push("Review incident response playbooks and update contact lists");
      recommendations.push("Conduct tabletop exercise for critical infrastructure failure scenarios");
      break;
    case "audit":
      recommendations.push("Ensure all administrative actions are logged and auditable");
      recommendations.push("Review and rotate service account credentials");
      recommendations.push("Validate backup and disaster recovery procedures");
      break;
  }

  return recommendations;
}

export async function getReports(
  prisma: PrismaClient
): Promise<ReportData[]> {
  const reports = await prisma.report.findMany({
    orderBy: { generatedAt: "desc" },
    take: 20,
  });

  return reports.map((r) => ({
    id: r.id,
    title: r.title,
    type: r.type as ReportType,
    content: JSON.parse(r.content),
    score: r.score,
    generatedAt: r.generatedAt.toISOString(),
  }));
}
