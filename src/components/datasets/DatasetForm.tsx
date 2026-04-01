"use client";

import { useState } from "react";
import type { CreateDatasetInput, DatasetCategory } from "@/lib/types";

interface Props {
  onSubmit: (data: CreateDatasetInput) => void;
  onCancel: () => void;
}

export default function DatasetForm({ onSubmit, onCancel }: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<DatasetCategory>("firewall");
  const [tagsInput, setTagsInput] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors: string[] = [];

    if (!name.trim()) validationErrors.push("Name is required");
    if (!description.trim()) validationErrors.push("Description is required");

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    onSubmit({
      name: name.trim(),
      description: description.trim(),
      category,
      rules: [],
      tags,
      status: "draft",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Create New Dataset</h3>

      {errors.length > 0 && (
        <div className="rounded-md bg-red-50 p-3">
          {errors.map((err, i) => (
            <p key={i} className="text-sm text-red-700">
              {err}
            </p>
          ))}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input mt-1"
          placeholder="e.g., Production WAF Rules"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input mt-1"
          rows={3}
          placeholder="Describe the purpose of this dataset..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as DatasetCategory)}
          className="input mt-1"
        >
          <option value="firewall">Firewall</option>
          <option value="iam">IAM</option>
          <option value="network">Network</option>
          <option value="compliance">Compliance</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Tags (comma-separated)
        </label>
        <input
          type="text"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          className="input mt-1"
          placeholder="e.g., production, aws, critical"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" className="btn-primary">
          Create Dataset
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}
