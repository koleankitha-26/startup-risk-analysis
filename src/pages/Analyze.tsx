import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lightbulb, DollarSign, TrendingUp, Percent, Loader2 } from "lucide-react";
import { AnalysisInput, analyzeStartup } from "@/lib/analysis";

const industries = [
  { value: "technology", label: "Technology" },
  { value: "healthcare", label: "Healthcare" },
  { value: "fintech", label: "Fintech" },
  { value: "ecommerce", label: "E-Commerce" },
  { value: "education", label: "Education" },
  { value: "food", label: "Food & Beverage" },
  { value: "real_estate", label: "Real Estate" },
  { value: "sustainability", label: "Sustainability" },
];

const models = [
  { value: "saas", label: "SaaS" },
  { value: "marketplace", label: "Marketplace" },
  { value: "subscription", label: "Subscription" },
  { value: "freemium", label: "Freemium" },
  { value: "b2b", label: "B2B" },
  { value: "b2c", label: "B2C" },
  { value: "d2c", label: "D2C" },
];

const expOptions = ["beginner", "intermediate", "expert"];
const compOptions = ["low", "medium", "high"];

const Analyze = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<AnalysisInput>({
    idea: "",
    industry: "technology",
    businessModel: "saas",
    founderExperience: "intermediate",
    productComplexity: "medium",
    investment: 500000,
    monthlyExpenses: 100000,
  });

  const revenue = Math.round(form.monthlyExpenses * 2 * 1.8);
  const profit = revenue - form.monthlyExpenses;
  const roi = form.investment > 0 ? Math.round((profit / form.investment) * 100 * 12) : 0;

  const handleSubmit = () => {
    if (!form.idea.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const result = analyzeStartup(form);
      sessionStorage.setItem("analysis_result", JSON.stringify(result));
      sessionStorage.setItem("analysis_input", JSON.stringify(form));
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-10 animate-fade-in">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Analyze Your Startup</h1>
        <p className="text-muted-foreground">Fill in the details below to get a comprehensive risk analysis</p>
      </div>

      <div className="space-y-6 animate-fade-in [animation-delay:150ms] opacity-0">
        {/* Idea */}
        <div className="glass-card rounded-xl p-6">
          <label className="block text-sm font-medium text-foreground mb-2">Startup Idea</label>
          <textarea
            value={form.idea}
            onChange={(e) => setForm({ ...form, idea: e.target.value })}
            placeholder="Describe your startup idea in detail..."
            className="w-full h-28 bg-muted/50 rounded-lg border border-border/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none transition-colors"
          />
        </div>

        {/* Dropdowns */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card rounded-xl p-6">
            <label className="block text-sm font-medium text-foreground mb-2">Industry</label>
            <select
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
              className="w-full bg-muted/50 rounded-lg border border-border/50 px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors"
            >
              {industries.map((i) => <option key={i.value} value={i.value}>{i.label}</option>)}
            </select>
          </div>
          <div className="glass-card rounded-xl p-6">
            <label className="block text-sm font-medium text-foreground mb-2">Business Model</label>
            <select
              value={form.businessModel}
              onChange={(e) => setForm({ ...form, businessModel: e.target.value })}
              className="w-full bg-muted/50 rounded-lg border border-border/50 px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors"
            >
              {models.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>
          </div>
        </div>

        {/* Toggle buttons */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card rounded-xl p-6">
            <label className="block text-sm font-medium text-foreground mb-3">Founder Experience</label>
            <div className="flex gap-2">
              {expOptions.map((o) => (
                <button
                  key={o}
                  onClick={() => setForm({ ...form, founderExperience: o })}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium capitalize transition-all ${
                    form.founderExperience === o
                      ? "gradient-primary text-primary-foreground shadow-sm"
                      : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
          <div className="glass-card rounded-xl p-6">
            <label className="block text-sm font-medium text-foreground mb-3">Product Complexity</label>
            <div className="flex gap-2">
              {compOptions.map((o) => (
                <button
                  key={o}
                  onClick={() => setForm({ ...form, productComplexity: o })}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium capitalize transition-all ${
                    form.productComplexity === o
                      ? "gradient-primary text-primary-foreground shadow-sm"
                      : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sliders */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card rounded-xl p-6">
            <label className="block text-sm font-medium text-foreground mb-1">Estimated Investment</label>
            <p className="text-xs text-muted-foreground mb-3">₹{form.investment.toLocaleString()}</p>
            <input
              type="range"
              min={50000}
              max={5000000}
              step={50000}
              value={form.investment}
              onChange={(e) => setForm({ ...form, investment: +e.target.value })}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>₹50K</span><span>₹50L</span>
            </div>
          </div>
          <div className="glass-card rounded-xl p-6">
            <label className="block text-sm font-medium text-foreground mb-1">Monthly Expenses</label>
            <p className="text-xs text-muted-foreground mb-3">₹{form.monthlyExpenses.toLocaleString()}</p>
            <input
              type="range"
              min={10000}
              max={1000000}
              step={10000}
              value={form.monthlyExpenses}
              onChange={(e) => setForm({ ...form, monthlyExpenses: +e.target.value })}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>₹10K</span><span>₹10L</span>
            </div>
          </div>
        </div>

        {/* Live metrics */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Est. Revenue", value: `₹${revenue.toLocaleString()}`, icon: DollarSign, color: "text-primary" },
            { label: "Est. Profit", value: `₹${profit.toLocaleString()}`, icon: TrendingUp, color: profit >= 0 ? "text-success" : "text-destructive" },
            { label: "Est. ROI", value: `${roi}%`, icon: Percent, color: roi >= 0 ? "text-success" : "text-destructive" },
          ].map((m) => (
            <div key={m.label} className="glass-card rounded-xl p-4 text-center">
              <m.icon className={`h-5 w-5 mx-auto mb-2 ${m.color}`} />
              <p className="text-xs text-muted-foreground mb-1">{m.label}</p>
              <p className={`font-semibold text-sm ${m.color}`}>{m.value}</p>
            </div>
          ))}
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading || !form.idea.trim()}
          className="w-full py-3.5 rounded-xl gradient-primary text-primary-foreground font-medium text-sm shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Analyzing...
            </>
          ) : (
            <>
              <Lightbulb className="h-4 w-4" /> Analyze Startup
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Analyze;
