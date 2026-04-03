export interface AnalysisInput {
  idea: string;
  industry: string;
  businessModel: string;
  founderExperience: string;
  productComplexity: string;
  investment: number;
  monthlyExpenses: number;
}

export interface AnalysisResult {
  revenue: number;
  profit: number;
  roi: number;
  riskScore: number;
  riskLevel: "Low" | "Medium" | "High";
  financialRisk: number;
  marketRisk: number;
  operationalRisk: number;
  insights: {
    key: string;
    summary: string;
    executive: string;
  };
  reasoning: {
    financial: string;
    market: string;
    founder: string;
    complexity: string;
  };
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  alternatives: { name: string; description: string }[];
  existingStartups: { name: string; description: string }[];
  recommendations: string[];
}

const industryMultipliers: Record<string, number> = {
  technology: 2.5,
  healthcare: 2.0,
  fintech: 2.2,
  ecommerce: 1.8,
  education: 1.5,
  food: 1.3,
  real_estate: 1.6,
  sustainability: 1.7,
};

const industryRisk: Record<string, number> = {
  technology: 35,
  healthcare: 40,
  fintech: 45,
  ecommerce: 30,
  education: 25,
  food: 35,
  real_estate: 30,
  sustainability: 28,
};

const modelMultipliers: Record<string, number> = {
  saas: 2.2,
  marketplace: 1.8,
  subscription: 2.0,
  freemium: 1.5,
  b2b: 1.9,
  b2c: 1.6,
  d2c: 1.7,
};

