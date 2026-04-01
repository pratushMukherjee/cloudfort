import type {
  AlertSeverity,
  AlertStatus,
  ComplianceScore,
  CloudProvider,
  SeverityCount,
  SecurityMetricData,
  AlertData,
  NodeStatus,
} from "./types";

/**
 * Returns a Tailwind CSS color class based on the security score.
 * Green for 80+, yellow for 60-79, orange for 40-59, red for below 40.
 */
export function getScoreColor(score: number): string {
  if (score >= 80) return "text-green-500";
  if (score >= 60) return "text-yellow-500";
  if (score >= 40) return "text-orange-500";
  return "text-red-500";
}

/**
 * Returns a Tailwind CSS background color class based on the security score.
 */
export function getScoreBgColor(score: number): string {
  if (score >= 80) return "bg-green-500";
  if (score >= 60) return "bg-yellow-500";
  if (score >= 40) return "bg-orange-500";
  return "bg-red-500";
}

/**
 * Returns a human-readable label for the score range.
 */
export function getScoreLabel(score: number): string {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  if (score >= 40) return "Fair";
  return "Critical";
}

/**
 * Severity ordering for sorting alerts (most severe first).
 */
const SEVERITY_ORDER: Record<AlertSeverity, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
  info: 4,
};

/**
 * Sorts alerts by severity (critical first) then by creation date (newest first).
 */
export function sortAlertsBySeverity(alerts: AlertData[]): AlertData[] {
  return [...alerts].sort((a, b) => {
    const severityDiff =
      SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
    if (severityDiff !== 0) return severityDiff;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

/**
 * Returns the severity numeric weight (lower = more severe).
 */
export function getSeverityWeight(severity: AlertSeverity): number {
  return SEVERITY_ORDER[severity];
}

/**
 * Returns a Tailwind color class for severity badges.
 */
export function getSeverityColor(severity: AlertSeverity): string {
  const colors: Record<AlertSeverity, string> = {
    critical: "bg-red-600 text-white",
    high: "bg-orange-500 text-white",
    medium: "bg-yellow-500 text-black",
    low: "bg-blue-500 text-white",
    info: "bg-gray-500 text-white",
  };
  return colors[severity];
}

/**
 * Returns a Tailwind color class for node status indicators.
 */
export function getNodeStatusColor(status: NodeStatus): string {
  const colors: Record<NodeStatus, string> = {
    healthy: "bg-green-500",
    warning: "bg-yellow-500",
    critical: "bg-red-500",
  };
  return colors[status];
}

/**
 * Returns a Tailwind color class for alert status.
 */
export function getAlertStatusColor(status: AlertStatus): string {
  const colors: Record<AlertStatus, string> = {
    open: "bg-red-100 text-red-800",
    investigating: "bg-yellow-100 text-yellow-800",
    resolved: "bg-green-100 text-green-800",
    dismissed: "bg-gray-100 text-gray-800",
  };
  return colors[status];
}

/**
 * Returns a color for each cloud provider for charts.
 */
export function getProviderColor(provider: CloudProvider): string {
  const colors: Record<CloudProvider, string> = {
    aws: "#FF9900",
    azure: "#0078D4",
    gcp: "#4285F4",
    "on-premise": "#6B7280",
  };
  return colors[provider];
}

/**
 * Formats a date string to a human-readable relative time.
 */
export function formatRelativeTime(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 30) return `${diffDay}d ago`;
  return date.toLocaleDateString();
}

/**
 * Formats a date as ISO date string (YYYY-MM-DD).
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toISOString().split("T")[0];
}

/**
 * Calculates the overall security score from metrics.
 * Weights: compliance=0.35, vulnerability=0.30, access=0.20, network=0.15
 */
export function calculateSecurityScore(metrics: SecurityMetricData[]): number {
  const weights: Record<string, number> = {
    compliance: 0.35,
    vulnerability: 0.3,
    access: 0.2,
    network: 0.15,
  };

  const categoryAverages: Record<string, { sum: number; count: number }> = {};

  for (const metric of metrics) {
    if (!categoryAverages[metric.category]) {
      categoryAverages[metric.category] = { sum: 0, count: 0 };
    }
    categoryAverages[metric.category].sum += metric.value;
    categoryAverages[metric.category].count += 1;
  }

  let totalScore = 0;
  let totalWeight = 0;

  for (const [category, data] of Object.entries(categoryAverages)) {
    const avg = data.sum / data.count;
    const weight = weights[category] ?? 0.1;
    totalScore += avg * weight;
    totalWeight += weight;
  }

  if (totalWeight === 0) return 0;
  return Math.round(totalScore / totalWeight);
}

/**
 * Counts alerts by severity.
 */
export function countAlertsBySeverity(alerts: AlertData[]): SeverityCount[] {
  const counts: Record<string, number> = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    info: 0,
  };

  for (const alert of alerts) {
    counts[alert.severity] = (counts[alert.severity] || 0) + 1;
  }

  return Object.entries(counts).map(([severity, count]) => ({
    severity: severity as AlertSeverity,
    count,
  }));
}

/**
 * Calculates compliance scores per provider.
 */
export function calculateComplianceScores(
  metrics: SecurityMetricData[]
): ComplianceScore[] {
  const complianceMetrics = metrics.filter((m) => m.category === "compliance");
  const byProvider: Record<string, number[]> = {};

  for (const metric of complianceMetrics) {
    if (!byProvider[metric.provider]) {
      byProvider[metric.provider] = [];
    }
    byProvider[metric.provider].push(metric.value);
  }

  return Object.entries(byProvider).map(([provider, values]) => {
    const passed = values.filter((v) => v >= 70).length;
    const failed = values.length - passed;
    const score = Math.round(
      values.reduce((a, b) => a + b, 0) / values.length
    );
    return {
      provider: provider as CloudProvider,
      score,
      total: values.length,
      passed,
      failed,
    };
  });
}

/**
 * Validates a dataset name (non-empty, max 100 chars, alphanumeric with spaces/hyphens).
 */
export function validateDatasetName(name: string): {
  valid: boolean;
  error?: string;
} {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: "Name is required" };
  }
  if (name.length > 100) {
    return { valid: false, error: "Name must be 100 characters or less" };
  }
  if (!/^[a-zA-Z0-9\s\-_]+$/.test(name)) {
    return {
      valid: false,
      error: "Name can only contain letters, numbers, spaces, hyphens, and underscores",
    };
  }
  return { valid: true };
}

