export interface Brand {
  id: string;
  name: string;
  category: string;
  logo: string;
  color: string;
  totalFeedback: number;
  avgSentiment: number;
  activeAlerts: number;
}

export type SentimentType = "positive" | "negative" | "neutral" | "mixed";
export type UrgencyLevel = "critical" | "high" | "medium" | "low";
export type FeedbackSource = "amazon" | "flipkart" | "social" | "support" | "email";
export type CategoryType =
  | "product_quality"
  | "packaging"
  | "delivery"
  | "pricing"
  | "customer_service"
  | "ingredients"
  | "taste_fragrance"
  | "effectiveness"
  | "side_effects"
  | "availability";

export interface FeedbackItem {
  id: string;
  brandId: string;
  brandName: string;
  source: FeedbackSource;
  content: string;
  rating: number;
  timestamp: string;
  product: string;
  analysis: AnalysisResult;
}

export interface AnalysisResult {
  sentiment: SentimentType;
  sentimentScore: number;
  category: CategoryType;
  urgency: UrgencyLevel;
  rootCause: string;
  suggestedAction: string;
  confidence: number;
  aiTier: 1 | 2;
  keywords: string[];
}

export interface Alert {
  id: string;
  brandId: string;
  brandName: string;
  type: "spike" | "recurring_defect" | "growth_hook" | "trending_issue";
  title: string;
  description: string;
  urgency: UrgencyLevel;
  feedbackCount: number;
  timestamp: string;
  acknowledged: boolean;
  category: CategoryType;
}

export interface SentimentTrend {
  date: string;
  positive: number;
  negative: number;
  neutral: number;
}

export interface CategoryBreakdown {
  category: string;
  count: number;
  sentiment: number;
}

export interface BrandMetrics {
  brandId: string;
  brandName: string;
  sentiment: number;
  feedbackVolume: number;
  criticalIssues: number;
  trendDirection: "up" | "down" | "stable";
}
