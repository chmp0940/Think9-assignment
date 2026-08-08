import { Brand, FeedbackItem, Alert, SentimentTrend, BrandMetrics } from "./types";

export const brands: Brand[] = [
  { id: "pureroot", name: "PureRoot Naturals", category: "Personal Care", logo: "🌿", color: "#10b981", totalFeedback: 1247, avgSentiment: 0.72, activeAlerts: 3 },
  { id: "crunchbox", name: "CrunchBox", category: "Snacks & Beverages", logo: "🥜", color: "#f59e0b", totalFeedback: 2103, avgSentiment: 0.58, activeAlerts: 5 },
  { id: "glowcraft", name: "GlowCraft", category: "Beauty & Skincare", logo: "✨", color: "#ec4899", totalFeedback: 1856, avgSentiment: 0.81, activeAlerts: 1 },
  { id: "nestwell", name: "NestWell Home", category: "Home Essentials", logo: "🏠", color: "#6366f1", totalFeedback: 934, avgSentiment: 0.65, activeAlerts: 4 },
  { id: "vitaboost", name: "VitaBoost", category: "Health & Wellness", logo: "💊", color: "#14b8a6", totalFeedback: 1521, avgSentiment: 0.69, activeAlerts: 2 },
];

export const feedbackItems: FeedbackItem[] = [
  {
    id: "fb-001", brandId: "crunchbox", brandName: "CrunchBox", source: "amazon",
    content: "The new mango protein bars taste amazing but the packaging arrived completely crushed. Third time this has happened. The bars inside were broken into pieces. Very disappointing for a premium product.",
    rating: 2, timestamp: "2026-08-08T14:23:00Z", product: "Mango Protein Bar 6-Pack",
    analysis: { sentiment: "negative", sentimentScore: -0.73, category: "packaging", urgency: "high",
      rootCause: "Inadequate cushioning in shipping cartons for protein bar SKUs",
      suggestedAction: "Switch to corrugated inserts with foam padding for fragile bar packaging",
      confidence: 0.92, aiTier: 1, keywords: ["packaging", "crushed", "broken", "shipping"] }
  },
  {
    id: "fb-002", brandId: "pureroot", brandName: "PureRoot Naturals", source: "flipkart",
    content: "Been using the Aloe Vera face wash for 3 weeks now. My skin feels so much cleaner and the breakouts have reduced significantly. Love that it's paraben-free! Will definitely repurchase.",
    rating: 5, timestamp: "2026-08-08T13:45:00Z", product: "Aloe Vera Face Wash 200ml",
    analysis: { sentiment: "positive", sentimentScore: 0.89, category: "effectiveness", urgency: "low",
      rootCause: "Product delivering on clean-beauty value proposition",
      suggestedAction: "Feature in marketing campaigns as social proof; consider loyalty program enrollment",
      confidence: 0.95, aiTier: 1, keywords: ["effective", "paraben-free", "repurchase", "clean"] }
  },
  {
    id: "fb-003", brandId: "glowcraft", brandName: "GlowCraft", source: "social",
    content: "@GlowCraft your new vitamin C serum literally changed my skin in 2 weeks!! The glow is REAL 🔥 Everyone keeps asking what I'm using #GlowCraftFam #skincareroutine",
    rating: 5, timestamp: "2026-08-08T12:10:00Z", product: "Vitamin C Brightening Serum",
    analysis: { sentiment: "positive", sentimentScore: 0.95, category: "effectiveness", urgency: "low",
      rootCause: "Strong organic advocacy from satisfied customer",
      suggestedAction: "Engage with user for UGC partnership; amplify in paid social campaigns",
      confidence: 0.97, aiTier: 1, keywords: ["glow", "results", "advocacy", "viral"] }
  },
  {
    id: "fb-004", brandId: "nestwell", brandName: "NestWell Home", source: "support",
    content: "I ordered the bamboo towel set 2 weeks ago and it still says 'processing'. I've sent 3 emails with no response. This is completely unacceptable for a ₹2,499 order. I want a refund immediately.",
    rating: 1, timestamp: "2026-08-08T11:30:00Z", product: "Bamboo Luxury Towel Set",
    analysis: { sentiment: "negative", sentimentScore: -0.91, category: "customer_service", urgency: "critical",
      rootCause: "Fulfillment delay combined with customer support response gap",
      suggestedAction: "Immediate escalation to fulfillment team; priority refund/reship; audit support ticket SLA compliance",
      confidence: 0.88, aiTier: 2, keywords: ["delayed", "no response", "refund", "unacceptable"] }
  },
  {
    id: "fb-005", brandId: "vitaboost", brandName: "VitaBoost", source: "amazon",
    content: "The ashwagandha tablets are good quality but ₹899 for 60 tablets is too expensive compared to similar products. Would buy again if price was more reasonable around ₹599-649.",
    rating: 3, timestamp: "2026-08-08T10:15:00Z", product: "Ashwagandha KSM-66 Tablets",
    analysis: { sentiment: "mixed", sentimentScore: -0.15, category: "pricing", urgency: "medium",
      rootCause: "Price sensitivity in competitive nutraceutical segment",
      suggestedAction: "Conduct pricing analysis vs competitors; consider introductory bundle pricing or subscription discounts",
      confidence: 0.85, aiTier: 1, keywords: ["expensive", "price", "competitor", "value"] }
  },
  {
    id: "fb-006", brandId: "crunchbox", brandName: "CrunchBox", source: "flipkart",
    content: "Found a weird black particle in my trail mix pack. Very concerning for a food product. Uploaded photo. Batch number CBX-TM-20260801. Please investigate.",
    rating: 1, timestamp: "2026-08-08T09:00:00Z", product: "Super Seeds Trail Mix 200g",
    analysis: { sentiment: "negative", sentimentScore: -0.95, category: "product_quality", urgency: "critical",
      rootCause: "Potential foreign body contamination in trail mix production line",
      suggestedAction: "URGENT: Quarantine batch CBX-TM-20260801; notify QA team; initiate contamination trace; prepare customer resolution",
      confidence: 0.94, aiTier: 2, keywords: ["contamination", "foreign body", "food safety", "urgent"] }
  },
  {
    id: "fb-007", brandId: "pureroot", brandName: "PureRoot Naturals", source: "amazon",
    content: "The shampoo smells incredible - like actual jasmine! But I noticed it made my hair a bit dry after a week. Maybe needs a stronger conditioning formula. Still better than most natural shampoos.",
    rating: 3, timestamp: "2026-08-08T08:30:00Z", product: "Jasmine Herbal Shampoo 300ml",
    analysis: { sentiment: "mixed", sentimentScore: 0.1, category: "ingredients", urgency: "medium",
      rootCause: "Sulfate-free formula may lack moisturizing agents for certain hair types",
      suggestedAction: "R&D review of conditioning agents; consider launching a complementary conditioner or reformulating with added oils",
      confidence: 0.82, aiTier: 2, keywords: ["dry hair", "formula", "conditioning", "natural"] }
  },
  {
    id: "fb-008", brandId: "glowcraft", brandName: "GlowCraft", source: "amazon",
    content: "Used the retinol night cream and woke up with red, irritated skin. I have sensitive skin which is mentioned nowhere on the product page. There should be a clear warning!",
    rating: 1, timestamp: "2026-08-08T07:45:00Z", product: "Retinol Night Repair Cream",
    analysis: { sentiment: "negative", sentimentScore: -0.82, category: "side_effects", urgency: "high",
      rootCause: "Missing sensitive skin advisory on product listing and packaging",
      suggestedAction: "Update product description with sensitivity warning; add patch test recommendation; review labeling compliance",
      confidence: 0.91, aiTier: 1, keywords: ["irritation", "sensitive skin", "warning", "safety"] }
  },
  {
    id: "fb-009", brandId: "nestwell", brandName: "NestWell Home", source: "flipkart",
    content: "The scented candle set is lovely! The lavender one is my favorite. Great packaging too - perfect as a gift. Already ordered two more sets for friends' birthdays.",
    rating: 5, timestamp: "2026-08-08T06:20:00Z", product: "Aromatherapy Candle Set (3-Pack)",
    analysis: { sentiment: "positive", sentimentScore: 0.88, category: "product_quality", urgency: "low",
      rootCause: "Product-market fit strong in gifting segment",
      suggestedAction: "Create dedicated gifting bundles; festive season marketing push; explore B2B corporate gifting channel",
      confidence: 0.93, aiTier: 1, keywords: ["gift", "repurchase", "packaging", "fragrance"] }
  },
  {
    id: "fb-010", brandId: "vitaboost", brandName: "VitaBoost", source: "social",
    content: "Has anyone else noticed the VitaBoost multivitamin tablets changed color? The old ones were orange, new batch is yellowish. Worried about quality change. @VitaBoost please clarify #concerned",
    rating: 2, timestamp: "2026-08-08T05:10:00Z", product: "Daily Multivitamin 90-Tab",
    analysis: { sentiment: "negative", sentimentScore: -0.45, category: "product_quality", urgency: "high",
      rootCause: "Visible batch-to-batch variation in tablet appearance causing consumer trust erosion",
      suggestedAction: "Issue public clarification about formulation consistency; QA review of colorant sourcing; consider color standardization",
      confidence: 0.79, aiTier: 2, keywords: ["color change", "quality concern", "batch variation", "trust"] }
  },
  {
    id: "fb-011", brandId: "crunchbox", brandName: "CrunchBox", source: "amazon",
    content: "Love the new quinoa chips! Finally a healthy snack that actually tastes good. The tomato basil flavor is addictive. Only wish the packet had more quantity for the price.",
    rating: 4, timestamp: "2026-08-07T22:00:00Z", product: "Quinoa Chips - Tomato Basil",
    analysis: { sentiment: "positive", sentimentScore: 0.65, category: "pricing", urgency: "low",
      rootCause: "Strong product reception with minor value perception gap",
      suggestedAction: "Consider a value pack or family size SKU to address quantity-to-price ratio feedback",
      confidence: 0.90, aiTier: 1, keywords: ["tasty", "healthy", "quantity", "value"] }
  },
  {
    id: "fb-012", brandId: "pureroot", brandName: "PureRoot Naturals", source: "email",
    content: "I've been using PureRoot products for 6 months and love them. But I'm unable to find the Tea Tree body wash on Amazon anymore. Is it discontinued? It was my holy grail product.",
    rating: 4, timestamp: "2026-08-07T20:30:00Z", product: "Tea Tree Body Wash 250ml",
    analysis: { sentiment: "mixed", sentimentScore: 0.3, category: "availability", urgency: "medium",
      rootCause: "SKU stockout or delisting on marketplace causing loyal customer friction",
      suggestedAction: "Verify Amazon listing status; restock if inventory issue; notify customer when available; prevent future stockouts for high-demand SKUs",
      confidence: 0.87, aiTier: 1, keywords: ["discontinued", "stockout", "availability", "loyal customer"] }
  },
];

