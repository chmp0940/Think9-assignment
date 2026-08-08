"use client";
import { Store, TrendingUp, TrendingDown, Activity, AlertTriangle, MessageSquareText, BarChart3 } from "lucide-react";
import { brands, feedbackItems, alerts, brandMetrics } from "@/lib/data";
import { getSentimentColor } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from "recharts";

export default function BrandsPage() {
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: 4 }}>Brand Overview</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          Monitor health and sentiment across all Think9 brands
        </p>
      </div>

      {/* Brand Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: 20 }}>
        {brands.map((brand, i) => {
          const metrics = brandMetrics.find((m) => m.brandId === brand.id)!;
          const brandFeedback = feedbackItems.filter((f) => f.brandId === brand.id);
          const brandAlerts = alerts.filter((a) => a.brandId === brand.id && !a.acknowledged);
          const sentColor = getSentimentColor(brand.avgSentiment);

          // Category breakdown for this brand
          const catCounts: Record<string, number> = {};
          brandFeedback.forEach((fb) => {
            const cat = fb.analysis.category;
            catCounts[cat] = (catCounts[cat] || 0) + 1;
          });
          const catData = Object.entries(catCounts)
            .map(([name, count]) => ({ name: name.split("_").map((w) => w[0].toUpperCase() + w.slice(1)).join(" "), count }))
            .sort((a, b) => b.count - a.count);

          return (
            <div
              key={brand.id}
              className={`glass-card animate-fadeIn stagger-${Math.min(i + 1, 5)}`}
              style={{ padding: 24, opacity: 0 }}
            >
              {/* Brand Header */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                <div
                  style={{
                    width: 52, height: 52, borderRadius: 14,
                    background: `${brand.color}15`,
                    border: `1px solid ${brand.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.5rem",
                  }}
                >
                  {brand.logo}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>{brand.name}</h3>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{brand.category}</p>
                </div>
                {metrics.trendDirection === "up" ? (
                  <TrendingUp size={18} color="#10b981" />
                ) : metrics.trendDirection === "down" ? (
                  <TrendingDown size={18} color="#ef4444" />
                ) : (
                  <Activity size={18} color="#64748b" />
                )}
              </div>

              {/* Metrics Row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
                <div
                  style={{
                    padding: "12px", borderRadius: 10,
                    background: "rgba(0,0,0,0.2)", textAlign: "center",
                  }}
                >
                  <p style={{ fontSize: "1.3rem", fontWeight: 700, color: sentColor }}>
                    {Math.round(brand.avgSentiment * 100)}%
                  </p>
                  <p style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: 2 }}>Sentiment</p>
                </div>
                <div
                  style={{
                    padding: "12px", borderRadius: 10,
                    background: "rgba(0,0,0,0.2)", textAlign: "center",
                  }}
                >
                  <p style={{ fontSize: "1.3rem", fontWeight: 700 }}>
                    {brand.totalFeedback.toLocaleString()}
                  </p>
                  <p style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: 2 }}>Feedback</p>
                </div>
                <div
                  style={{
                    padding: "12px", borderRadius: 10,
                    background: "rgba(0,0,0,0.2)", textAlign: "center",
                  }}
                >
                  <p
                    style={{
                      fontSize: "1.3rem", fontWeight: 700,
                      color: brandAlerts.length > 0 ? "#ef4444" : "#10b981",
                    }}
                  >
                    {brandAlerts.length}
                  </p>
                  <p style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: 2 }}>Alerts</p>
                </div>
              </div>

              {/* Sentiment Bar */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Sentiment Score</span>
                  <span style={{ fontSize: "0.72rem", color: sentColor, fontWeight: 600 }}>
                    {(brand.avgSentiment * 100).toFixed(0)}%
                  </span>
                </div>
                <div
                  style={{
                    height: 6, borderRadius: 3,
                    background: "rgba(255,255,255,0.06)", overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%", width: `${brand.avgSentiment * 100}%`,
                      borderRadius: 3, background: `linear-gradient(90deg, ${sentColor}, ${sentColor}cc)`,
                      transition: "width 1.2s ease",
                    }}
                  />
                </div>
              </div>

              {/* Category Mini Chart */}
              {catData.length > 0 && (
                <div>
                  <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: 8 }}>
                    Top Issue Categories
                  </p>
                  <ResponsiveContainer width="100%" height={80}>
                    <BarChart data={catData.slice(0, 4)} layout="vertical">
                      <XAxis type="number" hide />
                      <YAxis
                        type="category" dataKey="name" width={90}
                        tick={{ fill: "#94a3b8", fontSize: 10 }} axisLine={false} tickLine={false}
                      />
                      <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={10} fill={brand.color} fillOpacity={0.7} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
