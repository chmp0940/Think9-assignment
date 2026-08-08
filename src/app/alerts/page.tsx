"use client";
import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  ChevronRight,
  Filter,
  TrendingUp,
  Bug,
  Sparkles,
  Flame,
} from "lucide-react";
import { alerts } from "@/lib/data";
import { getUrgencyColor, formatCategory } from "@/lib/utils";

const typeIcons: Record<string, React.ReactNode> = {
  spike: <Flame size={16} />,
  recurring_defect: <Bug size={16} />,
  growth_hook: <Sparkles size={16} />,
  trending_issue: <TrendingUp size={16} />,
};

const typeLabels: Record<string, string> = {
  spike: "Sentiment Spike",
  recurring_defect: "Recurring Defect",
  growth_hook: "Growth Hook",
  trending_issue: "Trending Issue",
};

export default function AlertsPage() {
  const [filter, setFilter] = useState<string>("all");
  const [acknowledgedIds, setAcknowledgedIds] = useState<Set<string>>(
    new Set(alerts.filter((a) => a.acknowledged).map((a) => a.id))
  );

  const filtered = alerts.filter((a) => {
    if (filter === "active") return !acknowledgedIds.has(a.id);
    if (filter === "acknowledged") return acknowledgedIds.has(a.id);
    return true;
  });

  const handleAcknowledge = (id: string) => {
    setAcknowledgedIds((prev) => new Set([...prev, id]));
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: 4 }}>
          Alert Center
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          Automated alerts from AI analysis pipeline • {alerts.filter((a) => !acknowledgedIds.has(a.id)).length} active
        </p>
      </div>

      {/* Filter Tabs */}
      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 24,
          padding: 4,
          background: "var(--bg-secondary)",
          borderRadius: 12,
          width: "fit-content",
          border: "1px solid var(--border-color)",
        }}
      >
        {["all", "active", "acknowledged"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "8px 20px",
              borderRadius: 8,
              border: "none",
              background: filter === f ? "rgba(59,130,246,0.15)" : "transparent",
              color: filter === f ? "var(--accent-blue)" : "var(--text-secondary)",
              fontSize: "0.82rem",
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 0.2s",
              textTransform: "capitalize",
            }}
          >
            {f === "all" ? `All (${alerts.length})` : f === "active" ? `Active (${alerts.filter((a) => !acknowledgedIds.has(a.id)).length})` : `Acknowledged (${acknowledgedIds.size})`}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map((alert, i) => {
          const isAck = acknowledgedIds.has(alert.id);
          return (
            <div
              key={alert.id}
              className={`glass-card animate-fadeIn stagger-${Math.min(i + 1, 5)}`}
              style={{
                padding: "20px 24px",
                borderLeft: `4px solid ${getUrgencyColor(alert.urgency)}`,
                opacity: isAck ? 0.6 : 1,
                transition: "opacity 0.3s",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: `${getUrgencyColor(alert.urgency)}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: getUrgencyColor(alert.urgency),
                    flexShrink: 0,
                  }}
                >
                  {typeIcons[alert.type]}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 6,
                    }}
                  >
                    <span
                      className={`badge badge-${alert.urgency}`}
                      style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}
                    >
                      {alert.urgency}
                    </span>
                    <span
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--text-muted)",
                        padding: "2px 8px",
                        background: "rgba(255,255,255,0.04)",
                        borderRadius: 4,
                      }}
                    >
                      {typeLabels[alert.type]}
                    </span>
                    <span
                      style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}
                    >
                      • {alert.brandName}
                    </span>
                    {isAck && (
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: "0.72rem",
                          color: "#10b981",
                        }}
                      >
                        <CheckCircle2 size={12} /> Acknowledged
                      </span>
                    )}
                  </div>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      marginBottom: 6,
                    }}
                  >
                    {alert.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.84rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                      marginBottom: 10,
                    }}
                  >
                    {alert.description}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    <span>{alert.feedbackCount} related feedback items</span>
                    <span>•</span>
                    <span>{formatCategory(alert.category)}</span>
                    <span>•</span>
                    <span>
                      {new Date(alert.timestamp).toLocaleString("en-IN", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
                {!isAck && (
                  <button
                    onClick={() => handleAcknowledge(alert.id)}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 8,
                      border: "1px solid var(--border-color)",
                      background: "rgba(59,130,246,0.08)",
                      color: "var(--accent-blue)",
                      fontSize: "0.78rem",
                      fontWeight: 500,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      transition: "all 0.2s",
                      flexShrink: 0,
                    }}
                  >
                    <CheckCircle2 size={14} />
                    Acknowledge
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
