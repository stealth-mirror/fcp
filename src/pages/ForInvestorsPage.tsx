import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Search, ArrowRight, ChevronDown, Trophy, Rocket, Handshake,
  Eye, Clock, Filter, X, Sparkles, MessageSquare, Shield,
  TrendingUp, Zap, Users, BarChart3, Target, Bell,
  CheckCircle2, Globe, Briefcase, LineChart, Lock, Star,
  ArrowUpRight, CircleDollarSign, Layers, BadgeCheck,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// --- Data ---
const companyStages = [
  "1. Idea or Patent",
  "2. Prototype",
  "3. Early Revenue",
  "4. Scaling",
  "5. Growth",
  "6. Pre-IPO",
];

const locations = [
  "USA", "UK", "Canada", "Germany", "India", "France", "Israel",
  "Singapore", "Brazil", "Netherlands", "Australia", "Japan",
  "UAE", "Nigeria", "Switzerland", "Sweden", "South Korea", "Spain",
];

type Signal = "exited_founder" | "funding_secured" | "supergrowth" | "patent";

type MockDeal = {
  id: string;
  industries: string[];
  location: string;
  stage: string;
  raising: string;
  sourcedTime: string;
  signals: Signal[];
};

const signalConfig: Record<Signal, { label: string; emoji: string }> = {
  exited_founder: { label: "Exited founder", emoji: "🏆" },
  funding_secured: { label: "Funding secured", emoji: "🤝" },
  supergrowth: { label: "Supergrowth", emoji: "🚀" },
  patent: { label: "Core patent", emoji: "📜" },
};

const mockDeals: MockDeal[] = [
  { id: "md1", industries: ["SaaS", "AI"], location: "USA", stage: "Early Revenue", raising: "$3M", sourcedTime: "yesterday", signals: [] },
  { id: "md2", industries: ["SaaS", "Proptech"], location: "USA", stage: "Pre-revenue", raising: "$500K", sourcedTime: "yesterday", signals: [] },
  { id: "md3", industries: ["Developer Tools", "AI"], location: "USA", stage: "Pre-revenue", raising: "$3M", sourcedTime: "yesterday", signals: [] },
  { id: "md4", industries: ["SaaS", "Mobile"], location: "Canada", stage: "Pre-revenue", raising: "$1M", sourcedTime: "yesterday", signals: [] },
  { id: "md5", industries: ["AI", "Healthtech"], location: "Canada", stage: "Early Revenue", raising: "$3M", sourcedTime: "yesterday", signals: ["supergrowth"] },
  { id: "md6", industries: ["Social Impact", "Entertainment"], location: "UK", stage: "Early Revenue", raising: "$9M", sourcedTime: "yesterday", signals: ["exited_founder"] },
  { id: "md7", industries: ["AI", "SaaS"], location: "USA", stage: "Pre-revenue", raising: "$10M", sourcedTime: "yesterday", signals: ["exited_founder"] },
  { id: "md8", industries: ["AI", "Govtech"], location: "USA", stage: "Early Revenue", raising: "$6M", sourcedTime: "yesterday", signals: ["supergrowth"] },
  { id: "md9", industries: ["AI", "Legaltech"], location: "USA", stage: "Pre-product", raising: "$250K", sourcedTime: "yesterday", signals: [] },
  { id: "md10", industries: ["SaaS", "AI"], location: "USA", stage: "Pre-revenue", raising: "$2M", sourcedTime: "yesterday", signals: ["funding_secured"] },
  { id: "md11", industries: ["AI", "IoT"], location: "UK", stage: "Early Revenue", raising: "$1M", sourcedTime: "yesterday", signals: ["supergrowth"] },
  { id: "md12", industries: ["Edtech", "B2C"], location: "India", stage: "Early Revenue", raising: "$200K", sourcedTime: "yesterday", signals: ["supergrowth"] },
  { id: "md13", industries: ["Healthtech", "Future of Work"], location: "USA", stage: "Early Revenue", raising: "$5M", sourcedTime: "yesterday", signals: ["funding_secured"] },
  { id: "md14", industries: ["Fintech", "SaaS"], location: "Ireland", stage: "Pre-product", raising: "$2M", sourcedTime: "yesterday", signals: ["exited_founder"] },
  { id: "md15", industries: ["AI", "Edtech"], location: "USA", stage: "Pre-revenue", raising: "$3M", sourcedTime: "yesterday", signals: [] },
  { id: "md16", industries: ["Sustainability", "Social Impact"], location: "Cameroon", stage: "Scaling", raising: "$1M", sourcedTime: "yesterday", signals: [] },
  { id: "md17", industries: ["Marketplace", "B2B"], location: "Canada", stage: "Early Revenue", raising: "$5M", sourcedTime: "yesterday", signals: ["patent"] },
  { id: "md18", industries: ["E-commerce", "Retail"], location: "Mexico", stage: "Early Revenue", raising: "$150K", sourcedTime: "yesterday", signals: ["supergrowth"] },
  { id: "md19", industries: ["Fintech", "SaaS"], location: "UK", stage: "Pre-revenue", raising: "$500K", sourcedTime: "yesterday", signals: [] },
  { id: "md20", industries: ["Web3", "Crypto"], location: "UAE", stage: "Early Revenue", raising: "$3M", sourcedTime: "yesterday", signals: ["funding_secured", "patent"] },
  { id: "md21", industries: ["Medtech", "Healthtech"], location: "Switzerland", stage: "Scaling", raising: "$10M", sourcedTime: "yesterday", signals: ["exited_founder", "funding_secured"] },
  { id: "md22", industries: ["AI", "Cybersecurity"], location: "Germany", stage: "Early Revenue", raising: "$2M", sourcedTime: "yesterday", signals: [] },
  { id: "md23", industries: ["AI", "Salestech"], location: "USA", stage: "Early Revenue", raising: "$2M", sourcedTime: "yesterday", signals: ["supergrowth"] },
  { id: "md24", industries: ["Gaming", "Media"], location: "USA", stage: "Pre-revenue", raising: "$2M", sourcedTime: "yesterday", signals: [] },
];