export const alerts: Alert[] = [
  {
    id: "alert-001", brandId: "crunchbox", brandName: "CrunchBox", type: "recurring_defect",
    title: "Packaging Damage Spike — Protein Bar Line", urgency: "high",
    description: "12 reports of crushed/damaged packaging for protein bar SKUs in the last 48 hours. 3x above normal rate. Concentrated in North India shipments via BlueDart.",
    feedbackCount: 12, timestamp: "2026-08-08T14:30:00Z", acknowledged: false, category: "packaging"
  },
  {
    id: "alert-002", brandId: "crunchbox", brandName: "CrunchBox", type: "spike",
    title: "🚨 CRITICAL: Foreign Body Report — Trail Mix", urgency: "critical",
    description: "Customer reported foreign particle in Super Seeds Trail Mix (Batch CBX-TM-20260801). Requires immediate QA investigation and potential batch recall assessment.",
    feedbackCount: 1, timestamp: "2026-08-08T09:15:00Z", acknowledged: false, category: "product_quality"
  },
  {
    id: "alert-003", brandId: "glowcraft", brandName: "GlowCraft", type: "growth_hook",
    title: "Viral Moment — Vitamin C Serum on Instagram", urgency: "low",
    description: "3 organic posts about Vitamin C Serum gaining traction (combined 15K+ engagements). Strong UGC potential. Recommend immediate influencer outreach.",
    feedbackCount: 3, timestamp: "2026-08-08T12:30:00Z", acknowledged: false, category: "effectiveness"
  },
  {
    id: "alert-004", brandId: "nestwell", brandName: "NestWell Home", type: "spike",
    title: "Customer Service SLA Breach — 5 Unresolved Tickets", urgency: "critical",
    description: "5 support tickets older than 72 hours without response. 3 involve fulfillment delays. Customer escalation risk is high.",
    feedbackCount: 5, timestamp: "2026-08-08T11:45:00Z", acknowledged: false, category: "customer_service"
  },
  {
    id: "alert-005", brandId: "vitaboost", brandName: "VitaBoost", type: "trending_issue",
    title: "Tablet Color Variation Concern — Social Chatter", urgency: "high",
    description: "Multiple social mentions about changed tablet color in recent multivitamin batch. Potential trust issue brewing. Proactive communication recommended.",
    feedbackCount: 4, timestamp: "2026-08-08T06:00:00Z", acknowledged: false, category: "product_quality"
  },
  {
    id: "alert-006", brandId: "glowcraft", brandName: "GlowCraft", type: "recurring_defect",
    title: "Retinol Cream — Missing Sensitivity Warning", urgency: "high",
    description: "3 reports of skin irritation from Retinol Night Cream. Product listing lacks sensitive skin advisory. Compliance and safety risk.",
    feedbackCount: 3, timestamp: "2026-08-08T08:00:00Z", acknowledged: true, category: "side_effects"
  },
  {
    id: "alert-007", brandId: "pureroot", brandName: "PureRoot Naturals", type: "trending_issue",
    title: "Tea Tree Body Wash — Availability Gap", urgency: "medium",
    description: "8 customer inquiries about Tea Tree Body Wash availability on Amazon in last 7 days. Possible stockout impacting loyal customer retention.",
    feedbackCount: 8, timestamp: "2026-08-07T21:00:00Z", acknowledged: true, category: "availability"
  },
];

