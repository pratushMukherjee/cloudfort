import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getAlerts, updateAlertStatus } from "@/lib/services/alerts";
import type { AlertFilters } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const filters: AlertFilters = {};
    const severity = searchParams.get("severity");
    const provider = searchParams.get("provider");
    const status = searchParams.get("status");
    const limit = searchParams.get("limit");

    if (severity) filters.severity = severity as AlertFilters["severity"];
    if (provider) filters.provider = provider as AlertFilters["provider"];
    if (status) filters.status = status as AlertFilters["status"];
    if (limit) filters.limit = parseInt(limit, 10);

    const alerts = await getAlerts(prisma, filters);

    return NextResponse.json({
      data: alerts,
      count: alerts.length,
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

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.id || !body.status) {
      return NextResponse.json(
        {
          error: "Validation Error",
          message: "Both id and status are required",
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    const validStatuses = ["open", "investigating", "resolved", "dismissed"];
    if (!validStatuses.includes(body.status)) {
      return NextResponse.json(
        {
          error: "Validation Error",
          message: `Status must be one of: ${validStatuses.join(", ")}`,
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    const alert = await updateAlertStatus(prisma, {
      id: body.id,
      status: body.status,
    });

    if (!alert) {
      return NextResponse.json(
        {
          error: "Not Found",
          message: `Alert with id ${body.id} not found`,
          timestamp: new Date().toISOString(),
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      data: alert,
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
