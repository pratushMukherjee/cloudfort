import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Clear existing data
  await prisma.report.deleteMany();
  await prisma.alert.deleteMany();
  await prisma.dataset.deleteMany();
  await prisma.securityMetric.deleteMany();
  await prisma.infraNode.deleteMany();

  // Seed Security Metrics (50+)
  const metrics = [
    // AWS Compliance
    { name: "CIS Benchmark Score", value: 85, category: "compliance", provider: "aws" },
    { name: "SOC2 Compliance", value: 92, category: "compliance", provider: "aws" },
    { name: "NIST 800-53", value: 78, category: "compliance", provider: "aws" },
    { name: "FedRAMP Score", value: 88, category: "compliance", provider: "aws" },
    // Azure Compliance
    { name: "PCI-DSS Score", value: 78, category: "compliance", provider: "azure" },
    { name: "HIPAA Compliance", value: 88, category: "compliance", provider: "azure" },
    { name: "Azure Security Benchmark", value: 82, category: "compliance", provider: "azure" },
    { name: "GDPR Compliance", value: 91, category: "compliance", provider: "azure" },
    // GCP Compliance
    { name: "ISO 27001 Score", value: 81, category: "compliance", provider: "gcp" },
    { name: "NIST Framework", value: 74, category: "compliance", provider: "gcp" },
    { name: "GCP CIS Benchmark", value: 79, category: "compliance", provider: "gcp" },

    // AWS Vulnerability
    { name: "Patch Compliance", value: 72, category: "vulnerability", provider: "aws" },
    { name: "CVE Exposure Score", value: 65, category: "vulnerability", provider: "aws" },
    { name: "AMI Vulnerability Score", value: 82, category: "vulnerability", provider: "aws" },
    { name: "Lambda Dependency Audit", value: 71, category: "vulnerability", provider: "aws" },
    // Azure Vulnerability
    { name: "Container Vuln Score", value: 80, category: "vulnerability", provider: "azure" },
    { name: "VM Patch Status", value: 68, category: "vulnerability", provider: "azure" },
    { name: "App Service Security", value: 75, category: "vulnerability", provider: "azure" },
    // GCP Vulnerability
    { name: "Dependency Audit", value: 58, category: "vulnerability", provider: "gcp" },
    { name: "Container Analysis", value: 73, category: "vulnerability", provider: "gcp" },
    { name: "Cloud Functions Security", value: 69, category: "vulnerability", provider: "gcp" },

    // AWS Access
    { name: "MFA Coverage", value: 95, category: "access", provider: "aws" },
    { name: "IAM Policy Score", value: 82, category: "access", provider: "aws" },
    { name: "Root Account Security", value: 100, category: "access", provider: "aws" },
    { name: "Access Key Rotation", value: 64, category: "access", provider: "aws" },
    // Azure Access
    { name: "Least Privilege Score", value: 68, category: "access", provider: "azure" },
    { name: "Conditional Access", value: 85, category: "access", provider: "azure" },
    { name: "PIM Activation", value: 78, category: "access", provider: "azure" },
    // GCP Access
    { name: "Service Account Audit", value: 75, category: "access", provider: "gcp" },
    { name: "IAM Role Binding Score", value: 72, category: "access", provider: "gcp" },
    { name: "Workload Identity", value: 80, category: "access", provider: "gcp" },

    // AWS Network
    { name: "Firewall Coverage", value: 90, category: "network", provider: "aws" },
    { name: "DDoS Protection", value: 94, category: "network", provider: "aws" },
    { name: "VPC Flow Logs", value: 88, category: "network", provider: "aws" },
    { name: "Security Group Score", value: 76, category: "network", provider: "aws" },
    { name: "PrivateLink Usage", value: 65, category: "network", provider: "aws" },
    // Azure Network
    { name: "Encryption in Transit", value: 88, category: "network", provider: "azure" },
    { name: "NSG Coverage", value: 82, category: "network", provider: "azure" },
    { name: "Azure Firewall Score", value: 79, category: "network", provider: "azure" },
    { name: "Private Endpoint Usage", value: 71, category: "network", provider: "azure" },
    // GCP Network
    { name: "Network Segmentation", value: 76, category: "network", provider: "gcp" },
    { name: "Cloud Armor Score", value: 84, category: "network", provider: "gcp" },
    { name: "VPC SC Coverage", value: 70, category: "network", provider: "gcp" },
    { name: "IAP Configuration", value: 78, category: "network", provider: "gcp" },

    // On-premise
    { name: "On-Prem Firewall", value: 86, category: "network", provider: "on-premise" },
    { name: "VPN Security Score", value: 90, category: "network", provider: "on-premise" },
    { name: "Physical Access Control", value: 95, category: "access", provider: "on-premise" },
    { name: "On-Prem Compliance", value: 83, category: "compliance", provider: "on-premise" },
    { name: "Legacy System Patching", value: 52, category: "vulnerability", provider: "on-premise" },
    { name: "Network Monitoring", value: 88, category: "network", provider: "on-premise" },
    { name: "Endpoint Protection", value: 79, category: "vulnerability", provider: "on-premise" },
  ];

  for (const metric of metrics) {
    await prisma.securityMetric.create({ data: metric });
  }
  console.log(`  Created ${metrics.length} security metrics`);

  // Seed Datasets (5+)
  const datasets = [
    {
      name: "AWS WAF Core Rules",
      description: "Core WAF rules for AWS CloudFront and ALB deployments covering OWASP Top 10",
      category: "firewall",
      version: 3,
      rules: JSON.stringify([
        { id: "waf-001", name: "SQL Injection Prevention", description: "Block common SQL injection patterns", condition: "request.query MATCHES sql_injection_patterns", action: "deny", priority: 1, enabled: true },
        { id: "waf-002", name: "XSS Prevention", description: "Block cross-site scripting attempts", condition: "request.body MATCHES xss_patterns", action: "deny", priority: 2, enabled: true },
        { id: "waf-003", name: "Rate Limiting", description: "Limit requests per IP to 1000/min", condition: "request.rate > 1000", action: "deny", priority: 3, enabled: true },
        { id: "waf-004", name: "Geo Blocking", description: "Block requests from sanctioned countries", condition: "request.geo IN blocked_countries", action: "deny", priority: 4, enabled: true },
      ]),
      tags: JSON.stringify(["aws", "waf", "owasp", "production"]),
      status: "active",
    },
    {
      name: "Multi-Cloud IAM Policies",
      description: "Standardized IAM policies enforcing least privilege across AWS, Azure, and GCP",
      category: "iam",
      version: 5,
      rules: JSON.stringify([
        { id: "iam-001", name: "No Wildcard Permissions", description: "Deny IAM policies with * resource access", condition: "policy.resource == '*' AND policy.action == '*'", action: "deny", priority: 1, enabled: true },
        { id: "iam-002", name: "Require MFA for Console", description: "Enforce MFA for all console access", condition: "auth.method == 'console' AND auth.mfa == false", action: "deny", priority: 1, enabled: true },
        { id: "iam-003", name: "Service Account Rotation", description: "Alert on service accounts older than 90 days", condition: "serviceAccount.age > 90", action: "alert", priority: 2, enabled: true },
        { id: "iam-004", name: "Cross-Account Access Audit", description: "Log all cross-account role assumptions", condition: "auth.type == 'cross-account'", action: "log", priority: 3, enabled: true },
        { id: "iam-005", name: "Admin Role Timeout", description: "Admin sessions expire after 1 hour", condition: "role.admin == true AND session.duration > 3600", action: "deny", priority: 1, enabled: true },
      ]),
      tags: JSON.stringify(["iam", "multi-cloud", "least-privilege", "mfa"]),
      status: "active",
    },
    {
      name: "Network Segmentation Rules",
      description: "Network security rules for VPC/VNet segmentation across environments",
      category: "network",
      version: 2,
      rules: JSON.stringify([
        { id: "net-001", name: "Block Cross-Env Traffic", description: "Block traffic from prod to dev subnets", condition: "src.env == 'prod' AND dst.env == 'dev'", action: "deny", priority: 1, enabled: true },
        { id: "net-002", name: "Restrict DB Ports", description: "Only allow DB traffic from app subnets", condition: "dst.port IN [3306, 5432, 27017] AND src.subnet != 'app'", action: "deny", priority: 1, enabled: true },
        { id: "net-003", name: "Enforce TLS", description: "Alert on unencrypted traffic on public subnets", condition: "network.encryption == false AND subnet.type == 'public'", action: "alert", priority: 2, enabled: true },
      ]),
      tags: JSON.stringify(["network", "segmentation", "vpc", "zero-trust"]),
      status: "active",
    },
    {
      name: "CIS Compliance Checks",
      description: "Automated compliance checks based on CIS Benchmarks for cloud infrastructure",
      category: "compliance",
      version: 4,
      rules: JSON.stringify([
        { id: "cis-001", name: "Root Account MFA", description: "Ensure root account has MFA enabled", condition: "account.type == 'root' AND account.mfa == false", action: "alert", priority: 1, enabled: true },
        { id: "cis-002", name: "Encryption at Rest", description: "Ensure all storage volumes are encrypted", condition: "storage.encrypted == false", action: "alert", priority: 1, enabled: true },
        { id: "cis-003", name: "Public Access Block", description: "Ensure S3 buckets block public access", condition: "s3.publicAccess == true", action: "deny", priority: 1, enabled: true },
        { id: "cis-004", name: "CloudTrail Enabled", description: "Ensure CloudTrail is enabled in all regions", condition: "cloudtrail.enabled == false", action: "alert", priority: 2, enabled: true },
        { id: "cis-005", name: "VPC Flow Logs", description: "Ensure VPC flow logs are enabled", condition: "vpc.flowLogs == false", action: "alert", priority: 2, enabled: true },
      ]),
      tags: JSON.stringify(["cis", "compliance", "benchmark", "audit"]),
      status: "active",
    },
    {
      name: "Container Security Policies",
      description: "Security policies for Kubernetes and container workloads",
      category: "firewall",
      version: 1,
      rules: JSON.stringify([
        { id: "k8s-001", name: "No Privileged Containers", description: "Block containers running in privileged mode", condition: "container.privileged == true", action: "deny", priority: 1, enabled: true },
        { id: "k8s-002", name: "Image Registry Whitelist", description: "Only allow images from trusted registries", condition: "image.registry NOT IN approved_registries", action: "deny", priority: 1, enabled: true },
        { id: "k8s-003", name: "Resource Limits Required", description: "Require CPU and memory limits on all pods", condition: "pod.resources.limits == null", action: "deny", priority: 2, enabled: true },
      ]),
      tags: JSON.stringify(["kubernetes", "containers", "docker", "security"]),
      status: "draft",
    },
    {
      name: "Data Loss Prevention Rules",
      description: "DLP rules to prevent exfiltration of sensitive data across cloud storage",
      category: "compliance",
      version: 2,
      rules: JSON.stringify([
        { id: "dlp-001", name: "PII Detection", description: "Detect and alert on PII in storage buckets", condition: "content MATCHES pii_patterns", action: "alert", priority: 1, enabled: true },
        { id: "dlp-002", name: "Block External Sharing", description: "Block sharing files externally without approval", condition: "sharing.external == true AND sharing.approved == false", action: "deny", priority: 1, enabled: true },
        { id: "dlp-003", name: "Classify Sensitive Data", description: "Auto-classify data containing financial records", condition: "content.type == 'financial'", action: "log", priority: 2, enabled: true },
      ]),
      tags: JSON.stringify(["dlp", "compliance", "data-protection", "pii"]),
      status: "active",
    },
  ];

  for (const dataset of datasets) {
    await prisma.dataset.create({ data: dataset });
  }
  console.log(`  Created ${datasets.length} datasets`);

  // Seed Alerts (30+)
  const alerts = [
    { title: "Unauthorized API call from unknown IP", description: "GuardDuty detected an API call from IP 198.51.100.42 that is not in the known IP list for the production account.", severity: "critical", source: "aws-guardduty", status: "open", resourceId: "arn:aws:iam::123456789:role/admin", provider: "aws", metadata: JSON.stringify({ sourceIp: "198.51.100.42", apiCall: "AssumeRole", accountId: "123456789" }) },
    { title: "S3 bucket policy changed to public", description: "An S3 bucket policy was modified to allow public read access. This may expose sensitive data.", severity: "critical", source: "aws-guardduty", status: "investigating", resourceId: "arn:aws:s3:::prod-data-bucket", provider: "aws", metadata: JSON.stringify({ bucket: "prod-data-bucket", previousPolicy: "private", newPolicy: "public-read" }) },
    { title: "Brute force SSH attempt detected", description: "Azure Sentinel detected multiple failed SSH login attempts on vm-prod-web-01.", severity: "high", source: "azure-sentinel", status: "open", resourceId: "/subscriptions/abc/resourceGroups/prod/vm/web-01", provider: "azure", metadata: JSON.stringify({ attempts: 450, targetPort: 22 }) },
    { title: "Anomalous outbound data transfer", description: "Unusual outbound data transfer of 50GB detected from production database server.", severity: "high", source: "aws-guardduty", status: "investigating", resourceId: "i-0abc123def456", provider: "aws", metadata: JSON.stringify({ bytesTransferred: 53687091200, duration: "2h" }) },
    { title: "GCP service account key not rotated", description: "Service account key for compute-engine-sa has not been rotated in 120 days.", severity: "medium", source: "gcp-scc", status: "open", resourceId: "projects/myproject/serviceAccounts/compute-sa", provider: "gcp", metadata: JSON.stringify({ keyAge: 120 }) },
    { title: "Unencrypted RDS instance detected", description: "RDS instance db-legacy-orders is running without storage encryption enabled.", severity: "medium", source: "custom", status: "open", resourceId: "arn:aws:rds:us-east-1:123456789:db/legacy-orders", provider: "aws", metadata: JSON.stringify({ engine: "mysql", version: "5.7" }) },
    { title: "Azure NSG allows all inbound traffic", description: "Network security group nsg-staging allows inbound traffic from 0.0.0.0/0 on all ports.", severity: "high", source: "azure-sentinel", status: "open", resourceId: "/subscriptions/abc/resourceGroups/staging/nsg/all-open", provider: "azure", metadata: JSON.stringify({ rule: "AllowAll" }) },
    { title: "SSL certificate expiring in 7 days", description: "SSL certificate for api.example.com expires on 2026-04-04.", severity: "medium", source: "custom", status: "investigating", resourceId: "cert-abc123", provider: "aws", metadata: JSON.stringify({ domain: "api.example.com" }) },
    { title: "CloudTrail logging disabled in eu-west-1", description: "CloudTrail logging was disabled in the eu-west-1 region.", severity: "critical", source: "aws-guardduty", status: "resolved", resourceId: "arn:aws:cloudtrail:eu-west-1:123456789:trail/main", provider: "aws", metadata: JSON.stringify({ region: "eu-west-1" }), resolvedAt: new Date("2026-03-27T06:00:00Z") },
    { title: "GCP firewall rule allows SSH from internet", description: "Firewall rule allow-ssh-all permits SSH access from 0.0.0.0/0.", severity: "high", source: "gcp-scc", status: "open", resourceId: "projects/myproject/firewalls/allow-ssh-all", provider: "gcp", metadata: JSON.stringify({ ports: ["22"] }) },
    { title: "Unused IAM role with admin permissions", description: "IAM role legacy-deploy-role has admin permissions but hasn't been used in 180 days.", severity: "medium", source: "custom", status: "open", resourceId: "arn:aws:iam::123456789:role/legacy-deploy", provider: "aws", metadata: JSON.stringify({ lastUsed: "2025-09-28" }) },
    { title: "Container image vulnerability scan failed", description: "Container image prod/api:v2.3.1 has 3 critical CVEs.", severity: "high", source: "custom", status: "investigating", resourceId: "prod/api:v2.3.1", provider: "aws", metadata: JSON.stringify({ criticalCves: 3, highCves: 8 }) },
    { title: "Successful login from unusual location", description: "Admin user logged in from a new location: São Paulo, Brazil.", severity: "low", source: "azure-sentinel", status: "resolved", resourceId: "user-admin@company.com", provider: "azure", metadata: JSON.stringify({ location: "São Paulo" }), resolvedAt: new Date("2026-03-26T08:00:00Z") },
    { title: "CloudSQL backup not configured", description: "CloudSQL instance prod-analytics does not have automated backups configured.", severity: "low", source: "gcp-scc", status: "open", resourceId: "projects/myproject/instances/prod-analytics", provider: "gcp", metadata: JSON.stringify({ instanceType: "db-n1-standard-4" }) },
    { title: "Security group change audit", description: "15 security group modifications detected across production VPCs in the last 24 hours.", severity: "info", source: "custom", status: "dismissed", resourceId: null, provider: "aws", metadata: JSON.stringify({ changes: 15 }) },
    { title: "EC2 instance running outdated AMI", description: "Instance i-0xyz running AMI older than 90 days with known vulnerabilities.", severity: "medium", source: "aws-guardduty", status: "open", resourceId: "i-0xyz789", provider: "aws", metadata: JSON.stringify({ amiAge: 127 }) },
    { title: "Azure Key Vault access from new IP", description: "Key Vault prod-secrets accessed from previously unseen IP address.", severity: "high", source: "azure-sentinel", status: "open", resourceId: "/subscriptions/abc/keyvaults/prod-secrets", provider: "azure", metadata: JSON.stringify({ newIp: "203.0.113.55" }) },
    { title: "GCP IAM binding to allUsers", description: "A resource was shared with allUsers, making it publicly accessible.", severity: "critical", source: "gcp-scc", status: "open", resourceId: "projects/myproject/buckets/shared-data", provider: "gcp", metadata: JSON.stringify({ binding: "allUsers" }) },
    { title: "Failed root login attempts on EC2", description: "Multiple failed root login attempts detected on EC2 instance.", severity: "high", source: "aws-guardduty", status: "investigating", resourceId: "i-0abc999", provider: "aws", metadata: JSON.stringify({ attempts: 200 }) },
    { title: "Azure AD suspicious sign-in activity", description: "Multiple sign-in attempts from different countries within 1 hour.", severity: "high", source: "azure-sentinel", status: "open", resourceId: "user-jdoe@company.com", provider: "azure", metadata: JSON.stringify({ countries: ["US", "RU", "CN"] }) },
    { title: "GCP Cloud Function with public trigger", description: "Cloud Function payment-processor has an unauthenticated HTTP trigger.", severity: "medium", source: "gcp-scc", status: "open", resourceId: "projects/myproject/functions/payment-processor", provider: "gcp", metadata: JSON.stringify({ trigger: "http", auth: "none" }) },
    { title: "Untagged production resources", description: "47 resources in production account are missing required tags.", severity: "low", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: JSON.stringify({ untaggedCount: 47 }) },
    { title: "Azure Storage account allows HTTP", description: "Storage account prod-files allows non-HTTPS traffic.", severity: "medium", source: "azure-sentinel", status: "resolved", resourceId: "/subscriptions/abc/storageAccounts/prod-files", provider: "azure", metadata: JSON.stringify({ httpsOnly: false }), resolvedAt: new Date("2026-03-28T10:00:00Z") },
    { title: "KMS key scheduled for deletion", description: "KMS key used for production encryption is scheduled for deletion in 7 days.", severity: "critical", source: "aws-guardduty", status: "investigating", resourceId: "arn:aws:kms:us-east-1:123456789:key/abc-123", provider: "aws", metadata: JSON.stringify({ deletionDate: "2026-04-04" }) },
    { title: "GCP Log sink disabled", description: "Audit log sink for BigQuery has been disabled.", severity: "high", source: "gcp-scc", status: "open", resourceId: "projects/myproject/sinks/audit-bq", provider: "gcp", metadata: JSON.stringify({ sinkType: "bigquery" }) },
    { title: "AWS Config rule non-compliant", description: "12 AWS Config rules are in non-compliant state.", severity: "medium", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: JSON.stringify({ nonCompliantRules: 12 }) },
    { title: "Weekly vulnerability scan summary", description: "Weekly scan completed: 3 critical, 12 high, 45 medium vulnerabilities found.", severity: "info", source: "custom", status: "open", resourceId: null, provider: "aws", metadata: JSON.stringify({ critical: 3, high: 12, medium: 45 }) },
    { title: "Azure Defender alert: Crypto mining", description: "Potential crypto mining activity detected on vm-batch-01.", severity: "critical", source: "azure-sentinel", status: "investigating", resourceId: "/subscriptions/abc/vm/batch-01", provider: "azure", metadata: JSON.stringify({ indicator: "crypto-mining-process" }) },
    { title: "GCP VPC network peering misconfigured", description: "VPC peering between prod and staging allows full access.", severity: "high", source: "gcp-scc", status: "open", resourceId: "projects/myproject/networks/prod", provider: "gcp", metadata: JSON.stringify({ peerNetwork: "staging" }) },
    { title: "API Gateway throttling disabled", description: "API Gateway production stage has no throttling configured.", severity: "medium", source: "custom", status: "open", resourceId: "arn:aws:apigateway:us-east-1::/restapis/abc123", provider: "aws", metadata: JSON.stringify({ stage: "production" }) },
    { title: "Azure App Service TLS 1.0 enabled", description: "App Service api-legacy supports TLS 1.0 which is deprecated.", severity: "medium", source: "azure-sentinel", status: "open", resourceId: "/subscriptions/abc/sites/api-legacy", provider: "azure", metadata: JSON.stringify({ minTlsVersion: "1.0" }) },
  ];

  for (const alert of alerts) {
    await prisma.alert.create({ data: alert as any });
  }
  console.log(`  Created ${alerts.length} alerts`);

  // Seed Infrastructure Nodes (22)
  const infraNodes = [
    // AWS
    { name: "aws-prod-vpc", type: "vpc", provider: "aws", region: "us-east-1", status: "healthy", parentId: null, metadata: JSON.stringify({ cidr: "10.0.0.0/16" }) },
    { name: "aws-pub-subnet-1a", type: "subnet", provider: "aws", region: "us-east-1", status: "healthy", parentId: 1, metadata: JSON.stringify({ cidr: "10.0.1.0/24", az: "us-east-1a" }) },
    { name: "aws-priv-subnet-1a", type: "subnet", provider: "aws", region: "us-east-1", status: "healthy", parentId: 1, metadata: JSON.stringify({ cidr: "10.0.2.0/24", az: "us-east-1a" }) },
    { name: "aws-prod-alb", type: "load-balancer", provider: "aws", region: "us-east-1", status: "healthy", parentId: 2, metadata: JSON.stringify({ type: "application" }) },
    { name: "aws-web-01", type: "instance", provider: "aws", region: "us-east-1", status: "healthy", parentId: 2, metadata: JSON.stringify({ instanceType: "t3.large" }) },
    { name: "aws-web-02", type: "instance", provider: "aws", region: "us-east-1", status: "warning", parentId: 2, metadata: JSON.stringify({ instanceType: "t3.large" }) },
    { name: "aws-prod-waf", type: "firewall", provider: "aws", region: "us-east-1", status: "healthy", parentId: 1, metadata: JSON.stringify({ type: "WAFv2", rules: 24 }) },
    { name: "aws-prod-rds", type: "database", provider: "aws", region: "us-east-1", status: "healthy", parentId: 3, metadata: JSON.stringify({ engine: "PostgreSQL 15" }) },

    // Azure
    { name: "azure-prod-vnet", type: "vpc", provider: "azure", region: "eastus", status: "healthy", parentId: null, metadata: JSON.stringify({ addressSpace: "172.16.0.0/16" }) },
    { name: "azure-web-subnet", type: "subnet", provider: "azure", region: "eastus", status: "healthy", parentId: 9, metadata: JSON.stringify({ cidr: "172.16.1.0/24" }) },
    { name: "azure-db-subnet", type: "subnet", provider: "azure", region: "eastus", status: "warning", parentId: 9, metadata: JSON.stringify({ cidr: "172.16.2.0/24" }) },
    { name: "azure-prod-lb", type: "load-balancer", provider: "azure", region: "eastus", status: "healthy", parentId: 10, metadata: JSON.stringify({ sku: "Standard" }) },
    { name: "azure-vm-web-01", type: "instance", provider: "azure", region: "eastus", status: "healthy", parentId: 10, metadata: JSON.stringify({ size: "Standard_D4s_v3" }) },
    { name: "azure-nsg-prod", type: "firewall", provider: "azure", region: "eastus", status: "critical", parentId: 9, metadata: JSON.stringify({ rules: 18 }) },
    { name: "azure-sql-prod", type: "database", provider: "azure", region: "eastus", status: "healthy", parentId: 11, metadata: JSON.stringify({ engine: "Azure SQL" }) },

    // GCP
    { name: "gcp-prod-vpc", type: "vpc", provider: "gcp", region: "us-central1", status: "healthy", parentId: null, metadata: JSON.stringify({ mode: "custom" }) },
    { name: "gcp-web-subnet", type: "subnet", provider: "gcp", region: "us-central1", status: "healthy", parentId: 16, metadata: JSON.stringify({ cidr: "192.168.1.0/24" }) },
    { name: "gcp-data-subnet", type: "subnet", provider: "gcp", region: "us-central1", status: "healthy", parentId: 16, metadata: JSON.stringify({ cidr: "192.168.2.0/24" }) },
    { name: "gcp-prod-lb", type: "load-balancer", provider: "gcp", region: "us-central1", status: "healthy", parentId: 17, metadata: JSON.stringify({ type: "HTTP(S)" }) },
    { name: "gcp-web-instance-1", type: "instance", provider: "gcp", region: "us-central1", status: "healthy", parentId: 17, metadata: JSON.stringify({ machineType: "e2-standard-4" }) },
    { name: "gcp-prod-fw", type: "firewall", provider: "gcp", region: "us-central1", status: "warning", parentId: 16, metadata: JSON.stringify({ rules: 12 }) },
    { name: "gcp-cloudsql-prod", type: "database", provider: "gcp", region: "us-central1", status: "healthy", parentId: 18, metadata: JSON.stringify({ engine: "PostgreSQL 14" }) },
  ];

  for (const node of infraNodes) {
    await prisma.infraNode.create({ data: node as any });
  }
  console.log(`  Created ${infraNodes.length} infrastructure nodes`);

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
