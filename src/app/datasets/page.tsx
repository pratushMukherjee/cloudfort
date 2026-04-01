"use client";

import { useEffect, useState } from "react";
import DatasetList from "@/components/datasets/DatasetList";
import DatasetForm from "@/components/datasets/DatasetForm";
import RuleEditor from "@/components/datasets/RuleEditor";
import { mockDatasets } from "@/lib/mock-data";
import type { DatasetData, CreateDatasetInput } from "@/lib/types";

export default function DatasetsPage() {
  const [datasets, setDatasets] = useState<DatasetData[]>(mockDatasets);
  const [selectedDataset, setSelectedDataset] = useState<DatasetData | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [importError, setImportError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/datasets")
      .then((res) => res.json())
      .then((data) => {
        if (data.data && data.data.length > 0) {
          setDatasets(data.data);
        }
      })
      .catch(() => {
        // Fall back to mock data silently
      })
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (input: CreateDatasetInput) => {
    try {
      const res = await fetch("/api/datasets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (data.data) {
        setDatasets((prev) => [data.data, ...prev]);
      }
    } catch {
      // Add locally as fallback
      const newDataset: DatasetData = {
        id: Date.now(),
        ...input,
        version: 1,
        status: input.status || "draft",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setDatasets((prev) => [newDataset, ...prev]);
    }
    setShowForm(false);
  };

  const handleExport = (dataset: DatasetData) => {
    const json = JSON.stringify(dataset, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${dataset.name.replace(/\s+/g, "-").toLowerCase()}-v${dataset.version}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (imported.name && imported.category && imported.rules) {
          const newDataset: DatasetData = {
            ...imported,
            id: Date.now(),
            version: (imported.version || 0) + 1,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          setDatasets((prev) => [newDataset, ...prev]);
          setImportError(null);
        } else {
          setImportError("Invalid dataset format: missing required fields");
        }
      } catch {
        setImportError("Failed to parse JSON file");
      }
    };
    reader.readAsText(file);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-cf-accent border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Security Rule Datasets
          </h2>
          <p className="text-sm text-gray-500">
            Manage and version security policies across your cloud infrastructure
          </p>
        </div>
        <div className="flex gap-3">
          <label className="btn-secondary cursor-pointer">
            Import JSON
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </label>
          <button onClick={() => setShowForm(true)} className="btn-primary">
            New Dataset
          </button>
        </div>
      </div>

      {importError && (
        <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">
          {importError}
        </div>
      )}

      {showForm && (
        <DatasetForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
      )}

      {selectedDataset ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {selectedDataset.name}
              </h3>
              <p className="text-sm text-gray-500">
                {selectedDataset.description}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="badge bg-indigo-100 text-indigo-800">
                  {selectedDataset.category}
                </span>
                <span className="text-xs text-gray-400">
                  v{selectedDataset.version}
                </span>
                {selectedDataset.tags.map((tag) => (
                  <span
                    key={tag}
                    className="badge bg-gray-100 text-gray-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => setSelectedDataset(null)}
              className="btn-secondary"
            >
              Back to List
            </button>
          </div>
          <RuleEditor
            rules={selectedDataset.rules}
            onSave={(rules) =>
              setSelectedDataset({ ...selectedDataset, rules })
            }
          />
        </div>
      ) : (
        <DatasetList
          datasets={datasets}
          onSelect={setSelectedDataset}
          onExport={handleExport}
        />
      )}
    </div>
  );
}
