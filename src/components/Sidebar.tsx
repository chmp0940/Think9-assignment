"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bell,
  MessageSquareText,
  BarChart3,
  Store,
  Zap,
  Settings,
  Activity,
} from "lucide-react";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Overview" },
  { href: "/alerts", icon: Bell, label: "Alerts", badge: 5 },
  { href: "/feedback", icon: MessageSquareText, label: "Feedback" },
  { href: "/brands", icon: Store, label: "Brands" },
  { href: "/analytics", icon: BarChart3, label: "Analytics" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: 260,
        minHeight: "100vh",
        background: "var(--bg-secondary)",
        borderRight: "1px solid var(--border-color)",
        display: "flex",
        flexDirection: "column",
        padding: "24px 16px",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 40,
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "0 8px",
          marginBottom: 32,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
          }}
        >
          <Zap size={22} color="white" />
        </div>
        <div>
          <h1 style={{ fontSize: "1.15rem", fontWeight: 700, lineHeight: 1.2 }}>
            <span className="gradient-text">BrandPulse</span>
          </h1>
          <p
            style={{
              fontSize: "0.68rem",
              color: "var(--text-muted)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Think9 Intelligence
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
        <p
          style={{
            fontSize: "0.68rem",
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            padding: "0 16px",
            marginBottom: 8,
          }}
        >
          Main Menu
        </p>
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item ${isActive ? "active" : ""}`}
            >
              <item.icon size={18} />
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span
                  style={{
                    background: "rgba(239, 68, 68, 0.2)",
                    color: "#fca5a5",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: 999,
                    border: "1px solid rgba(239, 68, 68, 0.3)",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Status footer */}
      <div
        style={{
          padding: "16px",
          borderRadius: 12,
          background: "rgba(16, 185, 129, 0.06)",
          border: "1px solid rgba(16, 185, 129, 0.15)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <Activity size={14} color="#10b981" />
          <span style={{ fontSize: "0.75rem", color: "#10b981", fontWeight: 600 }}>
            System Active
          </span>
        </div>
        <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
          Processing 187 feedback items today across 5 brands
        </p>
      </div>
    </aside>
  );
}
