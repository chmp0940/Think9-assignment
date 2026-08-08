# ⚡ BrandPulse — Autonomous Customer Intelligence Hub

> **Think9 AI & Intelligence Challenge 2026**  
> Submitted by: Mukund Mahakalkar | IIIT Bhopal | August 2026

🔗 **Live Demo**: [think9-assignment.vercel.app](https://think9-assignment.vercel.app/)  
📦 **GitHub**: [github.com/chmp0940/Think9-assignment](https://github.com/chmp0940/Think9-assignment)

---

## 🎯 Problem Statement

**Track 5: Autonomous Customer Feedback & Product Quality Hub**

Think9 operates 30+ consumer brands simultaneously. Customer feedback is scattered across Amazon reviews, Flipkart ratings, social media mentions, support tickets, and emails — with no centralized system to aggregate, analyze, or act on it.

## 💡 Solution: BrandPulse

An **autonomous, AI-powered customer feedback aggregation and analysis platform** that:

1. **Ingests** reviews, support chats, and social mentions across all 30+ brands
2. **Analyzes** feedback using a **tiered AI inference pipeline** (fast model → deep model)
3. **Alerts** product/brand teams to urgent quality issues and growth opportunities
4. **Visualizes** actionable insights through a real-time dashboard

### Tiered AI Pipeline

- **Tier 1 (Gemini Flash)**: 82% of volume — sentiment, category, urgency (~850ms)
- **Tier 2 (Gemini Pro)**: 18% escalated — root cause, recommendations (~2.4s)
- **Result**: 70% cost reduction, 94%+ accuracy

## 🏗️ Architecture

```
Data Sources → API Gateway → RabbitMQ → AI Workers → PostgreSQL/Redis → Next.js Dashboard
```

## 🖥️ Running the Prototype

**Live**: [https://think9-assignment.vercel.app/](https://think9-assignment.vercel.app/)

Or run locally:
```bash
git clone https://github.com/chmp0940/Think9-assignment.git
cd Think9-assignment
npm install
npm run dev
# Open http://localhost:3000
```

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | Next.js, TypeScript, Tailwind CSS, Recharts |
| Backend | Node.js, Express.js, RabbitMQ, Socket.IO |
| AI/ML | Gemini Flash/Pro, Structured JSON Output |
| Database | PostgreSQL, Prisma ORM, Redis |
| DevOps | Docker Compose, GitHub Actions CI/CD |

## 📋 30-Day Roadmap

| Phase | Timeline | Deliverables |
|-------|----------|-------------|
| Core Pipeline | Week 1-2 | Schema, ingestion, RabbitMQ, AI workers, Docker |
| Dashboard + Alerts | Week 3 | Next.js UI, WebSocket alerts, Slack integration |
| Integration + Launch | Week 4 | Real brands, load testing, production deploy |

## 👨‍💻 About

**Mukund Mahakalkar** — CS @ IIIT Bhopal (8.62 GPA)

- **QuickIntell**: Tiered AI pipeline for healthcare RCM (same pattern as BrandPulse)
- **MicroMedia**: 5-microservice arch with RabbitMQ, Redis, Docker
- **ThreadStream**: Real-time Socket.IO platform with PostgreSQL
- **LeetCode Knight**: 700+ problems, rating 1862, top 5%

📧 mukundmahakalkar0904@gmail.com | 📱 +91 7020646653
