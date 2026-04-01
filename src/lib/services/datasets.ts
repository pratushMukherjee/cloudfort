import type { PrismaClient } from "@prisma/client";
import type {
  DatasetFilters,
  DatasetData,
  CreateDatasetInput,
  SecurityRule,
} from "../types";

export async function getDatasets(
  prisma: PrismaClient,
  filters: DatasetFilters = {}
): Promise<DatasetData[]> {
  const where: Record<string, unknown> = {};

  if (filters.category) {
    where.category = filters.category;
  }
  if (filters.status) {
    where.status = filters.status;
  }
  if (filters.search) {
    where.OR = [
      { name: { contains: filters.search } },
      { description: { contains: filters.search } },
    ];
  }

  const datasets = await prisma.dataset.findMany({
    where,
    orderBy: { updatedAt: "desc" },
  });

  return datasets.map((d) => ({
    id: d.id,
    name: d.name,
    description: d.description,
    category: d.category as DatasetData["category"],
    version: d.version,
    rules: JSON.parse(d.rules) as SecurityRule[],
    tags: JSON.parse(d.tags) as string[],
    status: d.status as DatasetData["status"],
    createdAt: d.createdAt.toISOString(),
    updatedAt: d.updatedAt.toISOString(),
  }));
}

export async function createDataset(
  prisma: PrismaClient,
  input: CreateDatasetInput
): Promise<DatasetData> {
  const dataset = await prisma.dataset.create({
    data: {
      name: input.name,
      description: input.description,
      category: input.category,
      rules: JSON.stringify(input.rules),
      tags: JSON.stringify(input.tags),
      status: input.status || "draft",
    },
  });

  return {
    id: dataset.id,
    name: dataset.name,
    description: dataset.description,
    category: dataset.category as DatasetData["category"],
    version: dataset.version,
    rules: JSON.parse(dataset.rules) as SecurityRule[],
    tags: JSON.parse(dataset.tags) as string[],
    status: dataset.status as DatasetData["status"],
    createdAt: dataset.createdAt.toISOString(),
    updatedAt: dataset.updatedAt.toISOString(),
  };
}

export async function getDatasetById(
  prisma: PrismaClient,
  id: number
): Promise<DatasetData | null> {
  const dataset = await prisma.dataset.findUnique({ where: { id } });
  if (!dataset) return null;

  return {
    id: dataset.id,
    name: dataset.name,
    description: dataset.description,
    category: dataset.category as DatasetData["category"],
    version: dataset.version,
    rules: JSON.parse(dataset.rules) as SecurityRule[],
    tags: JSON.parse(dataset.tags) as string[],
    status: dataset.status as DatasetData["status"],
    createdAt: dataset.createdAt.toISOString(),
    updatedAt: dataset.updatedAt.toISOString(),
  };
}

export function validateDatasetInput(
  input: Partial<CreateDatasetInput>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!input.name || input.name.trim().length === 0) {
    errors.push("Name is required");
  }
  if (input.name && input.name.length > 100) {
    errors.push("Name must be 100 characters or less");
  }
  if (!input.description || input.description.trim().length === 0) {
    errors.push("Description is required");
  }
  if (!input.category) {
    errors.push("Category is required");
  }
  if (
    input.category &&
    !["firewall", "iam", "network", "compliance"].includes(input.category)
  ) {
    errors.push("Category must be one of: firewall, iam, network, compliance");
  }
  if (!Array.isArray(input.rules)) {
    errors.push("Rules must be an array");
  }
  if (!Array.isArray(input.tags)) {
    errors.push("Tags must be an array");
  }

  return { valid: errors.length === 0, errors };
}