export const sentimentTrends: SentimentTrend[] = [
  { date: "Aug 01", positive: 45, negative: 22, neutral: 33 },
  { date: "Aug 02", positive: 48, negative: 20, neutral: 32 },
  { date: "Aug 03", positive: 42, negative: 28, neutral: 30 },
  { date: "Aug 04", positive: 50, negative: 18, neutral: 32 },
  { date: "Aug 05", positive: 44, negative: 25, neutral: 31 },
  { date: "Aug 06", positive: 52, negative: 16, neutral: 32 },
  { date: "Aug 07", positive: 46, negative: 24, neutral: 30 },
  { date: "Aug 08", positive: 41, negative: 30, neutral: 29 },
];

export const brandMetrics: BrandMetrics[] = [
  { brandId: "pureroot", brandName: "PureRoot Naturals", sentiment: 0.72, feedbackVolume: 1247, criticalIssues: 0, trendDirection: "up" },
  { brandId: "crunchbox", brandName: "CrunchBox", sentiment: 0.58, feedbackVolume: 2103, criticalIssues: 2, trendDirection: "down" },
  { brandId: "glowcraft", brandName: "GlowCraft", sentiment: 0.81, feedbackVolume: 1856, criticalIssues: 0, trendDirection: "up" },
  { brandId: "nestwell", brandName: "NestWell Home", sentiment: 0.65, feedbackVolume: 934, criticalIssues: 1, trendDirection: "down" },
  { brandId: "vitaboost", brandName: "VitaBoost", sentiment: 0.69, feedbackVolume: 1521, criticalIssues: 0, trendDirection: "stable" },
];

export const kpiData = {
  totalFeedbackProcessed: 7661,
  avgResponseTime: "2.3s",
  aiAccuracy: 94.2,
  criticalAlertsToday: 2,
  brandsMonitored: 5,
  sourcesConnected: 5,
  feedbackToday: 187,
  sentimentDelta: -3.2,
};
