import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, X, ChevronDown, Users, Building2,
  BookOpen, ArrowRight, Globe, Briefcase, CheckCircle, Layers,
  Filter, SlidersHorizontal,
} from "lucide-react";
import {
  vcFunds, vcInvestors, curatedSheets,
  VC_INDUSTRIES, VC_STAGES, VC_CHECK_SIZES, VC_GEOGRAPHIES,
  type VCFund, type VCInvestor, type CuratedSheet,
} from "@/data/vcsheet";
import {
  ALL_STAGES, ALL_LEAD_FOLLOW, ALL_CHECK_SIZES, ALL_HARDWARE_SOFTWARE,
  ALL_INDUSTRIES, ALL_GEOGRAPHIES,
  type Stage, type LeadFollow, type HardwareSoftware,
} from "@/data/investors";
import { FindIntroModal } from "@/components/investors/FindIntroModal";

type Tab = "funds" | "investors" | "sheets";
type SheetCategory = "all" | "sector" | "stage" | "geography" | "misc";

/* ── Reusable sidebar select filter ── */
const SidebarFilter = ({
  label,
  value,
  options,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  placeholder: string;
}) => (
  <div className="space-y-1.5">
    <label className="text-xs font-semibold text-foreground">{label}</label>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-lg border border-border bg-card px-3 py-2 pr-8 text-xs text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
    </div>
  </div>
);

