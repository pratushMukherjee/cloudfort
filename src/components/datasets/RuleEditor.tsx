"use client";

import { useState } from "react";
import type { SecurityRule } from "@/lib/types";

interface Props {
  rules: SecurityRule[];
  onSave: (rules: SecurityRule[]) => void;
  readOnly?: boolean;
}

export default function RuleEditor({ rules, onSave, readOnly = false }: Props) {
  const [editingRule, setEditingRule] = useState<SecurityRule | null>(null);
  const [jsonMode, setJsonMode] = useState(false);
  const [jsonText, setJsonText] = useState(JSON.stringify(rules, null, 2));
  const [jsonError, setJsonError] = useState<string | null>(null);

  const handleJsonSave = () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!Array.isArray(parsed)) {
        setJsonError("Rules must be an array");
        return;
      }
      setJsonError(null);
      onSave(parsed);
    } catch {
      setJsonError("Invalid JSON");
    }
  };

  const toggleRule = (ruleId: string) => {
    const updated = rules.map((r) =>
      r.id === ruleId ? { ...r, enabled: !r.enabled } : r
    );
    onSave(updated);
  };

  const actionColors: Record<string, string> = {
    allow: "bg-green-100 text-green-800",
    deny: "bg-red-100 text-red-800",
    alert: "bg-yellow-100 text-yellow-800",
    log: "bg-blue-100 text-blue-800",
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-gray-700">
          Rules ({rules.length})
        </h4>
        <button
          onClick={() => {
            setJsonMode(!jsonMode);
            setJsonText(JSON.stringify(rules, null, 2));
          }}
          className="text-xs text-cf-accent hover:underline"
        >
          {jsonMode ? "Table View" : "JSON View"}
        </button>
      </div>

      {jsonMode ? (
        <div>
          <textarea
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            className="input h-64 font-mono text-xs"
            readOnly={readOnly}
          />
          {jsonError && (
            <p className="mt-1 text-xs text-red-600">{jsonError}</p>
          )}
          {!readOnly && (
            <button
              onClick={handleJsonSave}
              className="btn-primary mt-2 text-xs"
            >
              Save JSON
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className={`rounded-lg border p-3 ${
                rule.enabled
                  ? "border-gray-200 bg-white"
                  : "border-gray-100 bg-gray-50 opacity-60"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900">
                      {rule.name}
                    </span>
                    <span className={`badge ${actionColors[rule.action]}`}>
                      {rule.action}
                    </span>
                    <span className="text-xs text-gray-400">P{rule.priority}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {rule.description}
                  </p>
                  {editingRule?.id === rule.id && (
                    <code className="mt-1 block rounded bg-gray-100 p-2 text-xs text-gray-700">
                      {rule.condition}
                    </code>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setEditingRule(
                        editingRule?.id === rule.id ? null : rule
                      )
                    }
                    className="text-xs text-gray-400 hover:text-gray-600"
                  >
                    {editingRule?.id === rule.id ? "Hide" : "Details"}
                  </button>
                  {!readOnly && (
                    <button
                      onClick={() => toggleRule(rule.id)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                        rule.enabled ? "bg-cf-accent" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                          rule.enabled ? "translate-x-4" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
