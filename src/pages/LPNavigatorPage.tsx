import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Users, Search, Building2, Globe, DollarSign, ExternalLink } from "lucide-react";

type LP = {
  id: string;
  name: string;
  type: string;
  aum: string;
  location: string;
  focus: string[];
  description: string;
};

const lps: LP[] = [
  { id: "1", name: "CalPERS", type: "Pension Fund", aum: "$450B", location: "Sacramento, CA", focus: ["VC Funds", "Growth Equity"], description: "California Public Employees' Retirement System. Largest public pension in the US, allocating to top-tier venture funds." },
  { id: "2", name: "Yale Endowment", type: "University Endowment", aum: "$41B", location: "New Haven, CT", focus: ["Early-stage VC", "Biotech"], description: "Pioneer of the endowment model. Significant allocation to venture capital through the Yale Investments Office." },
  { id: "3", name: "Abu Dhabi Investment Authority", type: "Sovereign Wealth Fund", aum: "$790B", location: "Abu Dhabi, UAE", focus: ["Growth Equity", "Tech"], description: "One of the world's largest sovereign wealth funds with growing venture and growth equity allocations." },
  { id: "4", name: "Ontario Teachers'", type: "Pension Fund", aum: "$250B", location: "Toronto, Canada", focus: ["Late-stage VC", "Fintech"], description: "Canadian pension plan with a direct investment arm focused on technology and financial services." },
  { id: "5", name: "Horsley Bridge Partners", type: "Fund of Funds", aum: "$10B+", location: "San Francisco, CA", focus: ["Early-stage VC", "Growth"], description: "Premier fund-of-funds LP backing top-decile venture firms including Benchmark, Greylock, and Accel." },
  { id: "6", name: "Temasek Holdings", type: "Sovereign Wealth Fund", aum: "$380B", location: "Singapore", focus: ["Deep Tech", "AI", "Biotech"], description: "Singapore sovereign investor with significant direct and fund investments in technology." },
  { id: "7", name: "University of Texas (UTIMCO)", type: "University Endowment", aum: "$70B", location: "Austin, TX", focus: ["VC Funds", "Energy Tech"], description: "Manages endowment and operating funds for the UT System with strong venture allocation." },
  { id: "8", name: "British Patient Capital", type: "Government Fund", aum: "$3.5B", location: "London, UK", focus: ["UK-based VC", "Deep Tech"], description: "UK government-backed fund investing as LP in UK venture capital and growth funds." },
];

const types = ["All", "Pension Fund", "University Endowment", "Sovereign Wealth Fund", "Fund of Funds", "Government Fund"];

const LPNavigatorPage = () => {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const filtered = lps.filter((lp) => {
    const matchSearch = lp.name.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "All" || lp.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="gradient-surface py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">
            <Users className="mr-1.5 h-3.5 w-3.5" /> LP Navigator
          </Badge>
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Discover <span className="text-gradient">Limited Partners</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground sm:text-lg">
            Explore the LPs behind the world's top venture funds. Understand who funds the funders.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search LPs..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {types.map((t) => (
                <Button key={t} size="sm" variant={typeFilter === t ? "default" : "outline"} onClick={() => setTypeFilter(t)} className="rounded-full text-xs">
                  {t}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((lp, i) => (
              <motion.div
                key={lp.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary" className="text-[10px]">{lp.type}</Badge>
                </div>
                <h3 className="mb-1 font-heading text-sm font-semibold text-foreground sm:text-base">{lp.name}</h3>
                <div className="mb-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" /> {lp.aum} AUM</span>
                  <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> {lp.location}</span>
                </div>
                <p className="mb-3 text-xs text-muted-foreground leading-relaxed">{lp.description}</p>
                <div className="flex flex-wrap gap-1">
                  {lp.focus.map((f) => (
                    <Badge key={f} variant="outline" className="text-[10px]">{f}</Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LPNavigatorPage;
