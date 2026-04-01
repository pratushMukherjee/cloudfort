import type {
  SecurityMetricData,
  DatasetData,
  AlertData,
  InfraNodeData,
} from "./types";

export const mockMetrics: SecurityMetricData[] = [
  // Compliance metrics
  { id: 1, name: "CIS Benchmark Score", value: 85, category: "compliance", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
  { id: 2, name: "SOC2 Compliance", value: 92, category: "compliance", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
  { id: 3, name: "PCI-DSS Score", value: 78, category: "compliance", provider: "azure", timestamp: "2026-03-28T10:00:00Z" },
  { id: 4, name: "HIPAA Compliance", value: 88, category: "compliance", provider: "azure", timestamp: "2026-03-28T10:00:00Z" },
  { id: 5, name: "ISO 27001 Score", value: 81, category: "compliance", provider: "gcp", timestamp: "2026-03-28T10:00:00Z" },
  { id: 6, name: "NIST Framework", value: 74, category: "compliance", provider: "gcp", timestamp: "2026-03-28T10:00:00Z" },

  // Vulnerability metrics
  { id: 7, name: "Patch Compliance", value: 72, category: "vulnerability", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
  { id: 8, name: "CVE Exposure Score", value: 65, category: "vulnerability", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
  { id: 9, name: "Container Vuln Score", value: 80, category: "vulnerability", provider: "azure", timestamp: "2026-03-28T10:00:00Z" },
  { id: 10, name: "Dependency Audit", value: 58, category: "vulnerability", provider: "gcp", timestamp: "2026-03-28T10:00:00Z" },

  // Access metrics
  { id: 11, name: "MFA Coverage", value: 95, category: "access", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
  { id: 12, name: "IAM Policy Score", value: 82, category: "access", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
  { id: 13, name: "Least Privilege Score", value: 68, category: "access", provider: "azure", timestamp: "2026-03-28T10:00:00Z" },
  { id: 14, name: "Service Account Audit", value: 75, category: "access", provider: "gcp", timestamp: "2026-03-28T10:00:00Z" },

  // Network metrics
  { id: 15, name: "Firewall Coverage", value: 90, category: "network", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
  { id: 16, name: "Encryption in Transit", value: 88, category: "network", provider: "azure", timestamp: "2026-03-28T10:00:00Z" },
  { id: 17, name: "Network Segmentation", value: 76, category: "network", provider: "gcp", timestamp: "2026-03-28T10:00:00Z" },
  { id: 18, name: "DDoS Protection", value: 94, category: "network", provider: "aws", timestamp: "2026-03-28T10:00:00Z" },
];

export const mockDatasets: DatasetData[] = [
  {
    id: 1,
    name: "AWS WAF Core Rules",
    description: "Core WAF rules for AWS CloudFront and ALB deployments covering OWASP Top 10",
    category: "firewall",
    version: 3,
    rules: [
      { id: "waf-001", name: "SQL Injection Prevention", description: "Block common SQL injection patterns", condition: "request.query MATCHES sql_injection_patterns", action: "deny", priority: 1, enabled: true },
      { id: "waf-002", name: "XSS Prevention", description: "Block cross-site scripting attempts", condition: "request.body MATCHES xss_patterns", action: "deny", priority: 2, enabled: true },
      { id: "waf-003", name: "Rate Limiting", description: "Limit requests per IP to 1000/min", condition: "request.rate > 1000", action: "deny", priority: 3, enabled: true },
    ],
    tags: ["aws", "waf", "owasp", "production"],
    status: "active",
    createdAt: "2026-02-15T08:00:00Z",
    updatedAt: "2026-03-25T14:30:00Z",
  },
  {
    id: 2,
    name: "Multi-Cloud IAM Policies",
    description: "Standardized IAM policies enforcing least privilege across AWS, Azure, and GCP",
    category: "iam",
    version: 5,
    rules: [
      { id: "iam-001", name: "No Wildcard Permissions", description: "Deny IAM policies with * resource access", condition: "policy.resource == '*' AND policy.action == '*'", action: "deny", priority: 1, enabled: true },
      { id: "iam-002", name: "Require MFA for Console", description: "Enforce MFA for all console access", condition: "auth.method == 'console' AND auth.mfa == false", action: "deny", priority: 1, enabled: true },
      { id: "iam-003", name: "Service Account Rotation", description: "Alert on service accounts older than 90 days", condition: "serviceAccount.age > 90", action: "alert", priority: 2, enabled: true },
      { id: "iam-004", name: "Cross-Account Access Audit", description: "Log all cross-account role assumptions", condition: "auth.type == 'cross-account'", action: "log", priority: 3, enabled: true },
    ],
    tags: ["iam", "multi-cloud", "least-privilege", "mfa"],
    status: "active",
    createdAt: "2026-01-10T09:00:00Z",
    updatedAt: "2026-03-28T11:15:00Z",
  },
  {
    id: 3,
    name: "Network Segmentation Rules",
    description: "Network security rules for VPC/VNet segmentation across environments",
    category: "network",
    version: 2,
    rules: [
      { id: "net-001", name: "Block Cross-Env Traffic", description: "Block traffic from prod to dev subnets", condition: "src.env == 'prod' AND dst.env == 'dev'", action: "deny", priority: 1, enabled: true },
      { id: "net-002", name: "Restrict DB Ports", description: "Only allow DB traffic from app subnets", condition: "dst.port IN [3306, 5432, 27017] AND src.subnet != 'app'", action: "deny", priority: 1, enabled: true },
      { id: "net-003", name: "Enforce TLS", description: "Alert on unencrypted traffic on public subnets", condition: "network.encryption == false AND subnet.type == 'public'", action: "alert", priority: 2, enabled: true },
    ],
    tags: ["network", "segmentation", "vpc", "zero-trust"],
    status: "active",
    createdAt: "2026-02-20T10:00:00Z",
    updatedAt: "2026-03-20T16:45:00Z",
  },
  {
    id: 4,
    name: "CIS Compliance Checks",
    description: "Automated compliance checks based on CIS Benchmarks for cloud infrastructure",
    category: "compliance",
    version: 4,
    rules: [
      { id: "cis-001", name: "Root Account MFA", description: "Ensure root account has MFA enabled", condition: "account.type == 'root' AND account.mfa == false", action: "alert", priority: 1, enabled: true },
      { id: "cis-002", name: "Encryption at Rest", description: "Ensure all storage volumes are encrypted", condition: "storage.encrypted == false", action: "alert", priority: 1, enabled: true },
      { id: "cis-003", name: "Public Access Block", description: "Ensure S3 buckets block public access", condition: "s3.publicAccess == true", action: "deny", priority: 1, enabled: true },
      { id: "cis-004", name: "CloudTrail Enabled", description: "Ensure CloudTrail is enabled in all regions", condition: "cloudtrail.enabled == false", action: "alert", priority: 2, enabled: true },
      { id: "cis-005", name: "VPC Flow Logs", description: "Ensure VPC flow logs are enabled", condition: "vpc.flowLogs == false", action: "alert", priority: 2, enabled: true },
    ],
    tags: ["cis", "compliance", "benchmark", "audit"],
    status: "active",
    createdAt: "2026-01-05T07:00:00Z",
    updatedAt: "2026-03-27T09:30:00Z",
  },
  {
    id: 5,
    name: "Container Security Policies",
    description: "Security policies for Kubernetes and container workloads",
    category: "firewall",
    version: 1,
    rules: [
      { id: "k8s-001", name: "No Privileged Containers", description: "Block containers running in privileged mode", condition: "container.privileged == true", action: "deny", priority: 1, enabled: true },
      { id: "k8s-002", name: "Image Registry Whitelist", description: "Only allow images from trusted registries", condition: "image.registry NOT IN approved_registries", action: "deny", priority: 1, enabled: true },
      { id: "k8s-003", name: "Resource Limits Required", description: "Require CPU and memory limits on all pods", condition: "pod.resources.limits == null", action: "deny", priority: 2, enabled: true },
    ],
    tags: ["kubernetes", "containers", "docker", "security"],
    status: "draft",
    createdAt: "2026-03-20T13:00:00Z",
    updatedAt: "2026-03-28T08:00:00Z",
  },
];

export const mockAlerts: AlertData[] = [
  { id: 1, title: "Unauthorized API call from unknown IP", description: "GuardDuty detected an API call from IP 198.51.100.42 that is not in the known IP list for the production account.", severity: "critical", source: "aws-guardduty", status: "open", resourceId: "arn:aws:iam::123456789:role/admin", provider: "aws", metadata: { sourceIp: "198.51.100.42", apiCall: "AssumeRole", accountId: "123456789" }, createdAt: "2026-03-28T14:30:00Z", resolvedAt: null },
  { id: 2, title: "S3 bucket policy changed to public", description: "An S3 bucket policy was modified to allow public read access. This may expose sensitive data.", severity: "critical", source: "aws-guardduty", status: "investigating", resourceId: "arn:aws:s3:::prod-data-bucket", provider: "aws", metadata: { bucket: "prod-data-bucket", previousPolicy: "private", newPolicy: "public-read" }, createdAt: "2026-03-28T13:15:00Z", resolvedAt: null },
  { id: 3, title: "Brute force SSH attempt detected", description: "Azure Sentinel detected multiple failed SSH login attempts on vm-prod-web-01.", severity: "high", source: "azure-sentinel", status: "open", resourceId: "/subscriptions/abc/resourceGroups/prod/vm/web-01", provider: "azure", metadata: { attempts: 450, sourceIps: ["203.0.113.5", "203.0.113.6"], targetPort: 22 }, createdAt: "2026-03-28T12:00:00Z", resolvedAt: null },
  { id: 4, title: "Anomalous outbound data transfer", description: "Unusual outbound data transfer of 50GB detected from production database server.", severity: "high", source: "aws-guardduty", status: "investigating", resourceId: "i-0abc123def456", provider: "aws", metadata: { bytesTransferred: 53687091200, destinationIp: "198.51.100.100", duration: "2h" }, createdAt: "2026-03-28T11:30:00Z", resolvedAt: null },
  { id: 5, title: "GCP service account key not rotated", description: "Service account key for compute-engine-sa has not been rotated in 120 days.", severity: "medium", source: "gcp-scc", status: "open", resourceId: "projects/myproject/serviceAccounts/compute-sa", provider: "gcp", metadata: { keyAge: 120, lastRotated: "2025-11-28T00:00:00Z" }, createdAt: "2026-03-28T10:00:00Z", resolvedAt: null },
  { id: 6, title: "Unencrypted RDS instance detected", description: "RDS instance db-legacy-orders is running without storage encryption enabled.", severity: "medium", source: "custom", status: "open", resourceId: "arn:aws:rds:us-east-1:123456789:db/legacy-orders", provider: "aws", metadata: { engine: "mysql", version: "5.7", storageGb: 500 }, createdAt: "2026-03-28T09:00:00Z", resolvedAt: null },
  { id: 7, title: "Azure NSG allows all inbound traffic", description: "Network security group nsg-staging allows inbound traffic from 0.0.0.0/0 on all ports.", severity: "high", source: "azure-sentinel", status: "open", resourceId: "/subscriptions/abc/resourceGroups/staging/nsg/all-open", provider: "azure", metadata: { rule: "AllowAll", direction: "inbound", sourceRange: "0.0.0.0/0" }, createdAt: "2026-03-27T16:00:00Z", resolvedAt: null },
  { id: 8, title: "SSL certificate expiring in 7 days", description: "SSL certificate for api.example.com expires on 2026-04-04.", severity: "medium", source: "custom", status: "investigating", resourceId: "cert-abc123", provider: "aws", metadata: { domain: "api.example.com", expiresAt: "2026-04-04T00:00:00Z", issuer: "Let's Encrypt" }, createdAt: "2026-03-27T08:00:00Z", resolvedAt: null },
  { id: 9, title: "CloudTrail logging disabled in eu-west-1", description: "CloudTrail logging was disabled in the eu-west-1 region. This creates a blind spot for audit.", severity: "critical", source: "aws-guardduty", status: "resolved", resourceId: "arn:aws:cloudtrail:eu-west-1:123456789:trail/main", provider: "aws", metadata: { region: "eu-west-1", disabledBy: "admin-user", disabledAt: "2026-03-26T22:00:00Z" }, createdAt: "2026-03-26T22:05:00Z", resolvedAt: "2026-03-27T06:00:00Z" },
  { id: 10, title: "GCP firewall rule allows SSH from internet", description: "Firewall rule allow-ssh-all permits SSH access from 0.0.0.0/0.", severity: "high", source: "gcp-scc", status: "open", resourceId: "projects/myproject/firewalls/allow-ssh-all", provider: "gcp", metadata: { ports: ["22"], sourceRanges: ["0.0.0.0/0"], targetTags: ["web-servers"] }, createdAt: "2026-03-26T15:00:00Z", resolvedAt: null },
  { id: 11, title: "Unused IAM role with admin permissions", description: "IAM role legacy-deploy-role has admin permissions but hasn't been used in 180 days.", severity: "medium", source: "custom", status: "open", resourceId: "arn:aws:iam::123456789:role/legacy-deploy", provider: "aws", metadata: { lastUsed: "2025-09-28T00:00:00Z", permissions: "AdministratorAccess" }, createdAt: "2026-03-26T12:00:00Z", resolvedAt: null },
  { id: 12, title: "Container image vulnerability scan failed", description: "Container image prod/api:v2.3.1 has 3 critical CVEs.", severity: "high", source: "custom", status: "investigating", resourceId: "prod/api:v2.3.1", provider: "aws", metadata: { criticalCves: 3, highCves: 8, image: "prod/api:v2.3.1" }, createdAt: "2026-03-26T10:00:00Z", resolvedAt: null },
  { id: 13, title: "Successful login from unusual location", description: "Admin user logged in from a new location: São Paulo, Brazil.", severity: "low", source: "azure-sentinel", status: "resolved", resourceId: "user-admin@company.com", provider: "azure", metadata: { location: "São Paulo, Brazil", previousLocation: "New York, US", riskScore: 45 }, createdAt: "2026-03-25T20:00:00Z", resolvedAt: "2026-03-26T08:00:00Z" },
  { id: 14, title: "CloudSQL backup not configured", description: "CloudSQL instance prod-analytics does not have automated backups configured.", severity: "low", source: "gcp-scc", status: "open", resourceId: "projects/myproject/instances/prod-analytics", provider: "gcp", metadata: { instanceType: "db-n1-standard-4", storageGb: 250 }, createdAt: "2026-03-25T14:00:00Z", resolvedAt: null },
  { id: 15, title: "Security group change audit", description: "15 security group modifications detected across production VPCs in the last 24 hours.", severity: "info", source: "custom", status: "dismissed", resourceId: null, provider: "aws", metadata: { changes: 15, vpcCount: 3, timeWindow: "24h" }, createdAt: "2026-03-25T08:00:00Z", resolvedAt: null },
];

export const mockInfraNodes: InfraNodeData[] = [
  // AWS
  { id: 1, name: "aws-prod-vpc", type: "vpc", provider: "aws", region: "us-east-1", status: "healthy", parentId: null, metadata: { cidr: "10.0.0.0/16" } },
  { id: 2, name: "aws-pub-subnet-1a", type: "subnet", provider: "aws", region: "us-east-1", status: "healthy", parentId: 1, metadata: { cidr: "10.0.1.0/24", az: "us-east-1a" } },
  { id: 3, name: "aws-priv-subnet-1a", type: "subnet", provider: "aws", region: "us-east-1", status: "healthy", parentId: 1, metadata: { cidr: "10.0.2.0/24", az: "us-east-1a" } },
  { id: 4, name: "aws-prod-alb", type: "load-balancer", provider: "aws", region: "us-east-1", status: "healthy", parentId: 2, metadata: { type: "application", scheme: "internet-facing" } },
  { id: 5, name: "aws-web-01", type: "instance", provider: "aws", region: "us-east-1", status: "healthy", parentId: 2, metadata: { instanceType: "t3.large", os: "Amazon Linux 2" } },
  { id: 6, name: "aws-web-02", type: "instance", provider: "aws", region: "us-east-1", status: "warning", parentId: 2, metadata: { instanceType: "t3.large", os: "Amazon Linux 2" } },
  { id: 7, name: "aws-prod-waf", type: "firewall", provider: "aws", region: "us-east-1", status: "healthy", parentId: 1, metadata: { type: "WAFv2", rules: 24 } },
  { id: 8, name: "aws-prod-rds", type: "database", provider: "aws", region: "us-east-1", status: "healthy", parentId: 3, metadata: { engine: "PostgreSQL 15", instanceClass: "db.r6g.xlarge" } },

  // Azure
  { id: 9, name: "azure-prod-vnet", type: "vpc", provider: "azure", region: "eastus", status: "healthy", parentId: null, metadata: { addressSpace: "172.16.0.0/16" } },
  { id: 10, name: "azure-web-subnet", type: "subnet", provider: "azure", region: "eastus", status: "healthy", parentId: 9, metadata: { cidr: "172.16.1.0/24" } },
  { id: 11, name: "azure-db-subnet", type: "subnet", provider: "azure", region: "eastus", status: "warning", parentId: 9, metadata: { cidr: "172.16.2.0/24" } },
  { id: 12, name: "azure-prod-lb", type: "load-balancer", provider: "azure", region: "eastus", status: "healthy", parentId: 10, metadata: { sku: "Standard", type: "Public" } },
  { id: 13, name: "azure-vm-web-01", type: "instance", provider: "azure", region: "eastus", status: "healthy", parentId: 10, metadata: { size: "Standard_D4s_v3", os: "Ubuntu 22.04" } },
  { id: 14, name: "azure-nsg-prod", type: "firewall", provider: "azure", region: "eastus", status: "critical", parentId: 9, metadata: { rules: 18, openPorts: [80, 443, 22] } },
  { id: 15, name: "azure-sql-prod", type: "database", provider: "azure", region: "eastus", status: "healthy", parentId: 11, metadata: { engine: "Azure SQL", tier: "Business Critical" } },

  // GCP
  { id: 16, name: "gcp-prod-vpc", type: "vpc", provider: "gcp", region: "us-central1", status: "healthy", parentId: null, metadata: { mode: "custom" } },
  { id: 17, name: "gcp-web-subnet", type: "subnet", provider: "gcp", region: "us-central1", status: "healthy", parentId: 16, metadata: { cidr: "192.168.1.0/24" } },
  { id: 18, name: "gcp-data-subnet", type: "subnet", provider: "gcp", region: "us-central1", status: "healthy", parentId: 16, metadata: { cidr: "192.168.2.0/24" } },
  { id: 19, name: "gcp-prod-lb", type: "load-balancer", provider: "gcp", region: "us-central1", status: "healthy", parentId: 17, metadata: { type: "HTTP(S)", backend: "instance-group" } },
  { id: 20, name: "gcp-web-instance-1", type: "instance", provider: "gcp", region: "us-central1", status: "healthy", parentId: 17, metadata: { machineType: "e2-standard-4", os: "Debian 12" } },
  { id: 21, name: "gcp-prod-fw", type: "firewall", provider: "gcp", region: "us-central1", status: "warning", parentId: 16, metadata: { rules: 12, direction: "INGRESS" } },
  { id: 22, name: "gcp-cloudsql-prod", type: "database", provider: "gcp", region: "us-central1", status: "healthy", parentId: 18, metadata: { engine: "PostgreSQL 14", tier: "db-n1-standard-4" } },
];
