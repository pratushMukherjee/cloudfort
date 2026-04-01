import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import {
  getDatasets,
  createDataset,
  validateDatasetInput,
} from "@/lib/services/datasets";
import type { DatasetFilters } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const filters: DatasetFilters = {};
    const category = searchParams.get("category");
    const status = searchParams.get("status");
    const search = searchParams.get("search");

    if (category) filters.category = category as DatasetFilters["category"];
    if (status) filters.status = status as DatasetFilters["status"];
    if (search) filters.search = search;

    const datasets = await getDatasets(prisma, filters);

    return NextResponse.json({
      data: datasets,
      count: datasets.length,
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

    const validation = validateDatasetInput(body);
    if (!validation.valid) {
      return NextResponse.json(
        {
          error: "Validation Error",
          message: validation.errors.join(", "),
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    const dataset = await createDataset(prisma, {
      name: body.name,
      description: body.description,
      category: body.category,
      rules: body.rules || [],
      tags: body.tags || [],
      status: body.status,
    });

    return NextResponse.json(
      {
        data: dataset,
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
