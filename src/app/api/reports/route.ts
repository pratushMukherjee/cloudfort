import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { generateReport, getReports } from "@/lib/services/reports";
import type { ReportType } from "@/lib/types";

export async function GET() {
  try {
    const reports = await getReports(prisma);

    return NextResponse.json({
      data: reports,
      count: reports.length,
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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validTypes: ReportType[] = [
      "compliance",
      "vulnerability",
      "incident",
      "audit",
    ];

    if (!body.type || !validTypes.includes(body.type)) {
      return NextResponse.json(
        {
          error: "Validation Error",
          message: `Type must be one of: ${validTypes.join(", ")}`,
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    const report = await generateReport(prisma, body.type);

    return NextResponse.json(
      {
        data: report,
        timestamp: new Date().toISOString(),
      },
      { status: 201 }
    );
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
