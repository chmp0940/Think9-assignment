import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCategory(category: string): string {
  return category.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

export function getSentimentColor(score: number): string {
  if (score >= 0.6) return "#10b981";
  if (score >= 0.2) return "#f59e0b";
  if (score >= -0.2) return "#6b7280";
  return "#ef4444";
}

export function getSentimentLabel(score: number): string {
  if (score >= 0.6) return "Positive";
  if (score >= 0.2) return "Mixed Positive";
  if (score >= -0.2) return "Neutral";
  if (score >= -0.6) return "Mixed Negative";
  return "Negative";
}

export function getUrgencyColor(urgency: string): string {
  switch (urgency) {
    case "critical": return "#ef4444";
    case "high": return "#f97316";
    case "medium": return "#f59e0b";
    case "low": return "#10b981";
    default: return "#6b7280";
  }
}

export function getSourceIcon(source: string): string {
  switch (source) {
    case "amazon": return "📦";
    case "flipkart": return "🛒";
    case "social": return "📱";
    case "support": return "🎧";
    case "email": return "📧";
    default: return "💬";
  }
}

export function timeAgo(timestamp: string): string {
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}
