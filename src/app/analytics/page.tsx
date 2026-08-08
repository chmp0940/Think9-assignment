"use client";
import {
  BarChart3,
  Brain,
  Gauge,
  Layers,
  TrendingUp,
  Zap,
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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  LineChart,
  Line,
} from "recharts";

const processingData = [
  { hour: "00:00", tier1: 18, tier2: 3 },
  { hour: "04:00", tier1: 8, tier2: 1 },
  { hour: "08:00", tier1: 32, tier2: 7 },
  { hour: "12:00", tier1: 45, tier2: 12 },
  { hour: "16:00", tier1: 38, tier2: 9 },
  { hour: "20:00", tier1: 28, tier2: 5 },
  { hour: "23:00", tier1: 22, tier2: 4 },
];

const accuracyData = [
  { day: "Mon", accuracy: 92.1 },
  { day: "Tue", accuracy: 93.5 },
  { day: "Wed", accuracy: 91.8 },
  { day: "Thu", accuracy: 94.2 },
  { day: "Fri", accuracy: 95.1 },
  { day: "Sat", accuracy: 94.8 },
  { day: "Sun", accuracy: 94.2 },
];

const radarData = [
  { subject: "Sentiment", A: 94, fullMark: 100 },
  { subject: "Category", A: 91, fullMark: 100 },
  { subject: "Urgency", A: 88, fullMark: 100 },
  { subject: "Root Cause", A: 82, fullMark: 100 },
  { subject: "Action Gen", A: 79, fullMark: 100 },
  { subject: "Keywords", A: 95, fullMark: 100 },
];

const latencyData = [
  { name: "Ingestion", time: 120, color: "#3b82f6" },
  { name: "Tier 1 AI", time: 850, color: "#8b5cf6" },
  { name: "Tier 2 AI", time: 2400, color: "#ec4899" },
  { name: "Storage", time: 45, color: "#10b981" },
  { name: "Alert Check", time: 180, color: "#f59e0b" },
  { name: "WebSocket", time: 15, color: "#06b6d4" },
];

const volumeByBrand = [
  { name: "CrunchBox", volume: 2103, color: "#f59e0b" },
  { name: "GlowCraft", volume: 1856, color: "#ec4899" },
  { name: "VitaBoost", volume: 1521, color: "#14b8a6" },
  { name: "PureRoot", volume: 1247, color: "#10b981" },
  { name: "NestWell", volume: 934, color: "#6366f1" },
];

const tooltipStyle = {
  background: "#1a1f35",
  border: "1px solid #2a3050",
  borderRadius: 10,
  color: "#f1f5f9",
  fontSize: 12,
};

export default function AnalyticsPage() {
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: 4 }}>
          Analytics & AI Performance
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          Pipeline metrics, AI accuracy, and system performance monitoring
        </p>
      </div>

      {/* System Metrics Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
          marginBottom: 24,
        }}
      >
        {[
          { label: "Total Processed", value: "7,661", sub: "All time", icon: Layers, color: "#3b82f6" },
          { label: "AI Accuracy", value: "94.2%", sub: "+1.3% this week", icon: Brain, color: "#8b5cf6" },
          { label: "Avg Latency", value: "2.3s", sub: "End-to-end", icon: Gauge, color: "#06b6d4" },
          { label: "Tier 2 Escalation", value: "18%", sub: "Of total volume", icon: Zap, color: "#f59e0b" },
        ].map((m, i) => (
          <div
            key={m.label}
            className={`glass-card kpi-glow animate-fadeIn stagger-${i + 1}`}
            style={{ padding: 20, opacity: 0 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)", fontWeight: 500 }}>
                {m.label}
              </span>
              <div
                style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: `${m.color}15`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <m.icon size={16} color={m.color} />
              </div>
            </div>
            <p style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: 2 }}>
              {m.value}
            </p>
            <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
              {m.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr",
          gap: 20,
          marginBottom: 24,
        }}
      >
        {/* Processing Volume */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2
            style={{
              fontSize: "1rem", fontWeight: 600, marginBottom: 20,
              display: "flex", alignItems: "center", gap: 8,
            }}
          >
            <BarChart3 size={18} color="var(--accent-blue)" />
            Processing Volume by Hour (Today)
          </h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={processingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2540" />
              <XAxis dataKey="hour" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={{ stroke: "#1e2540" }} />
              <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={{ stroke: "#1e2540" }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="tier1" stackId="a" fill="#3b82f6" name="Tier 1 (Fast)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="tier2" stackId="a" fill="#8b5cf6" name="Tier 2 (Deep)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 8 }}>
            {[
              { label: "Tier 1 (Gemini Flash)", color: "#3b82f6" },
              { label: "Tier 2 (Gemini Pro)", color: "#8b5cf6" },
            ].map((l) => (
              <div
                key={l.label}
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  fontSize: "0.72rem", color: "var(--text-secondary)",
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: 3, background: l.color }} />
                {l.label}
              </div>
            ))}
          </div>
        </div>

        {/* AI Capability Radar */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2
            style={{
              fontSize: "1rem", fontWeight: 600, marginBottom: 20,
              display: "flex", alignItems: "center", gap: 8,
            }}
          >
            <Brain size={18} color="var(--accent-purple)" />
            AI Capability Accuracy
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1e2540" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#94a3b8", fontSize: 11 }} />
              <PolarRadiusAxis angle={90} domain={[60, 100]} tick={{ fill: "#64748b", fontSize: 10 }} />
              <Radar name="Accuracy" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          marginBottom: 24,
        }}
      >
        {/* Accuracy Trend */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2
            style={{
              fontSize: "1rem", fontWeight: 600, marginBottom: 20,
              display: "flex", alignItems: "center", gap: 8,
            }}
          >
            <TrendingUp size={18} color="var(--accent-green)" />
            AI Accuracy Trend (7 Days)
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2540" />
              <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={{ stroke: "#1e2540" }} />
              <YAxis domain={[88, 96]} tick={{ fill: "#64748b", fontSize: 11 }} axisLine={{ stroke: "#1e2540" }} unit="%" />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} dot={{ fill: "#10b981", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pipeline Latency */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2
            style={{
              fontSize: "1rem", fontWeight: 600, marginBottom: 20,
              display: "flex", alignItems: "center", gap: 8,
            }}
          >
            <Gauge size={18} color="var(--accent-cyan)" />
            Pipeline Stage Latency (ms)
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={latencyData} layout="vertical">
              <XAxis type="number" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} unit="ms" />
              <YAxis type="category" dataKey="name" width={80} tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="time" radius={[0, 6, 6, 0]} barSize={14}>
                {latencyData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Volume by Brand */}
      <div className="glass-card" style={{ padding: 24 }}>
        <h2
          style={{
            fontSize: "1rem", fontWeight: 600, marginBottom: 20,
            display: "flex", alignItems: "center", gap: 8,
          }}
        >
          <Layers size={18} color="var(--accent-amber)" />
          Total Feedback Volume by Brand
        </h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={volumeByBrand}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2540" />
            <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={{ stroke: "#1e2540" }} />
            <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={{ stroke: "#1e2540" }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="volume" radius={[6, 6, 0, 0]} barSize={40}>
              {volumeByBrand.map((entry, idx) => (
                <Cell key={idx} fill={entry.color} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