const howItWorks = [
  { icon: Target, title: "Hunt top deals", description: "Access the absolute best out of 1,000+ deals per month, curated by signal and thesis." },
  { icon: Zap, title: "Source effortlessly", description: "Directly access the founders — no middleman. Decline any deal in 1 click and never get spammed." },
  { icon: TrendingUp, title: "Lead the way", description: "Be active on FundBridge, get recognized by founders & LPs, make VC a better place." },
];

const testimonials = [
  { name: "Alex M.", role: "Serial investor", text: "More than half the deck submissions for my syndicate came from FundBridge — a suite of amazing free tools for founders and VCs." },
  { name: "Gabby C.", role: "Principal, Horizon Capital", text: "The resource I share most often is FundBridge. It's the best tool out there for searching for potential deals by stage, thesis, etc." },
  { name: "Leo R.", role: "Partner, Form Ventures", text: "We've had some really well-targeted inbound via FundBridge! Quality of deal flow is noticeably higher." },
  { name: "Iyanna H.", role: "Associate, Moxxie Ventures", text: "I am obsessed with FundBridge! Thank you for building!" },
  { name: "Kenny B.", role: "Founder, CarKenny", text: "I started using FundBridge today to find mobility investors — game changer." },
  { name: "Christian L.", role: "Founder, Atlas Prime", text: "FundBridge is one of the best things that ever happened to me as a founder so far." },
];

