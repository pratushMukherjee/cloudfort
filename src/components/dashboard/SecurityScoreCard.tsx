"use client";

import { getScoreColor, getScoreBgColor, getScoreLabel } from "@/lib/utils";

interface Props {
  score: number;
  label: string;
  trend?: "up" | "down" | "stable";
}

export default function SecurityScoreCard({ score, label, trend }: Props) {
  const colorClass = getScoreColor(score);
  const bgClass = getScoreBgColor(score);
  const scoreLabel = getScoreLabel(score);

  return (
    <div className="card flex flex-col items-center">
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <div className="relative mt-3">
        <svg className="h-28 w-28" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={`${(score / 100) * 251.2} 251.2`}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            className={colorClass}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold ${colorClass}`}>{score}</span>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1.5">
        <span className={`badge ${bgClass} text-white`}>{scoreLabel}</span>
        {trend && (
          <span className="text-xs text-gray-400">
            {trend === "up" && (
              <svg className="inline h-3 w-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            )}
            {trend === "down" && (
              <svg className="inline h-3 w-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
            {trend === "stable" && (
              <svg className="inline h-3 w-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a1 1 0 01-1 1H3a1 1 0 110-2h14a1 1 0 011 1z" clipRule="evenodd" />
              </svg>
            )}
          </span>
        )}
      </div>
    </div>
  );
}
