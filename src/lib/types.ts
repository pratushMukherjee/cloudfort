// Shared type definitions for CloudFort

export type MetricCategory = "compliance" | "vulnerability" | "access" | "network";
export type CloudProvider = "aws" | "azure" | "gcp" | "on-premise";
export type DatasetCategory = "firewall" | "iam" | "network" | "compliance";
export type DatasetStatus = "active" | "archived" | "draft";
export type AlertSeverity = "critical" | "high" | "medium" | "low" | "info";
export type AlertSource = "aws-guardduty" | "azure-sentinel" | "gcp-scc" | "custom";
export type AlertStatus = "open" | "investigating" | "resolved" | "dismissed";
export type NodeType = "vpc" | "subnet" | "instance" | "firewall" | "load-balancer" | "database";
export type NodeStatus = "healthy" | "warning" | "critical";
export type ReportType = "compliance" | "vulnerability" | "incident" | "audit";

export interface SecurityMetricData {
  id: number;
  name: string;
  value: number;
  category: MetricCategory;
  provider: CloudProvider;
  timestamp: string;
}

export interface MetricDataPoint {
  name: string;
  value: number;
  category?: string;
  provider?: string;
}

export interface DatasetData {
  id: number;
  name: string;
  description: string;
  category: DatasetCategory;
  version: number;
  rules: SecurityRule[];
  tags: string[];
  status: DatasetStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SecurityRule {
  id: string;
  name: string;
  description: string;
  condition: string;
  action: "allow" | "deny" | "alert" | "log";
  priority: number;
  enabled: boolean;
}

export interface AlertData {
  id: number;
  title: string;
  description: string;
  severity: AlertSeverity;
  source: AlertSource;
  status: AlertStatus;
  resourceId: string | null;
  provider: CloudProvider;
  metadata: Record<string, unknown> | null;
  createdAt: string;
  resolvedAt: string | null;
}

export interface InfraNodeData {
  id: number;
  name: string;
  type: NodeType;
  provider: CloudProvider;
  region: string;
  status: NodeStatus;
  parentId: number | null;
  metadata: Record<string, unknown> | null;
  children?: InfraNodeData[];
}

export interface ReportData {
  id: number;
  title: string;
  type: ReportType;
  content: Record<string, unknown>;
  score: number | null;
  generatedAt: string;
}

export interface HealthStatus {
  status: "ok" | "degraded" | "down";
  database: "connected" | "disconnected";
  timestamp: string;
  version: string;
}

export interface ApiResponse<T> {
  data: T;
  count?: number;
  timestamp: string;
}

export interface ApiError {
  error: string;
  message: string;
  timestamp: string;
}

export interface MetricFilters {
  category?: MetricCategory;
  provider?: CloudProvider;
  limit?: number;
}

export interface DatasetFilters {
  category?: DatasetCategory;
  status?: DatasetStatus;
  search?: string;
}

export interface AlertFilters {
  severity?: AlertSeverity;
  provider?: CloudProvider;
  status?: AlertStatus;
  limit?: number;
}

export interface CreateDatasetInput {
  name: string;
  description: string;
  category: DatasetCategory;
  rules: SecurityRule[];
  tags: string[];
  status?: DatasetStatus;
}

export interface UpdateAlertInput {
  id: number;
  status: AlertStatus;
}

export interface ComplianceScore {
  provider: CloudProvider;
  score: number;
  total: number;
  passed: number;
  failed: number;
}

export interface SeverityCount {
  severity: AlertSeverity;
  count: number;
}