const faqs = [
  { q: "What is FundBridge?", a: "FundBridge is a startup fundraising platform that helps investors discover top-tier deals and helps founders find the right investors. Search curated deals, manage your pipeline, and track engagement all in one place." },
  { q: "How does deal curation work?", a: "We review 1,000+ inbound deals monthly and surface the top 1% based on traction signals, founder quality, and market timing. Each deal is tagged with signals like Exited Founder, Supergrowth, and Funding Secured." },
  { q: "Is FundBridge free for investors?", a: "Yes, FundBridge is completely free for investors. You can browse deals, express interest, and connect with founders without paying a cent. Premium analytics and priority access are available for power users." },
  { q: "What stages of startups are available?", a: "We cover the full spectrum — from Idea/Patent stage through Pre-IPO. Most of our deal flow is concentrated in Pre-seed, Seed, and Series A, but we regularly feature later-stage opportunities as well." },
  { q: "How do I connect with founders?", a: "When you see a deal you like, click 'See details' to review the full profile. Express interest directly through the platform — founders receive your inquiry and can respond. No cold emails needed." },
  { q: "Can I filter deals by geography and industry?", a: "Absolutely. Use our filters for Company Stage, Company HQ, Round Size, and industry-specific search to narrow down deals that match your investment thesis perfectly." },
];

// --- Components ---

