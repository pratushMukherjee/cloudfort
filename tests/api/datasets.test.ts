import { describe, it, expect } from "vitest";
import { mockDatasets } from "@/lib/mock-data";
import { validateDatasetInput } from "@/lib/services/datasets";
import type { DatasetData, DatasetFilters } from "@/lib/types";

// Simulate the filtering logic from the datasets service
function filterDatasets(
  datasets: DatasetData[],
  filters: DatasetFilters
): DatasetData[] {
  let result = [...datasets];

  if (filters.category) {
    result = result.filter((d) => d.category === filters.category);
  }
  if (filters.status) {
    result = result.filter((d) => d.status === filters.status);
  }
  if (filters.search) {
    const search = filters.search.toLowerCase();
    result = result.filter(
      (d) =>
        d.name.toLowerCase().includes(search) ||
        d.description.toLowerCase().includes(search)
    );
  }

  return result;
}

describe("Datasets API logic", () => {
  it("returns all datasets when no filters applied", () => {
    const result = filterDatasets(mockDatasets, {});
    expect(result.length).toBe(mockDatasets.length);
    expect(result.length).toBeGreaterThanOrEqual(5);
  });

  it("filters datasets by category", () => {
    const result = filterDatasets(mockDatasets, { category: "firewall" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((d) => d.category === "firewall")).toBe(true);
  });

  it("filters datasets by status", () => {
    const result = filterDatasets(mockDatasets, { status: "active" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((d) => d.status === "active")).toBe(true);
  });

  it("searches datasets by name", () => {
    const result = filterDatasets(mockDatasets, { search: "WAF" });
    expect(result.length).toBeGreaterThan(0);
    expect(
      result.some((d) => d.name.toLowerCase().includes("waf"))
    ).toBe(true);
  });

  it("searches datasets by description", () => {
    const result = filterDatasets(mockDatasets, { search: "Kubernetes" });
    expect(result.length).toBeGreaterThan(0);
  });

  it("returns empty for non-matching search", () => {
    const result = filterDatasets(mockDatasets, {
      search: "xyznonexistent123",
    });
    expect(result.length).toBe(0);
  });

  it("each dataset has rules as an array", () => {
    for (const dataset of mockDatasets) {
      expect(Array.isArray(dataset.rules)).toBe(true);
      expect(dataset.rules.length).toBeGreaterThan(0);
    }
  });

  it("each dataset has valid tags", () => {
    for (const dataset of mockDatasets) {
      expect(Array.isArray(dataset.tags)).toBe(true);
      expect(dataset.tags.length).toBeGreaterThan(0);
      expect(dataset.tags.every((t) => typeof t === "string")).toBe(true);
    }
  });
});

describe("Dataset input validation", () => {
  it("accepts valid dataset input", () => {
    const result = validateDatasetInput({
      name: "Test Dataset",
      description: "A test dataset",
      category: "firewall",
      rules: [],
      tags: ["test"],
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("rejects missing name", () => {
    const result = validateDatasetInput({
      name: "",
      description: "A test dataset",
      category: "firewall",
      rules: [],
      tags: [],
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Name is required");
  });

  it("rejects missing description", () => {
    const result = validateDatasetInput({
      name: "Test",
      description: "",
      category: "firewall",
      rules: [],
      tags: [],
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Description is required");
  });

  it("rejects invalid category", () => {
    const result = validateDatasetInput({
      name: "Test",
      description: "Test",
      category: "invalid" as any,
      rules: [],
      tags: [],
    });
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("Category"))).toBe(true);
  });

  it("rejects when rules is not an array", () => {
    const result = validateDatasetInput({
      name: "Test",
      description: "Test",
      category: "firewall",
      rules: "not-array" as any,
      tags: [],
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Rules must be an array");
  });

  it("collects multiple errors", () => {
    const result = validateDatasetInput({});
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(1);
  });
});
