import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-cf-primary">CloudFort</h1>
        <p className="mt-3 text-lg text-gray-600">
          Multi-Cloud Infrastructure Security Platform
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-500">
          Monitor security posture, manage security rule datasets, aggregate
          alerts across AWS, Azure, and GCP, and visualize your infrastructure
          topology — all in one place.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/dashboard" className="card group transition-shadow hover:shadow-md">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-cf-accent">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 group-hover:text-cf-accent">
            Dashboard
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Security scores, metrics, and compliance overview
          </p>
        </Link>

        <Link href="/datasets" className="card group transition-shadow hover:shadow-md">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 group-hover:text-green-600">
            Datasets
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Manage security rule datasets and policies
          </p>
        </Link>

        <Link href="/alerts" className="card group transition-shadow hover:shadow-md">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-600">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 group-hover:text-red-600">
            Alerts
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Cross-cloud alert aggregation and management
          </p>
        </Link>

        <Link href="/topology" className="card group transition-shadow hover:shadow-md">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">
            Topology
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Infrastructure topology and node health
          </p>
        </Link>
      </div>

      <div className="mt-16 text-center">
        <h2 className="text-lg font-semibold text-gray-700">API Endpoints</h2>
        <div className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {[
            { method: "GET", path: "/api/health" },
            { method: "GET", path: "/api/metrics" },
            { method: "GET", path: "/api/datasets" },
            { method: "POST", path: "/api/datasets" },
            { method: "GET", path: "/api/alerts" },
            { method: "PATCH", path: "/api/alerts" },
            { method: "POST", path: "/api/reports" },
          ].map((endpoint) => (
            <div
              key={`${endpoint.method}-${endpoint.path}`}
              className="flex items-center gap-2 rounded-md bg-gray-100 px-3 py-2"
            >
              <span
                className={`badge ${
                  endpoint.method === "GET"
                    ? "bg-green-100 text-green-700"
                    : endpoint.method === "POST"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {endpoint.method}
              </span>
              <code className="text-gray-700">{endpoint.path}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
