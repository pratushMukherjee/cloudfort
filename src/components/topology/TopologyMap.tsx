"use client";

import { useState } from "react";
import type { InfraNodeData, CloudProvider } from "@/lib/types";
import { getNodeStatusColor } from "@/lib/utils";

interface Props {
  nodes: InfraNodeData[];
}

interface TreeNode extends InfraNodeData {
  children: TreeNode[];
}

function buildTree(nodes: InfraNodeData[]): TreeNode[] {
  const nodeMap = new Map<number, TreeNode>();
  const roots: TreeNode[] = [];

  for (const node of nodes) {
    nodeMap.set(node.id, { ...node, children: [] });
  }

  for (const node of nodes) {
    const treeNode = nodeMap.get(node.id)!;
    if (node.parentId && nodeMap.has(node.parentId)) {
      nodeMap.get(node.parentId)!.children.push(treeNode);
    } else {
      roots.push(treeNode);
    }
  }

  return roots;
}

const typeIcons: Record<string, string> = {
  vpc: "VPC",
  subnet: "SUB",
  instance: "EC2",
  firewall: "FW",
  "load-balancer": "LB",
  database: "DB",
};

const providerColors: Record<CloudProvider, string> = {
  aws: "border-orange-400 bg-orange-50",
  azure: "border-blue-400 bg-blue-50",
  gcp: "border-sky-400 bg-sky-50",
  "on-premise": "border-gray-400 bg-gray-50",
};

function NodeCard({
  node,
  depth,
  onSelect,
}: {
  node: TreeNode;
  depth: number;
  onSelect: (node: TreeNode) => void;
}) {
  const [expanded, setExpanded] = useState(depth < 2);

  return (
    <div className={depth > 0 ? "ml-6 border-l border-gray-200 pl-4" : ""}>
      <div
        className={`my-1 flex cursor-pointer items-center gap-2 rounded-lg border-2 px-3 py-2 transition-shadow hover:shadow-sm ${providerColors[node.provider]}`}
        onClick={() => onSelect(node)}
      >
        <div className={`h-2.5 w-2.5 rounded-full ${getNodeStatusColor(node.status)}`} />
        <span className="rounded bg-white px-1.5 py-0.5 text-xs font-bold text-gray-600">
          {typeIcons[node.type] || node.type}
        </span>
        <span className="text-sm font-medium text-gray-800">{node.name}</span>
        <span className="text-xs text-gray-400">{node.region}</span>
        {node.children.length > 0 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
            className="ml-auto text-xs text-gray-400 hover:text-gray-600"
          >
            {expanded ? "[-]" : `[+${node.children.length}]`}
          </button>
        )}
      </div>
      {expanded &&
        node.children.map((child) => (
          <NodeCard
            key={child.id}
            node={child}
            depth={depth + 1}
            onSelect={onSelect}
          />
        ))}
    </div>
  );
}

export default function TopologyMap({ nodes }: Props) {
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [providerFilter, setProviderFilter] = useState<CloudProvider | "all">("all");

  const tree = buildTree(nodes);
  const filteredTree =
    providerFilter === "all"
      ? tree
      : tree.filter((n) => n.provider === providerFilter);

  return (
    <div className="flex gap-6">
      <div className="flex-1">
        <div className="mb-4 flex items-center gap-3">
          <select
            value={providerFilter}
            onChange={(e) => setProviderFilter(e.target.value as CloudProvider | "all")}
            className="input w-40"
          >
            <option value="all">All Providers</option>
            <option value="aws">AWS</option>
            <option value="azure">Azure</option>
            <option value="gcp">GCP</option>
          </select>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-500" />
              Healthy
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-yellow-500" />
              Warning
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-500" />
              Critical
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          {filteredTree.map((root) => (
            <NodeCard
              key={root.id}
              node={root}
              depth={0}
              onSelect={setSelectedNode}
            />
          ))}
          {filteredTree.length === 0 && (
            <p className="py-8 text-center text-gray-400">
              No infrastructure nodes found.
            </p>
          )}
        </div>
      </div>

      {selectedNode && (
        <div className="w-80">
          <div className="card sticky top-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">
                Node Details
              </h3>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <dl className="space-y-2">
              <div>
                <dt className="text-xs text-gray-500">Name</dt>
                <dd className="text-sm font-medium text-gray-900">
                  {selectedNode.name}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Type</dt>
                <dd className="text-sm text-gray-700">{selectedNode.type}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Provider</dt>
                <dd className="text-sm uppercase text-gray-700">
                  {selectedNode.provider}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Region</dt>
                <dd className="text-sm text-gray-700">{selectedNode.region}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Status</dt>
                <dd>
                  <span
                    className={`badge ${
                      selectedNode.status === "healthy"
                        ? "bg-green-100 text-green-800"
                        : selectedNode.status === "warning"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                    }`}
                  >
                    {selectedNode.status}
                  </span>
                </dd>
              </div>
              {selectedNode.metadata && (
                <div>
                  <dt className="text-xs text-gray-500">Metadata</dt>
                  <dd>
                    <pre className="mt-1 overflow-x-auto rounded bg-gray-100 p-2 text-xs text-gray-700">
                      {JSON.stringify(selectedNode.metadata, null, 2)}
                    </pre>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-gray-500">Children</dt>
                <dd className="text-sm text-gray-700">
                  {selectedNode.children.length} node
                  {selectedNode.children.length !== 1 ? "s" : ""}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
