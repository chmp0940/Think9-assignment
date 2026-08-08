"use client";
import { useState } from "react";
import {
  MessageSquareText,
  Search,
  SlidersHorizontal,
  Star,
  Brain,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Tag,
} from "lucide-react";
import { feedbackItems, brands } from "@/lib/data";
import {
  getSourceIcon,
  getUrgencyColor,
  formatCategory,
  getSentimentColor,
} from "@/lib/utils";

export default function FeedbackPage() {
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [brandFilter, setBrandFilter] = useState("all");
  const [sentimentFilter, setSentimentFilter] = useState("all");

  const filtered = feedbackItems.filter((fb) => {
    if (brandFilter !== "all" && fb.brandId !== brandFilter) return false;
    if (sentimentFilter !== "all" && fb.analysis.sentiment !== sentimentFilter)
      return false;
    if (search && !fb.content.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: 4 }}>
          Feedback Explorer
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          Browse all AI-analyzed customer feedback across brands
        </p>
      </div>

      {/* Search & Filters */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: 280,
            position: "relative",
          }}
        >
          <Search
            size={16}
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
            }}
          />
          <input
            type="text"
            placeholder="Search feedback content..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 14px 10px 40px",
              borderRadius: 10,
              border: "1px solid var(--border-color)",
              background: "var(--bg-secondary)",
              color: "var(--text-primary)",
              fontSize: "0.85rem",
              outline: "none",
            }}
          />
        </div>
        <select
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid var(--border-color)",
            background: "var(--bg-secondary)",
            color: "var(--text-primary)",
            fontSize: "0.85rem",
            cursor: "pointer",
            outline: "none",
          }}
        >
          <option value="all">All Brands</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
        <select
          value={sentimentFilter}
          onChange={(e) => setSentimentFilter(e.target.value)}
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid var(--border-color)",
            background: "var(--bg-secondary)",
            color: "var(--text-primary)",
            fontSize: "0.85rem",
            cursor: "pointer",
            outline: "none",
          }}
        >
          <option value="all">All Sentiments</option>
          <option value="positive">Positive</option>
          <option value="negative">Negative</option>
          <option value="mixed">Mixed</option>
          <option value="neutral">Neutral</option>
        </select>
      </div>

      {/* Results Count */}
      <p
        style={{
          fontSize: "0.8rem",
          color: "var(--text-muted)",
          marginBottom: 16,
        }}
      >
        Showing {filtered.length} of {feedbackItems.length} feedback items
      </p>

      {/* Feedback List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map((fb) => {
          const isExpanded = expandedId === fb.id;
          return (
            <div
              key={fb.id}
              className="glass-card"
              style={{
                padding: "18px 22px",
                cursor: "pointer",
                borderLeft: `3px solid ${getSentimentColor(fb.analysis.sentimentScore)}`,
              }}
              onClick={() =>
                setExpandedId(isExpanded ? null : fb.id)
              }
            >
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 10,
                }}
              >
                <span className="source-icon">
                  {getSourceIcon(fb.source)}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontWeight: 600, fontSize: "0.88rem" }}>
                      {fb.brandName}
                    </span>
                    <span
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      • {fb.product}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      marginTop: 2,
                    }}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        fill={i < fb.rating ? "#f59e0b" : "transparent"}
                        color={i < fb.rating ? "#f59e0b" : "#3a4060"}
                      />
                    ))}
                    <span
                      style={{
                        fontSize: "0.7rem",
                        color: "var(--text-muted)",
                        marginLeft: 4,
                      }}
                    >
                      {fb.source}
                    </span>
                  </div>
                </div>
                <span className={`badge badge-${fb.analysis.urgency}`}>
                  {fb.analysis.urgency}
                </span>
                <span
                  style={{
                    padding: "3px 8px",
                    borderRadius: 6,
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    background: `${getSentimentColor(fb.analysis.sentimentScore)}15`,
                    color: getSentimentColor(fb.analysis.sentimentScore),
                    border: `1px solid ${getSentimentColor(fb.analysis.sentimentScore)}30`,
                    textTransform: "capitalize",
                  }}
                >
                  {fb.analysis.sentiment}
                </span>
                {isExpanded ? (
                  <ChevronUp size={16} color="var(--text-muted)" />
                ) : (
                  <ChevronDown size={16} color="var(--text-muted)" />
                )}
              </div>

              {/* Content */}
              <p
                style={{
                  fontSize: "0.84rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                {isExpanded ? fb.content : fb.content.slice(0, 160) + (fb.content.length > 160 ? "..." : "")}
              </p>

              {/* Expanded AI Analysis */}
              {isExpanded && (
                <div
                  style={{
                    marginTop: 16,
                    padding: 16,
                    borderRadius: 10,
                    background: "rgba(139, 92, 246, 0.06)",
                    border: "1px solid rgba(139, 92, 246, 0.15)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 12,
                    }}
                  >
                    <Brain size={16} color="#8b5cf6" />
                    <span
                      style={{
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        color: "#c4b5fd",
                      }}
                    >
                      AI Analysis (Tier {fb.analysis.aiTier}) —{" "}
                      {Math.round(fb.analysis.confidence * 100)}% confidence
                    </span>
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 12,
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--text-muted)",
                          marginBottom: 4,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        Category
                      </p>
                      <p style={{ fontSize: "0.84rem", fontWeight: 500 }}>
                        {formatCategory(fb.analysis.category)}
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--text-muted)",
                          marginBottom: 4,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        Sentiment Score
                      </p>
                      <p
                        style={{
                          fontSize: "0.84rem",
                          fontWeight: 500,
                          color: getSentimentColor(fb.analysis.sentimentScore),
                        }}
                      >
                        {fb.analysis.sentimentScore > 0 ? "+" : ""}
                        {fb.analysis.sentimentScore.toFixed(2)}
                      </p>
                    </div>
                    <div style={{ gridColumn: "1 / -1" }}>
                      <p
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--text-muted)",
                          marginBottom: 4,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        Root Cause
                      </p>
                      <p
                        style={{
                          fontSize: "0.84rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.5,
                        }}
                      >
                        {fb.analysis.rootCause}
                      </p>
                    </div>
                    <div style={{ gridColumn: "1 / -1" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          marginBottom: 4,
                        }}
                      >
                        <Lightbulb size={12} color="#06b6d4" />
                        <p
                          style={{
                            fontSize: "0.72rem",
                            color: "var(--text-muted)",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                          }}
                        >
                          Suggested Action
                        </p>
                      </div>
                      <p
                        style={{
                          fontSize: "0.84rem",
                          color: "#67e8f9",
                          lineHeight: 1.5,
                        }}
                      >
                        {fb.analysis.suggestedAction}
                      </p>
                    </div>
                    <div style={{ gridColumn: "1 / -1" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          flexWrap: "wrap",
                        }}
                      >
                        <Tag size={12} color="var(--text-muted)" />
                        {fb.analysis.keywords.map((kw) => (
                          <span
                            key={kw}
                            style={{
                              fontSize: "0.7rem",
                              padding: "2px 8px",
                              borderRadius: 4,
                              background: "rgba(255,255,255,0.05)",
                              color: "var(--text-secondary)",
                              border: "1px solid rgba(255,255,255,0.08)",
                            }}
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
