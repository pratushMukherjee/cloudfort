import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getMetrics } from "@/lib/services/metrics";
import type { MetricFilters } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const filters: MetricFilters = {};
    const category = searchParams.get("category");
    const provider = searchParams.get("provider");
    const limit = searchParams.get("limit");

    if (category) filters.category = category as MetricFilters["category"];
    if (provider) filters.provider = provider as MetricFilters["provider"];
    if (limit) filters.limit = parseInt(limit, 10);

    const metrics = await getMetrics(prisma, filters);

    return NextResponse.json({
      data: metrics,
      count: metrics.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Internal Server Error",
        message: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
