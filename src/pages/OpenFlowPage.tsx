import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, ChevronDown, TrendingUp, Rocket, Award, Zap, Eye } from "lucide-react";

type Deal = {
  id: string;
  description: string;
  date: string;
  tags: string[];
  stage: string;
  country: string;
  roundSize: string;
};

const deals: Deal[] = [
  { id: "1", description: "SaaS, AI - USA - Early revenue - Raising $3M", date: "Sourced yesterday", tags: [], stage: "3. Early Revenue", country: "USA", roundSize: "$1M-$5M" },
  { id: "2", description: "SaaS, Proptech - USA - Pre-revenue - Raising $500k", date: "Sourced yesterday", tags: [], stage: "2. Prototype", country: "USA", roundSize: "<$1M" },
  { id: "3", description: "Developer Tools, AI - USA - Pre-revenue - Raising $3M", date: "Sourced yesterday", tags: [], stage: "2. Prototype", country: "USA", roundSize: "$1M-$5M" },
  { id: "4", description: "SaaS, Mobile - Canada - Pre-revenue - Raising $1M", date: "Sourced yesterday", tags: [], stage: "2. Prototype", country: "Canada", roundSize: "<$1M" },
  { id: "5", description: "AI, Healthtech - Canada - Early revenue - Raising $3M", date: "Sourced yesterday", tags: ["+40% revenue MoM 🚀"], stage: "3. Early Revenue", country: "Canada", roundSize: "$1M-$5M" },
  { id: "6", description: "Fintech, B2B - UK - Scaling - Raising $8M", date: "Sourced 2 days ago", tags: ["Exited founder 🏆"], stage: "4. Scaling", country: "UK", roundSize: "$5M-$10M" },
  { id: "7", description: "Cleantech, Hardware - Germany - Prototype - Raising $2M", date: "Sourced 2 days ago", tags: [], stage: "2. Prototype", country: "Germany", roundSize: "$1M-$5M" },
  { id: "8", description: "Marketplace, Social - Brazil - Early revenue - Raising $1.5M", date: "Sourced 2 days ago", tags: ["Supergrowth 💎"], stage: "3. Early Revenue", country: "Brazil", roundSize: "$1M-$5M" },
  { id: "9", description: "Edtech, AI - India - Scaling - Raising $5M", date: "Sourced 3 days ago", tags: ["Funding secured 🎯"], stage: "4. Scaling", country: "India", roundSize: "$1M-$5M" },
  { id: "10", description: "Biotech, Deeptech - France - Prototype - Raising $4M", date: "Sourced 3 days ago", tags: [], stage: "2. Prototype", country: "France", roundSize: "$1M-$5M" },
  { id: "11", description: "SaaS, Cybersecurity - Israel - Scaling - Raising $12M", date: "Sourced 4 days ago", tags: ["Exited founder 🏆"], stage: "4. Scaling", country: "Israel", roundSize: "$10M+" },
  { id: "12", description: "Consumer, D2C - USA - Early revenue - Raising $800k", date: "Sourced 4 days ago", tags: [], stage: "3. Early Revenue", country: "USA", roundSize: "<$1M" },
  { id: "13", description: "AI, Enterprise - USA - Growth - Raising $20M", date: "Sourced 5 days ago", tags: ["Supergrowth 💎", "+60% revenue MoM 🚀"], stage: "5. Growth", country: "USA", roundSize: "$10M+" },
  { id: "14", description: "Agritech, Climate - Kenya - Prototype - Raising $500k", date: "Sourced 5 days ago", tags: [], stage: "2. Prototype", country: "Kenya", roundSize: "<$1M" },
  { id: "15", description: "SaaS, HR Tech - Australia - Early revenue - Raising $2M", date: "Sourced 6 days ago", tags: [], stage: "3. Early Revenue", country: "Australia", roundSize: "$1M-$5M" },
];

const stages = ["All", "1. Idea or Patent", "2. Prototype", "3. Early Revenue", "4. Scaling", "5. Growth", "6. Pre-IPO"];
const roundSizes = ["All", "<$1M", "$1M-$5M", "$5M-$10M", "$10M+"];

