import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Shield, TrendingUp } from "lucide-react";
import heroImg from "@/assets/hero-illustration.png";

const features = [
  { icon: BarChart3, title: "Revenue Projections", desc: "Get data-driven revenue and profit estimates for your startup idea." },
  { icon: Shield, title: "Risk Assessment", desc: "Comprehensive risk scoring across financial, market, and operational dimensions." },
  { icon: TrendingUp, title: "Growth Insights", desc: "SWOT analysis, recommendations, and alternative strategies to explore." },
];

const Index = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium mb-6">
              <Shield className="h-3.5 w-3.5" /> AI-Powered Risk Analysis
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Make Smarter{" "}
              <span className="text-primary">Startup</span>{" "}
              Decisions
            </h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-md leading-relaxed">
              Analyze your startup idea in seconds. Get risk scores, financial projections, and actionable insights to build with confidence.
            </p>
            <Link
              to="/analyze"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary text-primary-foreground font-medium text-sm shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
            >
              Start Analysis <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="animate-fade-in [animation-delay:200ms] opacity-0">
            <img src={heroImg} alt="Startup analytics dashboard" width={800} height={600} className="w-full max-w-lg mx-auto" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="glass-card rounded-xl p-6 hover:shadow-md transition-all hover:-translate-y-0.5 animate-fade-in opacity-0"
              style={{ animationDelay: `${300 + i * 100}ms` }}
            >
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