/**
 * Validates a dataset category.
 */
export function validateCategory(
  category: string
): category is "firewall" | "iam" | "network" | "compliance" {
  return ["firewall", "iam", "network", "compliance"].includes(category);
}

/**
 * Normalizes an alert from different cloud provider formats into our standard format.
 */
export function normalizeAlertSeverity(
  source: string,
  rawSeverity: string
): AlertSeverity {
  const normalized = rawSeverity.toLowerCase();

  if (source.startsWith("aws")) {
    const mapping: Record<string, AlertSeverity> = {
      "8": "critical",
      "5": "high",
      "3": "medium",
      "2": "low",
      "1": "info",
    };
    return mapping[normalized] || "medium";
  }

  if (source.startsWith("azure")) {
    const mapping: Record<string, AlertSeverity> = {
      high: "critical",
      medium: "high",
      low: "medium",
      informational: "info",
    };
    return mapping[normalized] || "medium";
  }

  const directMapping: Record<string, AlertSeverity> = {
    critical: "critical",
    high: "high",
    medium: "medium",
    low: "low",
    info: "info",
    informational: "info",
  };

  return directMapping[normalized] || "medium";
}

/**
 * Generates a report score based on alert and metric data.
 */
export function calculateReportScore(
  openAlerts: number,
  totalAlerts: number,
  avgMetricScore: number
): number {
  if (totalAlerts === 0) return Math.round(avgMetricScore);

  const resolvedRatio = 1 - openAlerts / totalAlerts;
  const alertScore = resolvedRatio * 100;
  const combinedScore = avgMetricScore * 0.6 + alertScore * 0.4;
  return Math.round(Math.max(0, Math.min(100, combinedScore)));
}

/**
 * Truncates a string and appends ellipsis if needed.
 */
export function truncate(str: string, maxLen: number): string {
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen - 3) + "...";
}

/**
 * Groups an array of items by a key.
 */
export function groupBy<T>(items: T[], keyFn: (item: T) => string): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const key = keyFn(item);
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
  }
  return groups;
}