const FilterDropdown = ({
  label,
  options,
  selected,
  onToggle,
  hasSearch,
}: {
  label: string;
  options: string[];
  selected: string[];
  onToggle: (val: string) => void;
  hasSearch?: boolean;
}) => {
  const [filterSearch, setFilterSearch] = useState("");
  const filtered = hasSearch && filterSearch
    ? options.filter((o) => o.toLowerCase().includes(filterSearch.toLowerCase()))
    : options;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-white/90">
          {label}
          {selected.length > 0 && (
            <span className="ml-0.5 text-[10px] text-primary">({selected.length})</span>
          )}
          <ChevronDown className="h-3 w-3 text-black/60" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-64 border-white/10 bg-[hsl(228,15%,12%)] p-0 text-white" align="start" sideOffset={8}>
        {hasSearch && (
          <div className="border-b border-white/10 p-2">
            <div className="flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5">
              <span className="text-xs text-white/60">Search</span>
              <input
                value={filterSearch}
                onChange={(e) => setFilterSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
              />
              {filterSearch && (
                <button onClick={() => setFilterSearch("")} className="text-white/50 hover:text-white">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
        <div className="max-h-64 overflow-y-auto p-1.5">
          {filtered.map((opt) => (
            <button
              key={opt}
              onClick={() => onToggle(opt)}
              className={`flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-sm transition-colors ${
                selected.includes(opt) ? "text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-sm border text-[9px] ${
                selected.includes(opt) ? "border-primary bg-primary text-primary-foreground" : "border-white/30"
              }`}>
                {selected.includes(opt) && "✓"}
              </span>
              {opt}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

const DealRow = ({ deal }: { deal: MockDeal }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="group flex items-center justify-between border-b border-white/[0.05] px-5 py-5 transition-colors hover:bg-white/[0.02] sm:px-8"
  >
    <div className="min-w-0 flex-1">
      <p className="text-sm font-medium text-primary sm:text-[15px]">
        {deal.industries.join(", ")} - {deal.location} - {deal.stage} - Raising {deal.raising}
      </p>
      <p className="mt-1 text-xs text-white/90">Sourced {deal.sourcedTime}</p>
      {deal.signals.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {deal.signals.map((s) => (
            <span key={s} className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white">
              {signalConfig[s].label} {signalConfig[s].emoji}
            </span>
          ))}
        </div>
      )}
    </div>
    <Link
      to="/deal-room"
      className="ml-4 shrink-0 rounded-md bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition-all hover:bg-primary/90 sm:text-sm"
    >
      ⫶ See details
    </Link>
  </motion.div>
);

// --- Page ---

const ForInvestorsPage = () => {
  const [search, setSearch] = useState("");
  const [selectedStages, setSelectedStages] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [roundMin, setRoundMin] = useState("");
  const [roundMax, setRoundMax] = useState("");
  const [activeSignals, setActiveSignals] = useState<Signal[]>([]);
  const [visibleDeals, setVisibleDeals] = useState(12);

  const toggleArray = <T,>(arr: T[], val: T) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  const filteredDeals = useMemo(() => {
    return mockDeals.filter((d) => {
      if (search && !d.industries.some((i) => i.toLowerCase().includes(search.toLowerCase())) && !d.location.toLowerCase().includes(search.toLowerCase())) return false;
      if (selectedStages.length && !selectedStages.some((s) => d.stage.toLowerCase().includes(s.split(". ")[1]?.toLowerCase() || ""))) return false;
      if (selectedLocations.length && !selectedLocations.includes(d.location)) return false;
      if (activeSignals.length && !activeSignals.some((s) => d.signals.includes(s))) return false;
      return true;
    });
  }, [search, selectedStages, selectedLocations, activeSignals]);

  const hasFilters = search || selectedStages.length || selectedLocations.length || roundMin || roundMax || activeSignals.length;

  const clearFilters = () => {
    setSearch("");
    setSelectedStages([]);
    setSelectedLocations([]);
    setRoundMin("");
    setRoundMax("");
    setActiveSignals([]);
  };

  return (
    <div className="min-h-screen bg-[hsl(228,15%,7%)]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pb-0 pt-16 sm:pt-24 md:pt-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />
        </div>

        <div className="container relative mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {"Access top 1% deals.".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.1 + i * 0.025,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{ whiteSpace: char === " " ? "pre" : undefined }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
          >
            <motion.span
              className="inline-block bg-gradient-to-r from-white via-primary to-white bg-[length:200%_100%] bg-clip-text text-transparent"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              Before they close.
            </motion.span>
          </motion.h2>
        </div>
      </section>

      {/* Filters + Deal List */}
      <section className="relative pb-8 pt-10 sm:pt-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.025] shadow-2xl"
          >
            {/* Filter bar */}
            <div className="flex flex-wrap items-center gap-1 border-b border-white/[0.06] px-4 py-2 sm:px-6">
              <FilterDropdown
                label="Company stage"
                options={companyStages}
                selected={selectedStages}
                onToggle={(v) => setSelectedStages((p) => toggleArray(p, v))}
              />
              <FilterDropdown
                label="Company HQ"
                options={locations}
                selected={selectedLocations}
                onToggle={(v) => setSelectedLocations((p) => toggleArray(p, v))}
                hasSearch
              />

              {/* Round size */}
              <Popover>
                <PopoverTrigger asChild>
                  <button className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-white/90">
                    Round size
                    {(roundMin || roundMax) && (
                      <span className="ml-0.5 text-[10px] text-primary">✓</span>
                    )}
                    <ChevronDown className="h-3 w-3 text-black/60" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-48 border-white/10 bg-[hsl(228,15%,12%)] p-3 text-white" align="start" sideOffset={8}>
                  <div className="space-y-3">
                    <div>
                      <label className="mb-1 block text-[11px] text-white/60">min.</label>
                      <input
                        type="text"
                        placeholder="$1,000,000"
                        value={roundMin}
                        onChange={(e) => setRoundMin(e.target.value)}
                        className="w-full rounded border border-white/10 bg-white/5 px-2.5 py-1.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] text-white/60">max.</label>
                      <input
                        type="text"
                        placeholder="$10,000,000"
                        value={roundMax}
                        onChange={(e) => setRoundMax(e.target.value)}
                        className="w-full rounded border border-white/10 bg-white/5 px-2.5 py-1.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/20"
                      />
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              {hasFilters && (
                <button onClick={clearFilters} className="ml-2 text-xs text-primary/80 underline underline-offset-2 hover:text-primary">
                  Clear filters
                </button>
              )}
            </div>

            {/* Search input + Signal badges */}
            <div className="border-b border-white/[0.06] px-4 py-4 sm:px-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3">
                <Input
                  placeholder="SaaS, fintech, marketplace..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-10 flex-1 border-white/10 bg-white/[0.04] text-sm text-white placeholder:text-white/40 focus-visible:ring-primary/30 sm:max-w-[280px]"
                />
                <div className="flex flex-1 flex-wrap items-center gap-2">
                  {(["exited_founder", "funding_secured", "supergrowth"] as Signal[]).map((key) => (
                    <button
                      key={key}
                      onClick={() => setActiveSignals((p) => toggleArray(p, key))}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition-all sm:flex-none sm:px-4 ${
                        activeSignals.includes(key)
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-white/10 bg-white/[0.04] text-white/70 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {signalConfig[key].emoji} {signalConfig[key].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search button */}
              <div className="mt-4 flex items-center justify-center">
                <button className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20">
                  <Search className="h-4 w-4" /> Search
                </button>
              </div>
            </div>

            {/* Deal count */}
            <div className="flex items-center justify-end px-5 py-2 sm:px-8">
              <p className="text-xs text-white/90">
                Showing {Math.min(visibleDeals, filteredDeals.length)} of {filteredDeals.length} deals
              </p>
            </div>

            {/* Deal rows */}
            <div>
              {filteredDeals.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <p className="text-sm font-medium text-white">No results found. Please broaden your search filters.</p>
                </div>
              ) : (
                <>
                  {filteredDeals.slice(0, visibleDeals).map((deal) => (
                    <DealRow key={deal.id} deal={deal} />
                  ))}
                  {visibleDeals < filteredDeals.length && (
                    <div className="flex justify-center border-t border-white/[0.06] py-4">
                      <Button
                        variant="ghost"
                        className="text-primary hover:text-primary/80"
                        onClick={() => setVisibleDeals((v) => v + 12)}
                      >
                        See more <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FREE FOREVER BANNER */}
      <section className="relative overflow-hidden py-10 sm:py-14">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-emerald-400/5 to-primary/10 p-8 sm:p-12"
          >
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20">
                <CircleDollarSign className="h-10 w-10 text-emerald-400" />
              </div>
              <div className="flex-1">
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400">
                  <BadgeCheck className="h-3.5 w-3.5" /> 100% FREE FOREVER
                </div>
                <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
                  No fees. No catch. No credit card required.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  FundBridge is completely free for investors — browse unlimited deals, connect with founders directly, 
                  track your pipeline, and manage your deal flow. Premium analytics are optional but never required.
                </p>
              </div>
              <Button size="lg" className="shrink-0 rounded-full bg-emerald-500 px-8 font-semibold text-white hover:bg-emerald-600" asChild>
                <Link to="/signup">Join free <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* LIVE PLATFORM STATS */}
      <section className="border-y border-white/[0.06] py-14 sm:py-20">
        <div className="container mx-auto px-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-10 text-center text-xs font-semibold uppercase tracking-widest text-white/50"
          >
            Platform metrics — updated in real time
          </motion.p>
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { value: "12,400+", label: "Deals sourced", icon: Layers },
              { value: "2,800+", label: "Active investors", icon: Users },
              { value: "68", label: "Countries covered", icon: Globe },
              { value: "$3.2B+", label: "Capital deployed", icon: TrendingUp },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <motion.p
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 200 }}
                  className="font-heading text-2xl font-extrabold text-white sm:text-3xl"
                >
                  {stat.value}
                </motion.p>
                <p className="mt-1 text-xs text-white/70 sm:text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof bar — scrolling marquee */}
      <section className="border-b border-white/[0.06] py-8 overflow-hidden">
        <div className="text-center mb-4">
          <p className="text-xs font-medium uppercase tracking-widest text-white/90">
            The world's gateway for startup funding
          </p>
        </div>
        <div className="relative">
          <div className="flex animate-[marquee_20s_linear_infinite] gap-12 whitespace-nowrap">
            {[...Array(2)].map((_, setIdx) => (
              <div key={setIdx} className="flex shrink-0 gap-12">
                {["TechCrunch", "Nasdaq", "Product Hunt", "Forbes", "Bloomberg", "Y Combinator", "AngelList", "Crunchbase"].map((name) => (
                  <span key={`${setIdx}-${name}`} className="font-heading text-base font-bold text-white/80 sm:text-lg">
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEAL SIGNAL INTELLIGENCE */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              AI-powered <span className="text-primary">deal signals</span>
            </h2>
            <p className="mt-3 text-sm text-white/80 sm:text-base">
              We don't just list deals — we surface the ones worth your time with proprietary intelligence signals.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { emoji: "🏆", title: "Exited Founder", description: "Founders who've had a successful exit. 3.2× more likely to return capital.", color: "from-amber-500/20 to-amber-600/5", border: "border-amber-500/20" },
              { emoji: "🚀", title: "Supergrowth", description: "Revenue or user growth exceeding 200% QoQ. Early traction validated.", color: "from-orange-500/20 to-red-500/5", border: "border-orange-500/20" },
              { emoji: "🤝", title: "Funding Secured", description: "Lead investor committed. Round is closing fast — act now or miss out.", color: "from-emerald-500/20 to-emerald-600/5", border: "border-emerald-500/20" },
              { emoji: "📜", title: "Core Patent", description: "Defensible IP with granted or pending patents. Strong competitive moat.", color: "from-violet-500/20 to-purple-600/5", border: "border-violet-500/20" },
            ].map((signal, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`rounded-2xl border ${signal.border} bg-gradient-to-b ${signal.color} p-6`}
              >
                <span className="text-3xl">{signal.emoji}</span>
                <h3 className="mt-3 font-heading text-base font-bold text-white">{signal.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80">{signal.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE: FundBridge vs Traditional */}
      <section className="border-y border-white/[0.06] py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Why investors choose <span className="text-primary">FundBridge</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/[0.06]"
          >
            <div className="grid grid-cols-3 border-b border-white/[0.06] bg-white/[0.04]">
              <div className="p-4 text-xs font-semibold text-white/50">Feature</div>
              <div className="p-4 text-center text-xs font-bold text-primary">FundBridge</div>
              <div className="p-4 text-center text-xs font-semibold text-white/50">Traditional</div>
            </div>
            {[
              { feature: "Deal sourcing cost", fb: "Free", trad: "$2K-50K/yr" },
              { feature: "Signal-based curation", fb: "✓ AI-powered", trad: "✗ Manual" },
              { feature: "Direct founder access", fb: "✓ 1-click", trad: "✗ Gatekept" },
              { feature: "Global deal coverage", fb: "✓ 68 countries", trad: "✗ Regional" },
              { feature: "Pipeline management", fb: "✓ Built-in", trad: "✗ Spreadsheets" },
              { feature: "Response time", fb: "< 24 hours", trad: "1-3 weeks" },
              { feature: "Deal flow volume", fb: "1,000+/month", trad: "20-50/month" },
            ].map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="grid grid-cols-3 border-b border-white/[0.04] transition-colors hover:bg-white/[0.02]"
              >
                <div className="p-4 text-xs text-white/80 sm:text-sm">{row.feature}</div>
                <div className="flex items-center justify-center p-4 text-xs font-semibold text-emerald-400 sm:text-sm">{row.fb}</div>
                <div className="flex items-center justify-center p-4 text-xs text-white/40 sm:text-sm">{row.trad}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* INVESTOR DASHBOARD PREVIEW */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Your personal <span className="text-primary">deal command center</span>
            </h2>
            <p className="mt-3 text-sm text-white/80 sm:text-base">
              Everything you need to source, evaluate, and act — in one dashboard.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Bell, title: "Smart Alerts", desc: "Get notified when deals match your thesis. Never miss a hot round again.", tag: "Real-time" },
              { icon: LineChart, title: "Pipeline Tracker", desc: "Track every deal from sourced → reviewed → committed. Full CRM built in.", tag: "Organized" },
              { icon: Briefcase, title: "Portfolio Analytics", desc: "Monitor your portfolio companies' growth metrics alongside new deal flow.", tag: "Insights" },
              { icon: Lock, title: "Private Deal Room", desc: "Share deal memos with co-investors in encrypted, invite-only rooms.", tag: "Secure" },
              { icon: Star, title: "Saved Searches", desc: "Save your filters and get weekly digest emails of matching new deals.", tag: "Automated" },
              { icon: MessageSquare, title: "Founder Chat", desc: "Message founders directly. Schedule calls. Request data rooms — all in-app.", tag: "Connected" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all hover:border-primary/20 hover:bg-white/[0.04]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-white/60">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="font-heading text-base font-bold text-white">{feature.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTOR TYPES */}
      <section className="border-y border-white/[0.06] py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Built for every type of investor
            </h2>
          </motion.div>

          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "🏛️", title: "VC Firms", desc: "Source proprietary deal flow at scale. Integrate with your existing workflow." },
              { icon: "👤", title: "Angel Investors", desc: "Find early-stage gems before they hit mainstream radar. Invest from $5K." },
              { icon: "🏢", title: "Family Offices", desc: "Diversify into venture with curated, institutional-grade opportunities." },
              { icon: "🤝", title: "Syndicates", desc: "Pool capital efficiently. Share deals with your network in private rooms." },
              { icon: "🏦", title: "Corporate VCs", desc: "Discover strategic investments aligned with your corporate innovation thesis." },
              { icon: "🌍", title: "LPs & Fund-of-Funds", desc: "Monitor the ecosystem. Track emerging managers and breakout companies." },
            ].map((type, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 text-center transition-all hover:border-white/10 hover:bg-white/[0.04]"
              >
                <span className="text-3xl">{type.icon}</span>
                <h3 className="mt-3 font-heading text-base font-bold text-white">{type.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/70">{type.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center font-heading text-2xl font-bold text-white sm:text-3xl md:text-4xl"
          >
            How it works for investors
          </motion.h2>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            {howItWorks.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-heading text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-white/90">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-white/[0.06] py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Why Founders & Investors Trust <span className="text-primary">FundBridge</span>
            </h2>
            <p className="mt-2 text-sm text-white/90">Don't take our word for it, see what people say</p>
          </motion.div>

          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5"
              >
                <p className="mb-3 text-sm leading-relaxed text-white/90">"{t.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{t.name}</p>
                    <p className="text-[11px] text-white/90">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link to="/wall-of-love" className="text-sm text-primary hover:underline">
              More testimonials on our Wall of Love →
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA — Join Free */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
        </div>
        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-4 py-1.5 text-sm font-bold text-emerald-400">
              <BadgeCheck className="h-4 w-4" /> Always free for investors
            </div>
            <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
              Stop missing great deals.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-white/80">
              Join 2,800+ investors sourcing the best startups on FundBridge — completely free, no strings attached.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <Button
                size="lg"
                className="w-full rounded-full bg-primary px-10 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 sm:w-auto"
                asChild
              >
                <Link to="/signup">
                  Create free account <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="w-full rounded-full border border-white/10 px-8 text-base text-white hover:bg-white/5 sm:w-auto"
                asChild
              >
                <Link to="/deal-room">
                  Browse deals first <Eye className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-white/50">No credit card • No commitment • Instant access</p>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-white/[0.06] py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center font-heading text-2xl font-bold text-white sm:text-3xl"
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="space-y-2">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-5 data-[state=open]:bg-white/[0.04]"
                >
                  <AccordionTrigger className="py-4 text-left text-sm font-semibold text-white hover:text-white hover:no-underline sm:text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-white/90">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForInvestorsPage;
