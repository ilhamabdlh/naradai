import { AlertTriangle, TrendingUp, ShieldAlert, Sparkles } from "lucide-react";
import { RiskCard } from "./RiskCard";
import { OpportunityCard } from "./OpportunityCard";

export function RisksOpportunities() {
  const risks = [
    {
      id: 1,
      title: "Declining Brand Sentiment",
      description: "Negative sentiment increased by 14% over the last 7 days",
      severity: "high",
      probability: 85,
      impact: "Brand reputation",
      trend: "increasing",
      metrics: {
        currentSentiment: -0.32,
        previousSentiment: -0.18,
        affectedConversations: 3421,
      },
      indicators: [
        { label: "Customer Service", value: -0.54, change: -12 },
        { label: "Product Quality", value: -0.28, change: -8 },
        { label: "Packaging", value: -0.68, change: -23 },
      ],
    },
    {
      id: 2,
      title: "Competitor Gaining Market Share",
      description: "Competitor B's share of voice increased 8% this month",
      severity: "medium",
      probability: 72,
      impact: "Market position",
      trend: "increasing",
      metrics: {
        yourShare: 32,
        competitorShare: 24,
        shareChange: 8,
      },
      indicators: [
        { label: "Social Mentions", value: 24, change: 8 },
        { label: "Engagement Rate", value: 7.8, change: 12 },
        { label: "Positive Sentiment", value: 75, change: 6 },
      ],
    },
    {
      id: 3,
      title: "Product Launch Backlash Risk",
      description: "Early feedback on new feature shows 42% negative response",
      severity: "critical",
      probability: 68,
      impact: "Product adoption",
      trend: "stable",
      metrics: {
        negativeResponse: 42,
        neutralResponse: 31,
        positiveResponse: 27,
      },
      indicators: [
        { label: "Usability Issues", value: 156, change: 45 },
        { label: "Performance Complaints", value: 89, change: 23 },
        { label: "Design Criticism", value: 67, change: 12 },
      ],
    },
  ];

  const opportunities = [
    {
      id: 1,
      title: "Sustainability Movement Alignment",
      description: "34% of conversations mention eco-friendly preferences",
      potential: "high",
      confidence: 88,
      timeframe: "Short-term",
      category: "Product positioning",
      trend: "increasing",
      metrics: {
        conversationVolume: 4521,
        growthRate: 34,
        sentimentScore: 0.76,
      },
      recommendations: [
        "Launch eco-friendly product line",
        "Highlight sustainable practices",
        "Partner with environmental organizations",
      ],
    },
    {
      id: 2,
      title: "Untapped Mobile User Segment",
      description: "Mobile users show 2.3x higher engagement but underserved",
      potential: "high",
      confidence: 91,
      timeframe: "Medium-term",
      category: "Market expansion",
      trend: "increasing",
      metrics: {
        segmentSize: 156000,
        engagementRate: 12.4,
        conversionPotential: 68,
      },
      recommendations: [
        "Optimize mobile app experience",
        "Create mobile-first features",
        "Target mobile advertising",
      ],
    },
    {
      id: 3,
      title: "Influencer Partnership Gap",
      description: "Competitors have 3x more influencer mentions",
      potential: "medium",
      confidence: 79,
      timeframe: "Short-term",
      category: "Brand awareness",
      trend: "stable",
      metrics: {
        currentInfluencers: 12,
        competitorAverage: 36,
        potentialReach: 2400000,
      },
      recommendations: [
        "Identify micro-influencer partners",
        "Launch influencer campaign",
        "Create ambassador program",
      ],
    },
  ];

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <ShieldAlert className="w-6 h-6 text-violet-600" />
        <div>
          <h2 className="text-slate-900">Risks & Opportunities</h2>
          <p className="text-sm text-slate-600">AI-detected threats and growth opportunities from social intelligence</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risks Column */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="text-slate-900">Risks</h3>
            <span className="px-2.5 py-1 bg-red-100 text-red-700 rounded-full text-xs">
              {risks.length} Active
            </span>
          </div>
          <div className="space-y-4">
            {risks.map((risk) => (
              <RiskCard key={risk.id} risk={risk} />
            ))}
          </div>
        </div>

        {/* Opportunities Column */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            <h3 className="text-slate-900">Opportunities</h3>
            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs">
              {opportunities.length} Identified
            </span>
          </div>
          <div className="space-y-4">
            {opportunities.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
