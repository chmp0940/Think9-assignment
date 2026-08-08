"use client";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Brain,
  Clock,
  MessageSquareText,
  TrendingDown,
  TrendingUp,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Shield,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import {
  brands,
  feedbackItems,
  alerts,
  sentimentTrends,
  brandMetrics,
  kpiData,
} from "@/lib/data";
import { formatCategory, getUrgencyColor, getSourceIcon } from "@/lib/utils";
import Link from "next/link";

const categoryData = [
  { name: "Product Quality", count: 28, color: "#3b82f6" },
  { name: "Packaging", count: 22, color: "#f59e0b" },
  { name: "Customer Service", count: 18, color: "#ef4444" },
  { name: "Effectiveness", count: 15, color: "#10b981" },
  { name: "Pricing", count: 12, color: "#8b5cf6" },
  { name: "Availability", count: 5, color: "#06b6d4" },
];

const sourceData = [
  { name: "Amazon", value: 35, color: "#f59e0b" },
  { name: "Flipkart", value: 28, color: "#3b82f6" },
  { name: "Social", value: 20, color: "#ec4899" },
  { name: "Support", value: 12, color: "#10b981" },
  { name: "Email", value: 5, color: "#8b5cf6" },
];

export default function DashboardPage() {
  const criticalAlerts = alerts.filter(
    (a) => !a.acknowledged && (a.urgency === "critical" || a.urgency === "high")
  );

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: 4 }}>
              Dashboard Overview
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
              Real-time customer intelligence across all Think9 brands
            </p>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              borderRadius: 10,
              background: "rgba(59, 130, 246, 0.08)",
              border: "1px solid rgba(59, 130, 246, 0.2)",
              fontSize: "0.8rem",
              color: "var(--accent-blue)",
            }}
          >
            <Activity size={14} />
            <span>Live — Updated 12s ago</span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
          marginBottom: 24,
        }}
      >
        {[
          {
            label: "Feedback Today",
            value: kpiData.feedbackToday.toString(),
            icon: MessageSquareText,
            color: "#3b82f6",
            change: "+12%",
            up: true,
          },
          {
            label: "AI Accuracy",
            value: `${kpiData.aiAccuracy}%`,
            icon: Brain,
            color: "#8b5cf6",
            change: "+1.3%",
            up: true,
          },
          {
            label: "Avg Response",
            value: kpiData.avgResponseTime,
            icon: Clock,
            color: "#06b6d4",
            change: "-0.4s",
            up: true,
          },
          {
            label: "Critical Alerts",
            value: kpiData.criticalAlertsToday.toString(),
            icon: AlertTriangle,
            color: "#ef4444",
            change: "+2",
            up: false,
          },
        ].map((kpi, i) => (
          <div
            key={kpi.label}
            className={`glass-card kpi-glow animate-fadeIn stagger-${i + 1}`}
            style={{ padding: 20, opacity: 0 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: "0.78rem",
                  color: "var(--text-secondary)",
                  fontWeight: 500,
                }}
              >
                {kpi.label}
              </span>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: `${kpi.color}15`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <kpi.icon size={18} color={kpi.color} />
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontSize: "1.8rem", fontWeight: 700 }}>{kpi.value}</span>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: kpi.up ? "#10b981" : "#ef4444",
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                {kpi.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {kpi.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20,
          marginBottom: 24,
        }}
      >
        {/* Sentiment Trends Chart */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2
            style={{
              fontSize: "1rem",
              fontWeight: 600,
              marginBottom: 20,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <TrendingUp size={18} color="var(--accent-blue)" />
            Sentiment Trends (Last 7 Days)
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={sentimentTrends}>
              <defs>
                <linearGradient id="colorPositive" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorNegative" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorNeutral" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6b7280" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6b7280" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2540" />
              <XAxis
                dataKey="date"
                tick={{ fill: "#64748b", fontSize: 12 }}
                axisLine={{ stroke: "#1e2540" }}
              />
              <YAxis
                tick={{ fill: "#64748b", fontSize: 12 }}
                axisLine={{ stroke: "#1e2540" }}
                unit="%"
              />
              <Tooltip
                contentStyle={{
                  background: "#1a1f35",
                  border: "1px solid #2a3050",
                  borderRadius: 10,
                  color: "#f1f5f9",
                  fontSize: 13,
                }}
              />
              <Area
                type="monotone"
                dataKey="positive"
                stroke="#10b981"
                fill="url(#colorPositive)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="negative"
                stroke="#ef4444"
                fill="url(#colorNegative)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="neutral"
                stroke="#6b7280"
                fill="url(#colorNeutral)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
          <div
            style={{
              display: "flex",
              gap: 20,
              justifyContent: "center",
              marginTop: 8,
            }}
          >
            {[
              { label: "Positive", color: "#10b981" },
              { label: "Negative", color: "#ef4444" },
              { label: "Neutral", color: "#6b7280" },
            ].map((l) => (
              <div
                key={l.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: "0.75rem",
                  color: "var(--text-secondary)",
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: l.color,
                  }}
                />
                {l.label}
              </div>
            ))}
          </div>
        </div>

        {/* Active Alerts */}
        <div className="glass-card" style={{ padding: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <h2
              style={{
                fontSize: "1rem",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <AlertTriangle size={18} color="#ef4444" />
              Active Alerts
            </h2>
            <Link
              href="/alerts"
              style={{
                fontSize: "0.75rem",
                color: "var(--accent-blue)",
                textDecoration: "none",
              }}
            >
              View all →
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {criticalAlerts.slice(0, 4).map((alert) => (
              <div
                key={alert.id}
                style={{
                  padding: "12px 14px",
                  borderRadius: 10,
                  background: "rgba(0,0,0,0.2)",
                  borderLeft: `3px solid ${getUrgencyColor(alert.urgency)}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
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
                    style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}
                  >
                    {alert.brandName}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 500,
                    lineHeight: 1.4,
                  }}
                >
                  {alert.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 20,
          marginBottom: 24,
        }}
      >
        {/* Category Distribution */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2
            style={{
              fontSize: "1rem",
              fontWeight: 600,
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <BarChart3 size={18} color="var(--accent-purple)" />
            Issue Categories
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={categoryData} layout="vertical">
              <XAxis
                type="number"
                tick={{ fill: "#64748b", fontSize: 11 }}
                axisLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={false}
                width={100}
              />
              <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={16}>
                {categoryData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Source Distribution */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2
            style={{
              fontSize: "1rem",
              fontWeight: 600,
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Zap size={18} color="var(--accent-cyan)" />
            Feedback Sources
          </h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={sourceData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                dataKey="value"
                stroke="none"
              >
                {sourceData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#1a1f35",
                  border: "1px solid #2a3050",
                  borderRadius: 8,
                  color: "#f1f5f9",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              justifyContent: "center",
            }}
          >
            {sourceData.map((s) => (
              <div
                key={s.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: "0.72rem",
                  color: "var(--text-secondary)",
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 2,
                    background: s.color,
                  }}
                />
                {s.name} ({s.value}%)
              </div>
            ))}
          </div>
        </div>

        {/* Brand Health */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2
            style={{
              fontSize: "1rem",
              fontWeight: 600,
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Shield size={18} color="var(--accent-green)" />
            Brand Health
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {brandMetrics.map((bm) => {
              const brand = brands.find((b) => b.id === bm.brandId)!;
              return (
                <div
                  key={bm.brandId}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 0",
                  }}
                >
                  <span style={{ fontSize: "1.2rem" }}>{brand.logo}</span>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 4,
                      }}
                    >
                      <span style={{ fontSize: "0.8rem", fontWeight: 500 }}>
                        {bm.brandName}
                      </span>
                      <span
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          color:
                            bm.sentiment >= 0.7
                              ? "#10b981"
                              : bm.sentiment >= 0.5
                              ? "#f59e0b"
                              : "#ef4444",
                        }}
                      >
                        {Math.round(bm.sentiment * 100)}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: 6,
                        borderRadius: 3,
                        background: "rgba(255,255,255,0.06)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${bm.sentiment * 100}%`,
                          borderRadius: 3,
                          background:
                            bm.sentiment >= 0.7
                              ? "linear-gradient(90deg, #10b981, #34d399)"
                              : bm.sentiment >= 0.5
                              ? "linear-gradient(90deg, #f59e0b, #fbbf24)"
                              : "linear-gradient(90deg, #ef4444, #f87171)",
                          transition: "width 1s ease",
                        }}
                      />
                    </div>
                  </div>
                  {bm.trendDirection === "up" ? (
                    <TrendingUp size={14} color="#10b981" />
                  ) : bm.trendDirection === "down" ? (
                    <TrendingDown size={14} color="#ef4444" />
                  ) : (
                    <Activity size={14} color="#64748b" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Feedback */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <h2
            style={{
              fontSize: "1rem",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <MessageSquareText size={18} color="var(--accent-blue)" />
            Recent Feedback (AI-Analyzed)
          </h2>
          <Link
            href="/feedback"
            style={{
              fontSize: "0.75rem",
              color: "var(--accent-blue)",
              textDecoration: "none",
            }}
          >
            View all →
          </Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {feedbackItems.slice(0, 5).map((fb) => (
            <div
              key={fb.id}
              style={{
                padding: "14px 16px",
                borderRadius: 12,
                background: "rgba(0,0,0,0.15)",
                border: "1px solid var(--border-color)",
                transition: "all 0.2s",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <span className="source-icon">{getSourceIcon(fb.source)}</span>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: "0.82rem", fontWeight: 600 }}>
                    {fb.brandName}
                  </span>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--text-muted)",
                      marginLeft: 8,
                    }}
                  >
                    {fb.product}
                  </span>
                </div>
                <span className={`badge badge-${fb.analysis.urgency}`}>
                  {fb.analysis.urgency}
                </span>
                <span
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--text-muted)",
                    padding: "3px 8px",
                    background: "rgba(139, 92, 246, 0.1)",
                    borderRadius: 6,
                    border: "1px solid rgba(139, 92, 246, 0.2)",
                  }}
                >
                  Tier {fb.analysis.aiTier}
                </span>
              </div>
              <p
                style={{
                  fontSize: "0.82rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                  marginBottom: 8,
                }}
              >
                {fb.content.slice(0, 150)}
                {fb.content.length > 150 ? "..." : ""}
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontSize: "0.72rem",
                }}
              >
                <span style={{ color: "var(--accent-cyan)" }}>
                  💡 {fb.analysis.suggestedAction.slice(0, 80)}...
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