const InvestorsPage = () => {
  const [activeTab, setActiveTab] = useState<Tab>("funds");
  const [query, setQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  /* ── Find Intro Modal state ── */
  const [introModalOpen, setIntroModalOpen] = useState(false);
  const [selectedFund, setSelectedFund] = useState<VCFund | null>(null);

  const handleFindIntro = (fund: VCFund) => {
    setSelectedFund(fund);
    setIntroModalOpen(true);
  };

  /* ── Sidebar filter values (single-select dropdowns like findfunding.vc) ── */
  const [filterStage, setFilterStage] = useState("");
  const [filterAlsoEnter, setFilterAlsoEnter] = useState("");
  const [filterLeadFollow, setFilterLeadFollow] = useState("");
  const [filterCheckSize, setFilterCheckSize] = useState("");
  const [filterHwSw, setFilterHwSw] = useState("");
  const [filterIndustry, setFilterIndustry] = useState("");
  const [filterGeography, setFilterGeography] = useState("");

  // Sheet filters
  const [sheetCategory, setSheetCategory] = useState<SheetCategory>("all");
  const [sheetType, setSheetType] = useState<"all" | "funds" | "investors">("all");

  const clearAllFilters = () => {
    setQuery("");
    setFilterStage("");
    setFilterAlsoEnter("");
    setFilterLeadFollow("");
    setFilterCheckSize("");
    setFilterHwSw("");
    setFilterIndustry("");
    setFilterGeography("");
    setSheetCategory("all");
    setSheetType("all");
  };

  const activeFilterCount = [filterStage, filterAlsoEnter, filterLeadFollow, filterCheckSize, filterHwSw, filterIndustry, filterGeography].filter(Boolean).length;

  /* ── Filtered data ── */
  const filteredFunds = useMemo(() => {
    return vcFunds.filter((f) => {
      const q = query.toLowerCase();
      const matchQ = !q || f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q) || f.industries.some(i => i.toLowerCase().includes(q));
      const matchStage = !filterStage || f.stages.some(s => s === filterStage);
      const matchInd = !filterIndustry || f.industries.includes(filterIndustry);
      const matchCheck = !filterCheckSize || f.avgCheck === filterCheckSize;
      const matchGeo = !filterGeography || f.geography === filterGeography;
      const matchLeads = !filterLeadFollow || (filterLeadFollow === "Lead" ? f.leadsRounds : !f.leadsRounds);
      return matchQ && matchStage && matchInd && matchCheck && matchGeo && matchLeads;
    });
  }, [query, filterStage, filterIndustry, filterCheckSize, filterGeography, filterLeadFollow]);

  const filteredInvestors = useMemo(() => {
    return vcInvestors.filter((inv) => {
      const q = query.toLowerCase();
      const matchQ = !q || inv.name.toLowerCase().includes(q) || inv.fund.toLowerCase().includes(q) || inv.sectors.some(s => s.toLowerCase().includes(q));
      const matchInd = !filterIndustry || inv.sectors.includes(filterIndustry);
      const matchGeo = !filterGeography || inv.geography === filterGeography;
      return matchQ && matchInd && matchGeo;
    });
  }, [query, filterIndustry, filterGeography]);

  const filteredSheets = useMemo(() => {
    return curatedSheets.filter((s) => {
      const q = query.toLowerCase();
      const matchQ = !q || s.title.toLowerCase().includes(q);
      const matchCat = sheetCategory === "all" || s.category === sheetCategory;
      const matchType = sheetType === "all" || s.type === sheetType;
      return matchQ && matchCat && matchType;
    });
  }, [query, sheetCategory, sheetType]);

  /* ── Sidebar content (shared between desktop sticky & mobile drawer) ── */
  const SidebarFilters = () => (
    <div className="space-y-5">
      <SidebarFilter
        label="primary stage focus"
        value={filterStage}
        options={ALL_STAGES}
        onChange={setFilterStage}
        placeholder="primary stage focus"
      />
      <SidebarFilter
        label="can also enter at"
        value={filterAlsoEnter}
        options={ALL_STAGES}
        onChange={setFilterAlsoEnter}
        placeholder="can also enter at"
      />
      <SidebarFilter
        label="do they lead / follow"
        value={filterLeadFollow}
        options={ALL_LEAD_FOLLOW}
        onChange={setFilterLeadFollow}
        placeholder="do they lead / follow"
      />
      <SidebarFilter
        label="initial check size"
        value={filterCheckSize}
        options={ALL_CHECK_SIZES}
        onChange={setFilterCheckSize}
        placeholder="initial check size"
      />
      <SidebarFilter
        label="hardware / software"
        value={filterHwSw}
        options={ALL_HARDWARE_SOFTWARE}
        onChange={setFilterHwSw}
        placeholder="hardware / software"
      />
      <SidebarFilter
        label="investment focus"
        value={filterIndustry}
        options={ALL_INDUSTRIES}
        onChange={setFilterIndustry}
        placeholder="investment focus"
      />
      <SidebarFilter
        label="geography"
        value={filterGeography}
        options={ALL_GEOGRAPHIES}
        onChange={setFilterGeography}
        placeholder="geography"
      />

      {activeFilterCount > 0 && (
        <Button variant="ghost" size="sm" onClick={clearAllFilters} className="w-full text-destructive text-xs">
          <X className="mr-1 h-3 w-3" /> Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero py-12 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="mb-4 font-heading text-3xl font-bold text-primary-foreground sm:text-4xl md:text-5xl lg:text-6xl">
              Where founders find<br className="hidden sm:block" /> their investors
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-base text-primary-foreground/80 sm:text-lg">
              Browse curated sheets of VC funds and investors.
            </p>

            <div className="mx-auto flex max-w-lg flex-wrap items-center justify-center gap-6 sm:gap-10">
              {[
                { value: "5,000+", label: "Top VC Investors" },
                { value: "1,000+", label: "Top VC Funds" },
                { value: "100+", label: "Curated Lists" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="text-center"
                >
                  <p className="font-heading text-2xl font-bold text-primary-foreground sm:text-3xl">{stat.value}</p>
                  <p className="text-xs text-primary-foreground/60 sm:text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-14 z-30 border-b border-border bg-card/95 backdrop-blur-lg sm:top-16">
        <div className="container mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2 sm:gap-2">
            {([
              { key: "funds" as Tab, icon: Building2, label: "Browse Funds", count: filteredFunds.length },
              { key: "investors" as Tab, icon: Users, label: "Browse Investors", count: filteredInvestors.length },
              { key: "sheets" as Tab, icon: BookOpen, label: "Browse Sectors", count: filteredSheets.length },
            ]).map((tab) => (
              <button
                key={tab.key}
                onClick={() => { setActiveTab(tab.key); setQuery(""); }}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-medium transition-all sm:px-4 sm:text-sm ${
                  activeTab === tab.key
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label.replace("Browse ", "")}</span>
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-[10px]">{tab.count}</Badge>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content area with sidebar */}
      <div className="container mx-auto px-4 py-6 sm:py-10">
        {/* Search bar (full width) */}
        <div className="mb-6 rounded-xl border border-border bg-card p-3 shadow-sm sm:rounded-2xl sm:p-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by firm..."
                className="border-0 bg-secondary pl-10 text-sm focus-visible:ring-1"
              />
              {query && (
                <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="h-4 w-4 text-muted-foreground" />
                </button>
              )}
            </div>

            {/* Mobile filter toggle */}
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            >
              <SlidersHorizontal className="mr-1 h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <Badge variant="default" className="ml-1 h-5 px-1.5 text-[10px]">{activeFilterCount}</Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Mobile filter drawer */}
        <AnimatePresence>
          {mobileFiltersOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-6 overflow-hidden rounded-xl border border-border bg-card p-4 shadow-sm lg:hidden"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-foreground">Filters</h3>
                <button onClick={() => setMobileFiltersOpen(false)}>
                  <X className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <SidebarFilter label="primary stage focus" value={filterStage} options={ALL_STAGES} onChange={setFilterStage} placeholder="primary stage focus" />
                <SidebarFilter label="can also enter at" value={filterAlsoEnter} options={ALL_STAGES} onChange={setFilterAlsoEnter} placeholder="can also enter at" />
                <SidebarFilter label="do they lead / follow" value={filterLeadFollow} options={ALL_LEAD_FOLLOW} onChange={setFilterLeadFollow} placeholder="do they lead / follow" />
                <SidebarFilter label="initial check size" value={filterCheckSize} options={ALL_CHECK_SIZES} onChange={setFilterCheckSize} placeholder="initial check size" />
                <SidebarFilter label="hardware / software" value={filterHwSw} options={ALL_HARDWARE_SOFTWARE} onChange={setFilterHwSw} placeholder="hardware / software" />
                <SidebarFilter label="investment focus" value={filterIndustry} options={ALL_INDUSTRIES} onChange={setFilterIndustry} placeholder="investment focus" />
                <SidebarFilter label="geography" value={filterGeography} options={ALL_GEOGRAPHIES} onChange={setFilterGeography} placeholder="geography" />
              </div>
              {activeFilterCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clearAllFilters} className="mt-3 w-full text-destructive text-xs">
                  <X className="mr-1 h-3 w-3" /> Clear all filters
                </Button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sidebar + Content grid */}
        <div className="flex gap-8">
          {/* Desktop sticky sidebar */}
          <aside className="hidden w-52 shrink-0 lg:block xl:w-56">
            <div className="sticky top-36">
              <SidebarFilters />
            </div>
          </aside>

          {/* Main content */}
          <div className="min-w-0 flex-1">
            {activeTab === "sheets" && (
              <div className="mb-4 flex flex-wrap gap-1.5">
                <div className="flex gap-1">
                  {(["all", "funds", "investors"] as const).map((t) => (
                    <Button key={t} size="sm" variant={sheetType === t ? "default" : "outline"} className="rounded-lg text-xs capitalize" onClick={() => setSheetType(t)}>
                      {t === "all" ? "All" : t}
                    </Button>
                  ))}
                </div>
                <div className="flex gap-1">
                  {(["all", "sector", "stage", "geography", "misc"] as const).map((c) => (
                    <Button key={c} size="sm" variant={sheetCategory === c ? "default" : "outline"} className="rounded-lg text-xs capitalize" onClick={() => setSheetCategory(c)}>
                      {c === "all" ? "All" : c}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              {activeTab === "funds" && (
                <motion.div key="funds" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  <p className="mb-4 text-sm text-muted-foreground">Showing {filteredFunds.length} funds</p>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredFunds.map((fund, i) => (
                      <motion.div
                        key={fund.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className="group rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-lg hover:shadow-primary/5 sm:rounded-2xl sm:p-5"
                      >
                        <div className="mb-3 flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary font-heading text-xs font-bold text-primary-foreground sm:h-12 sm:w-12 sm:text-sm">
                            {fund.logo}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="truncate font-heading text-sm font-bold text-foreground group-hover:text-primary transition-colors sm:text-base">
                              {fund.name}
                            </h3>
                            <p className="truncate text-xs text-muted-foreground">{fund.shortDesc}</p>
                          </div>
                          {fund.leadsRounds && (
                            <Badge variant="secondary" className="shrink-0 text-[10px]">
                              <CheckCircle className="mr-1 h-3 w-3" /> Leads
                            </Badge>
                          )}
                        </div>

                        <p className="mb-3 line-clamp-3 text-xs text-muted-foreground sm:text-sm">{fund.description}</p>

                        <div className="mb-3 flex flex-wrap gap-1">
                          {fund.industries.slice(0, 3).map((ind) => (
                            <Badge key={ind} variant="outline" className="text-[10px]">{ind}</Badge>
                          ))}
                          {fund.industries.length > 3 && (
                            <Badge variant="outline" className="text-[10px]">+{fund.industries.length - 3}</Badge>
                          )}
                        </div>

                        <div className="mb-3">
                          <Badge variant="outline" className="text-[10px] font-semibold">{fund.stages.join(", ")}</Badge>
                        </div>

                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="w-full gap-1 rounded-lg border-primary text-xs text-primary hover:bg-primary hover:text-primary-foreground"
                          onClick={() => handleFindIntro(fund)}
                        >
                          <Search className="h-3 w-3" /> Find an intro
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                  {filteredFunds.length === 0 && (
                    <div className="py-16 text-center text-muted-foreground">
                      No funds match your filters. Try adjusting your search.
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "investors" && (
                <motion.div key="investors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  <p className="mb-4 text-sm text-muted-foreground">Showing {filteredInvestors.length} investors</p>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredInvestors.map((inv, i) => (
                      <motion.div
                        key={inv.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className="group rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-lg hover:shadow-primary/5 sm:rounded-2xl sm:p-5"
                      >
                        <div className="mb-3 flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-sm font-bold text-primary">
                            {inv.avatar}
                          </div>
                          <div className="min-w-0">
                            <h3 className="truncate font-heading text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                              {inv.name}
                            </h3>
                            <p className="truncate text-xs text-muted-foreground">{inv.title}</p>
                          </div>
                        </div>

                        <div className="mb-3 rounded-lg bg-secondary/50 p-2.5">
                          <p className="text-xs font-medium text-foreground">{inv.fund}</p>
                        </div>

                        <div className="mb-3 flex flex-wrap gap-1">
                          {inv.sectors.slice(0, 3).map((s) => (
                            <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>
                          ))}
                        </div>

                        <div className="space-y-1.5 text-xs text-muted-foreground">
                          <div className="flex justify-between">
                            <span>Stages</span>
                            <span className="font-medium text-foreground">{inv.stages}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Check size</span>
                            <span className="font-medium text-foreground">{inv.checkSize}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Geography</span>
                            <span className="font-medium text-foreground">{inv.geography}</span>
                          </div>
                        </div>

                        <Button size="sm" variant="outline" className="mt-3 w-full rounded-lg text-xs">
                          View Profile <ArrowRight className="ml-1 h-3 w-3" />
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                  {filteredInvestors.length === 0 && (
                    <div className="py-16 text-center text-muted-foreground">
                      No investors match your filters. Try adjusting your search.
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "sheets" && (
                <motion.div key="sheets" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  <p className="mb-4 text-sm text-muted-foreground">Showing {filteredSheets.length} curated sheets</p>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredSheets.map((sheet, i) => (
                      <Link
                        key={sheet.id}
                        to={`/sheet/${sheet.slug}`}
                      >
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.03 }}
                          className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg hover:shadow-primary/5 sm:rounded-2xl"
                        >
                          <div className={`bg-gradient-to-r ${sheet.color} px-4 py-5 sm:px-5 sm:py-6`}>
                            <h3 className="font-heading text-base font-bold text-primary-foreground sm:text-lg">{sheet.title}</h3>
                            <div className="mt-2 flex items-center gap-2">
                              <Badge className="border-primary-foreground/20 bg-primary-foreground/20 text-primary-foreground text-[10px]">
                                {sheet.count} {sheet.type}
                              </Badge>
                              <Badge className="border-primary-foreground/20 bg-primary-foreground/20 text-primary-foreground text-[10px] capitalize">
                                {sheet.category}
                              </Badge>
                            </div>
                          </div>

                          <div className="p-4 sm:p-5">
                            <p className="mb-3 text-xs font-medium text-muted-foreground">Featured</p>
                            <div className="space-y-2">
                              {sheet.featured.map((name) => (
                                <div key={name} className="flex items-center gap-2">
                                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-primary">
                                    {name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                                  </div>
                                  <span className="truncate text-xs font-medium text-foreground">{name}</span>
                                </div>
                              ))}
                            </div>

                            <Button variant="outline" size="sm" className="mt-4 w-full rounded-lg text-xs">
                              View Sheet <ArrowRight className="ml-1 h-3 w-3" />
                            </Button>
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                  {filteredSheets.length === 0 && (
                    <div className="py-16 text-center text-muted-foreground">
                      No sheets match your filters. Try adjusting your search.
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pitch Deck Upload CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mt-12 max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-lg sm:mt-16 sm:rounded-3xl sm:p-8"
            >
              <div className="text-center">
                <Layers className="mx-auto mb-3 h-10 w-10 text-primary" />
                <h3 className="mb-2 font-heading text-lg font-bold text-foreground sm:text-xl">
                  Automatically find your investor matches
                </h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Upload your pitch deck to get your best investor matches in minutes.
                </p>
                <ul className="mb-6 space-y-2 text-left">
                  {[
                    "Reveal the very best VCs to pitch for your startup",
                    "Get matching investors' email addresses",
                    "No ads. No catch. Free from FundBridge.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground sm:text-sm">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Input placeholder="Your name" className="text-sm" />
                  <Input placeholder="Email address" type="email" className="text-sm" />
                </div>
                <Button variant="hero" className="mt-3 w-full text-sm sm:text-base">
                  Upload & Submit Deck <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Find Intro Modal */}
      <FindIntroModal
        open={introModalOpen}
        onOpenChange={setIntroModalOpen}
        fund={selectedFund}
      />
    </div>
  );
};

export default InvestorsPage;
