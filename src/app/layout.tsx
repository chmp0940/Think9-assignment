import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BrandPulse — Autonomous Customer Intelligence Hub | Think9",
  description:
    "Centralized AI-powered customer feedback aggregation and analysis platform for Think9's 30+ consumer brands. Real-time sentiment analysis, automated alerts, and actionable insights.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          background: "var(--bg-primary)",
        }}
      >
        <Sidebar />
        <main
          style={{
            flex: 1,
            marginLeft: 260,
            padding: "28px 32px",
            minHeight: "100vh",
            overflowY: "auto",
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
