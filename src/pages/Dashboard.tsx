import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  DollarSign, TrendingUp, Percent, Shield, AlertTriangle, CheckCircle,
  Target, Eye, Zap, ArrowRight, Lightbulb, Building2, FileText, ChevronRight
} from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { AnalysisResult } from "@/lib/analysis";

const Dashboard = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    const data = sessionStorage.getItem("analysis_result");
    if (data) setResult(JSON.parse(data));
  }, []);

  if (!result) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 animate-fade-in">
        <Shield className="h-12 w-12 text-muted-foreground/30" />
        <p className="text-muted-foreground">No analysis data yet.</p>
        <Link to="/analyze" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
          Run an analysis <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const riskColor = result.riskLevel === "Low" ? "text-risk-low" : result.riskLevel === "Medium" ? "text-risk-medium" : "text-risk-high";
  const riskBg = result.riskLevel === "Low" ? "bg-risk-low/10" : result.riskLevel === "Medium" ? "bg-risk-medium/10" : "bg-risk-high/10";

  const riskPieData = [
    { name: "Financial", value: result.financialRisk },
    { name: "Market", value: result.marketRisk },
    { name: "Operational", value: result.operationalRisk },
  ];
  const PIE_COLORS = ["hsl(226, 60%, 50%)", "hsl(35, 85%, 55%)", "hsl(0, 65%, 55%)"];

  const barData = [
    { name: "Revenue", amount: result.revenue },
    { name: "Expenses", amount: result.revenue - result.profit },
    { name: "Profit", amount: Math.max(0, result.profit) },
  ];

  const swotConfig = [
    { key: "strengths" as const, title: "Strengths", icon: CheckCircle, accent: "border-risk-low/30 bg-risk-low/5" },
    { key: "weaknesses" as const, title: "Weaknesses", icon: AlertTriangle, accent: "border-risk-high/30 bg-risk-high/5" },
    { key: "opportunities" as const, title: "Opportunities", icon: Eye, accent: "border-primary/30 bg-primary/5" },
    { key: "threats" as const, title: "Threats", icon: Zap, accent: "border-risk-medium/30 bg-risk-medium/5" },
  ];

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl space-y-8">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-1">Analysis Dashboard</h1>
        <p className="text-muted-foreground text-sm">Your startup risk analysis results</p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in [animation-delay:100ms] opacity-0">
        {[
          { label: "Revenue", value: `₹${result.revenue.toLocaleString()}`, icon: DollarSign, accent: "bg-primary/10 text-primary" },
          { label: "Profit", value: `₹${result.profit.toLocaleString()}`, icon: TrendingUp, accent: result.profit >= 0 ? "bg-risk-low/10 text-risk-low" : "bg-risk-high/10 text-risk-high" },
          { label: "ROI", value: `${result.roi}%`, icon: Percent, accent: result.roi >= 0 ? "bg-risk-low/10 text-risk-low" : "bg-risk-high/10 text-risk-high" },
          { label: "Risk Score", value: `${result.riskScore}/100`, icon: Shield, accent: `${riskBg} ${riskColor}` },
        ].map((c) => (
          <div key={c.label} className="glass-card rounded-xl p-5">
            <div className={`h-9 w-9 rounded-lg ${c.accent} flex items-center justify-center mb-3`}>
              <c.icon className="h-4 w-4" />
            </div>
            <p className="text-xs text-muted-foreground mb-0.5">{c.label}</p>
            <p className="text-lg font-semibold text-foreground">{c.value}</p>
          </div>
        ))}
      </div>

      {/* Risk Level Badge */}
      <div className="glass-card rounded-xl p-6 animate-fade-in [animation-delay:200ms] opacity-0">
        <div className="flex items-center gap-4">
          <div className={`h-12 w-12 rounded-xl ${riskBg} flex items-center justify-center`}>
            <Shield className={`h-6 w-6 ${riskColor}`} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-heading font-semibold text-foreground">Risk Level:</span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${riskBg} ${riskColor}`}>
                {result.riskLevel}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{result.insights.key}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6 animate-fade-in [animation-delay:300ms] opacity-0">
        <div className="glass-card rounded-xl p-6">
          <h3 className="font-heading font-semibold text-foreground mb-4">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={riskPieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                {riskPieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "0.75rem", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", fontSize: "0.75rem" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {riskPieData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                {d.name}
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <h3 className="font-heading font-semibold text-foreground mb-4">Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 50%)" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 10%, 50%)" />
              <Tooltip contentStyle={{ borderRadius: "0.75rem", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", fontSize: "0.75rem" }} />
              <Bar dataKey="amount" fill="hsl(226, 60%, 50%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights */}
      <div className="glass-card rounded-xl p-6 animate-fade-in [animation-delay:400ms] opacity-0">
        <h3 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-primary" /> Insights
        </h3>
        <div className="space-y-4">
          <div className="bg-primary/5 border border-primary/10 rounded-lg p-4">
            <p className="text-sm font-medium text-foreground mb-1">Key Insight</p>
            <p className="text-sm text-muted-foreground">{result.insights.key}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Summary</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{result.insights.summary}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Executive Summary</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{result.insights.executive}</p>
          </div>
        </div>
      </div>

      {/* Reasoning */}
      <div className="glass-card rounded-xl p-6 animate-fade-in [animation-delay:450ms] opacity-0">
        <h3 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <Target className="h-4 w-4 text-primary" /> Reasoning
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {Object.entries(result.reasoning).map(([key, text]) => (
            <div key={key} className="bg-muted/30 rounded-lg p-4">
              <p className="text-xs font-medium text-foreground uppercase tracking-wide mb-1.5">{key}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SWOT */}
      <div className="animate-fade-in [animation-delay:500ms] opacity-0">
        <h3 className="font-heading font-semibold text-foreground mb-4">SWOT Analysis</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {swotConfig.map((s) => (
            <div key={s.key} className={`rounded-xl border p-5 ${s.accent}`}>
              <div className="flex items-center gap-2 mb-3">
                <s.icon className="h-4 w-4" />
                <span className="font-medium text-sm text-foreground">{s.title}</span>
              </div>
              <ul className="space-y-1.5">
                {result.swot[s.key].map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-current shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Alternatives */}
      <div className="animate-fade-in [animation-delay:550ms] opacity-0">
        <h3 className="font-heading font-semibold text-foreground mb-4">Alternative Ideas</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {result.alternatives.map((a) => (
            <div key={a.name} className="glass-card rounded-xl p-5 hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer">
              <Lightbulb className="h-4 w-4 text-primary mb-2" />
              <p className="text-sm font-medium text-foreground mb-1">{a.name}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{a.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Existing Startups */}
      <div className="animate-fade-in [animation-delay:600ms] opacity-0">
        <h3 className="font-heading font-semibold text-foreground mb-4">Existing Startups for Reference</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {result.existingStartups.map((s) => (
            <div key={s.name} className="glass-card rounded-xl p-5">
              <Building2 className="h-4 w-4 text-primary mb-2" />
              <p className="text-sm font-medium text-foreground mb-1">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="glass-card rounded-xl p-6 animate-fade-in [animation-delay:650ms] opacity-0">
        <h3 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" /> Recommendations
        </h3>
        <ul className="space-y-3 mb-6">
          {result.recommendations.map((r, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium shrink-0 mt-0.5">
                {i + 1}
              </span>
              {r}
            </li>
          ))}
        </ul>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-primary text-primary-foreground font-medium text-sm shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
        >
          <FileText className="h-4 w-4" /> Download PDF Report
        </button>
      </div>

      {/* Back */}
      <div className="text-center pb-8">
        <Link to="/analyze" className="text-primary text-sm font-medium hover:underline inline-flex items-center gap-1">
          <ArrowRight className="h-4 w-4 rotate-180" /> Run Another Analysis
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
