import type { PrismaClient } from "@prisma/client";
import type { MetricFilters, SecurityMetricData } from "../types";

export async function getMetrics(
  prisma: PrismaClient,
  filters: MetricFilters = {}
): Promise<SecurityMetricData[]> {
  const where: Record<string, unknown> = {};

  if (filters.category) {
    where.category = filters.category;
  }
  if (filters.provider) {
    where.provider = filters.provider;
  }

  const metrics = await prisma.securityMetric.findMany({
    where,
    take: filters.limit || 100,
    orderBy: { timestamp: "desc" },
  });

  return metrics.map((m) => ({
    id: m.id,
    name: m.name,
    value: m.value,
    category: m.category as SecurityMetricData["category"],
    provider: m.provider as SecurityMetricData["provider"],
    timestamp: m.timestamp.toISOString(),
  }));
}

export async function getMetricsByCategory(
  prisma: PrismaClient,
  category: string
): Promise<SecurityMetricData[]> {
  return getMetrics(prisma, { category: category as MetricFilters["category"] });
}

export async function getLatestMetrics(
  prisma: PrismaClient,
  limit: number = 20
): Promise<SecurityMetricData[]> {
  return getMetrics(prisma, { limit });
}
