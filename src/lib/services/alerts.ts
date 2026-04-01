import type { PrismaClient } from "@prisma/client";
import type { AlertFilters, AlertData, UpdateAlertInput } from "../types";

export async function getAlerts(
  prisma: PrismaClient,
  filters: AlertFilters = {}
): Promise<AlertData[]> {
  const where: Record<string, unknown> = {};

  if (filters.severity) {
    where.severity = filters.severity;
  }
  if (filters.provider) {
    where.provider = filters.provider;
  }
  if (filters.status) {
    where.status = filters.status;
  }

  const alerts = await prisma.alert.findMany({
    where,
    take: filters.limit || 100,
    orderBy: { createdAt: "desc" },
  });

  return alerts.map((a) => ({
    id: a.id,
    title: a.title,
    description: a.description,
    severity: a.severity as AlertData["severity"],
    source: a.source as AlertData["source"],
    status: a.status as AlertData["status"],
    resourceId: a.resourceId,
    provider: a.provider as AlertData["provider"],
    metadata: a.metadata ? JSON.parse(a.metadata) : null,
    createdAt: a.createdAt.toISOString(),
    resolvedAt: a.resolvedAt?.toISOString() ?? null,
  }));
}

export async function updateAlertStatus(
  prisma: PrismaClient,
  input: UpdateAlertInput
): Promise<AlertData | null> {
  const existing = await prisma.alert.findUnique({ where: { id: input.id } });
  if (!existing) return null;

  const updateData: Record<string, unknown> = { status: input.status };
  if (input.status === "resolved") {
    updateData.resolvedAt = new Date();
  }

  const alert = await prisma.alert.update({
    where: { id: input.id },
    data: updateData,
  });

  return {
    id: alert.id,
    title: alert.title,
    description: alert.description,
    severity: alert.severity as AlertData["severity"],
    source: alert.source as AlertData["source"],
    status: alert.status as AlertData["status"],
    resourceId: alert.resourceId,
    provider: alert.provider as AlertData["provider"],
    metadata: alert.metadata ? JSON.parse(alert.metadata) : null,
    createdAt: alert.createdAt.toISOString(),
    resolvedAt: alert.resolvedAt?.toISOString() ?? null,
  };
}

export async function getAlertCountsBySeverity(
  prisma: PrismaClient
): Promise<Record<string, number>> {
  const alerts = await prisma.alert.groupBy({
    by: ["severity"],
    _count: { severity: true },
    where: { status: { not: "dismissed" } },
  });

  const counts: Record<string, number> = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    info: 0,
  };

  for (const a of alerts) {
    counts[a.severity] = a._count.severity;
  }

  return counts;
}