const OpenFlowPage = () => {
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");
  const [roundFilter, setRoundFilter] = useState("All");
  const [showStage, setShowStage] = useState(false);
  const [showRound, setShowRound] = useState(false);
  const [highlightFilter, setHighlightFilter] = useState<string | null>(null);

  const filtered = deals.filter((d) => {
    const matchSearch = d.description.toLowerCase().includes(search.toLowerCase());
    const matchStage = stageFilter === "All" || d.stage === stageFilter;
    const matchRound = roundFilter === "All" || d.roundSize === roundFilter;
    const matchHighlight = !highlightFilter ||
      (highlightFilter === "exited" && d.tags.some(t => t.includes("Exited"))) ||
      (highlightFilter === "funded" && d.tags.some(t => t.includes("Funding"))) ||
      (highlightFilter === "supergrowth" && d.tags.some(t => t.includes("Supergrowth")));
    return matchSearch && matchStage && matchRound && matchHighlight;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Startup Database for Deal Sourcing
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground sm:text-lg">
            Access top 1% rounds. Before they close.
          </p>
        </div>
      </section>

      <section className="pb-12 sm:pb-20">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {/* Stage dropdown */}
            <div className="relative">
              <Button variant="outline" size="sm" onClick={() => { setShowStage(!showStage); setShowRound(false); }} className="gap-1 text-xs">
                Company stage <ChevronDown className="h-3 w-3" />
              </Button>
              {showStage && (
                <div className="absolute left-0 top-full z-10 mt-1 w-48 rounded-lg border border-border bg-card p-1 shadow-lg">
                  {stages.map((s) => (
                    <button key={s} onClick={() => { setStageFilter(s); setShowStage(false); }}
                      className={`w-full rounded px-3 py-2 text-left text-xs hover:bg-secondary ${stageFilter === s ? "text-primary font-medium" : "text-foreground"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Round size dropdown */}
            <div className="relative">
              <Button variant="outline" size="sm" onClick={() => { setShowRound(!showRound); setShowStage(false); }} className="gap-1 text-xs">
                Round size <ChevronDown className="h-3 w-3" />
              </Button>
              {showRound && (
                <div className="absolute left-0 top-full z-10 mt-1 w-36 rounded-lg border border-border bg-card p-1 shadow-lg">
                  {roundSizes.map((r) => (
                    <button key={r} onClick={() => { setRoundFilter(r); setShowRound(false); }}
                      className={`w-full rounded px-3 py-2 text-left text-xs hover:bg-secondary ${roundFilter === r ? "text-primary font-medium" : "text-foreground"}`}>
                      {r}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {(stageFilter !== "All" || roundFilter !== "All" || highlightFilter) && (
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground" onClick={() => { setStageFilter("All"); setRoundFilter("All"); setHighlightFilter(null); }}>
                Clear filters
              </Button>
            )}
          </div>

          {/* Search + highlight badges */}
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="SaaS, fintech, marketplace..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setHighlightFilter(highlightFilter === "exited" ? null : "exited")}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${highlightFilter === "exited" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-secondary"}`}>
                <Award className="h-3.5 w-3.5" /> Exited founder
              </button>
              <button onClick={() => setHighlightFilter(highlightFilter === "funded" ? null : "funded")}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${highlightFilter === "funded" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-secondary"}`}>
                <Rocket className="h-3.5 w-3.5" /> Funding secured
              </button>
              <button onClick={() => setHighlightFilter(highlightFilter === "supergrowth" ? null : "supergrowth")}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${highlightFilter === "supergrowth" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-secondary"}`}>
                <Zap className="h-3.5 w-3.5" /> Supergrowth
              </button>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between">
            <Button variant="hero" size="sm" className="rounded-full">
              <Search className="mr-1 h-3.5 w-3.5" /> Search
            </Button>
            <span className="text-sm text-muted-foreground">{filtered.length} deals</span>
          </div>

          {/* Deal list */}
          <div className="space-y-0 divide-y divide-border rounded-xl border border-border bg-card">
            {filtered.map((deal, i) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.03, 0.3) }}
                className="flex items-center justify-between p-4 transition-colors hover:bg-secondary/30"
              >
                <div>
                  <p className="text-sm font-medium text-primary">{deal.description}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{deal.date}</p>
                  {deal.tags.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {deal.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-[10px]">{tag}</Badge>
                      ))}
                    </div>
                  )}
                </div>
                <Button size="sm" variant="hero" className="shrink-0 rounded-full text-xs">
                  <Eye className="mr-1 h-3 w-3" /> See details
                </Button>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="py-12 text-center text-muted-foreground">No deals match your filters.</p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OpenFlowPage;