export function analyzeStartup(input: AnalysisInput): AnalysisResult {
  const indMul = industryMultipliers[input.industry] || 1.5;
  const modMul = modelMultipliers[input.businessModel] || 1.5;

  const estimatedRevenue = Math.round(input.monthlyExpenses * indMul * modMul);
  const profit = estimatedRevenue - input.monthlyExpenses;
  const roi = input.investment > 0 ? Math.round((profit / input.investment) * 100 * 12) : 0;

  // Risk calculations
  const financialRisk = profit < 0 ? 80 : profit < input.monthlyExpenses * 0.3 ? 60 : profit < input.monthlyExpenses ? 35 : 15;
  const marketRisk = industryRisk[input.industry] || 35;
  const expRisk = input.founderExperience === "beginner" ? 50 : input.founderExperience === "intermediate" ? 30 : 15;
  const compRisk = input.productComplexity === "high" ? 45 : input.productComplexity === "medium" ? 25 : 10;
  const operationalRisk = Math.round((expRisk + compRisk) / 2);

  const riskScore = Math.min(100, Math.round(financialRisk * 0.4 + marketRisk * 0.3 + operationalRisk * 0.3));
  const riskLevel: "Low" | "Medium" | "High" = riskScore <= 35 ? "Low" : riskScore <= 65 ? "Medium" : "High";

  const industryLabel = input.industry.replace("_", " ");

  return {
    revenue: estimatedRevenue,
    profit,
    roi,
    riskScore,
    riskLevel,
    financialRisk,
    marketRisk,
    operationalRisk,
    insights: {
      key: riskLevel === "Low"
        ? "Strong potential with manageable risks. This startup idea shows promising fundamentals."
        : riskLevel === "Medium"
        ? "Moderate risk profile. Strategic adjustments could significantly improve outcomes."
        : "High risk detected. Consider pivoting strategy or reducing initial investment scope.",
      summary: `Your ${industryLabel} startup using a ${input.businessModel} model projects ₹${estimatedRevenue.toLocaleString()} monthly revenue against ₹${input.monthlyExpenses.toLocaleString()} expenses, yielding ${roi > 0 ? "positive" : "negative"} returns.`,
      executive: `Analysis of the proposed ${industryLabel} venture indicates a ${riskLevel.toLowerCase()}-risk profile with a score of ${riskScore}/100. The ${input.businessModel} business model in this sector shows ${roi > 50 ? "strong" : roi > 0 ? "moderate" : "weak"} ROI potential. ${riskLevel === "High" ? "Immediate strategic adjustments are recommended." : "The venture is positioned for growth with proper execution."}`,
    },
    reasoning: {
      financial: profit > 0
        ? `Projected monthly profit of ₹${profit.toLocaleString()} indicates a healthy financial outlook. The revenue-to-expense ratio of ${(estimatedRevenue / input.monthlyExpenses).toFixed(1)}x suggests sustainable unit economics.`
        : `Negative monthly profit of ₹${Math.abs(profit).toLocaleString()} signals financial strain. Revenue generation strategies need immediate attention.`,
      market: `The ${industryLabel} industry carries a ${marketRisk > 35 ? "higher" : "moderate"} market risk score of ${marketRisk}/100. Competition and market dynamics in this sector require ${marketRisk > 35 ? "careful positioning" : "standard competitive strategies"}.`,
      founder: `${input.founderExperience === "expert" ? "Expert-level" : input.founderExperience === "intermediate" ? "Intermediate" : "Beginner"} founder experience ${expRisk > 30 ? "increases operational risk and may require mentorship or advisory support" : "provides a solid foundation for navigating startup challenges"}.`,
      complexity: `${input.productComplexity === "high" ? "High" : input.productComplexity === "medium" ? "Medium" : "Low"} product complexity ${compRisk > 25 ? "adds development risk and may extend time-to-market" : "keeps development manageable and allows for faster iteration"}.`,
    },
    swot: {
      strengths: [
        roi > 30 ? "Strong projected ROI indicates high growth potential" : "Viable business model with room for optimization",
        input.founderExperience === "expert" ? "Experienced leadership reduces execution risk" : "Fresh perspective can drive innovative approaches",
        `${input.businessModel.toUpperCase()} model suits the ${industryLabel} sector well`,
      ],
      weaknesses: [
        profit < input.monthlyExpenses * 0.5 ? "Thin profit margins require careful cost management" : "Revenue diversification could reduce dependency",
        input.productComplexity === "high" ? "Complex product may slow go-to-market timeline" : "May face scaling challenges as user base grows",
        "Brand awareness needs to be built from scratch",
      ],
      opportunities: [
        `Growing ${industryLabel} market presents expansion potential`,
        "Digital transformation trends favor innovative startups",
        "Strategic partnerships could accelerate growth",
      ],
      threats: [
        "Established competitors with deeper resources",
        "Market volatility may impact customer acquisition",
        "Regulatory changes in the sector could affect operations",
      ],
    },
    alternatives: [
      { name: `${industryLabel} Consulting Platform`, description: `Leverage ${industryLabel} expertise through a lower-risk consulting model before scaling to product.` },
      { name: `${industryLabel} Marketplace`, description: `Connect ${industryLabel} providers and consumers through a commission-based marketplace.` },
      { name: `${industryLabel} SaaS Tool`, description: `Build a specialized SaaS solution for ${industryLabel} professionals with recurring revenue.` },
    ],
    existingStartups: [
      { name: "Razorpay", description: "Payments infrastructure for Indian businesses, started with simple payment gateway." },
      { name: "Zerodha", description: "Disrupted stock broking with low-cost, tech-first approach." },
      { name: "Freshworks", description: "SaaS products for SMBs, grew from helpdesk to full suite." },
    ],
    recommendations: [
      riskLevel === "High" ? "Reduce initial investment and validate with an MVP first" : "Scale gradually with data-driven decisions",
      profit < input.monthlyExpenses ? "Focus on improving unit economics before scaling" : "Reinvest profits into customer acquisition",
      input.founderExperience === "beginner" ? "Consider bringing on experienced advisors or co-founders" : "Build a strong founding team with complementary skills",
      "Implement robust analytics from day one to track key metrics",
      "Build a minimum viable product and validate with 100 users before full launch",
    ],
  };
}
