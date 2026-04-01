"use client";

import { useState } from "react";
import type { DatasetData, DatasetCategory, DatasetStatus } from "@/lib/types";

interface Props {
  datasets: DatasetData[];
  onSelect: (dataset: DatasetData) => void;
  onExport: (dataset: DatasetData) => void;
}

export default function DatasetList({ datasets, onSelect, onExport }: Props) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<DatasetCategory | "all">("all");
  const [statusFilter, setStatusFilter] = useState<DatasetStatus | "all">("all");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = datasets.filter((d) => {
    const matchesSearch =
      !search ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "all" || d.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || d.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const statusColors: Record<string, string> = {
    active: "bg-green-100 text-green-800",
    draft: "bg-yellow-100 text-yellow-800",
    archived: "bg-gray-100 text-gray-800",
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Search datasets..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="input w-64"
        />
        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value as DatasetCategory | "all");
            setPage(1);
          }}
          className="input w-40"
        >
          <option value="all">All Categories</option>
          <option value="firewall">Firewall</option>
          <option value="iam">IAM</option>
          <option value="network">Network</option>
          <option value="compliance">Compliance</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as DatasetStatus | "all");
            setPage(1);
          }}
          className="input w-36"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Version
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Rules
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {paginated.map((dataset) => (
              <tr key={dataset.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {dataset.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {dataset.description.slice(0, 60)}...
                    </p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="badge bg-indigo-100 text-indigo-800">
                    {dataset.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  v{dataset.version}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {dataset.rules.length}
                </td>
                <td className="px-4 py-3">
                  <span className={`badge ${statusColors[dataset.status]}`}>
                    {dataset.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onSelect(dataset)}
                      className="text-sm text-cf-accent hover:underline"
                    >
                      View
                    </button>
                    <button
                      onClick={() => onExport(dataset)}
                      className="text-sm text-gray-500 hover:underline"
                    >
                      Export
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing {(page - 1) * perPage + 1}-
            {Math.min(page * perPage, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="btn-secondary disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="btn-secondary disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
