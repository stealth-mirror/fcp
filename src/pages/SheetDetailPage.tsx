import { useParams, Link } from "react-router-dom";
import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import {
  Search, ArrowRight, Globe, Briefcase, CheckCircle,
  ExternalLink, ChevronDown, ArrowLeft, Calendar, X,
} from "lucide-react";
import { curatedSheets, vcFunds, vcInvestors } from "@/data/vcsheet";

const SheetDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [query, setQuery] = useState("");

  const sheet = curatedSheets.find((s) => s.slug === slug);

  // Match funds/investors by featured names or by industry overlap from sheet title
  const matchedFunds = useMemo(() => {
    if (!sheet) return [];
    // Match by featured name or by industry keyword from title
    const titleWords = sheet.title.toLowerCase().split(/\s+/);
    return vcFunds.filter((f) =>
      sheet.featured.includes(f.name) ||
      f.industries.some((ind) => titleWords.some((w) => ind.toLowerCase().includes(w)))
    ).filter((f) => {
      if (!query) return true;
      const q = query.toLowerCase();
      return f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q);
    });
  }, [sheet, query]);

  const matchedInvestors = useMemo(() => {
    if (!sheet) return [];
    const titleWords = sheet.title.toLowerCase().split(/\s+/);
    return vcInvestors.filter((inv) =>
      sheet.featured.includes(inv.name) ||
      inv.sectors.some((s) => titleWords.some((w) => s.toLowerCase().includes(w)))
    ).filter((inv) => {
      if (!query) return true;
      const q = query.toLowerCase();
      return inv.name.toLowerCase().includes(q) || inv.fund.toLowerCase().includes(q);
    });
  }, [sheet, query]);

  const relatedSheets = useMemo(() => {
    if (!sheet) return [];
    return curatedSheets.filter((s) => sheet.relatedSlugs.includes(s.slug));
  }, [sheet]);

  if (!sheet) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="mb-4 font-heading text-3xl font-bold text-foreground">Sheet not found</h1>
          <Button asChild><Link to="/investors">← Back to For Founders</Link></Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero header with gradient */}
      <section className={`bg-gradient-to-r ${sheet.color} py-12 md:py-16`}>
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/investors" className="mb-4 inline-flex items-center gap-1 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to sheets
            </Link>
            <h1 className="mb-3 font-heading text-3xl font-bold uppercase tracking-tight text-primary-foreground sm:text-4xl md:text-5xl lg:text-6xl">
              {sheet.title}
            </h1>
            <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-primary-foreground/80">
              <span className="font-semibold">{sheet.count} {sheet.type === "funds" ? "FUNDS" : "INVESTORS"}</span>
              <span className="text-primary-foreground/40">|</span>
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> LAST UPDATED {sheet.lastUpdated.toUpperCase()}</span>
            </div>
            <p className="max-w-3xl text-base text-primary-foreground/90 sm:text-lg">
              {sheet.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main content with sidebar */}
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="flex gap-8">
          {/* Sticky sidebar */}
          <aside className="hidden w-56 shrink-0 lg:block xl:w-60">
            <div className="sticky top-20">
              {/* Sheet card */}
              <div className={`mb-6 overflow-hidden rounded-2xl bg-gradient-to-br ${sheet.color} p-5`}>
                <h3 className="font-heading text-lg font-bold text-primary-foreground">{sheet.title}</h3>
                <p className="mt-1 text-sm font-medium text-primary-foreground/80">{sheet.count} {sheet.type.toUpperCase()}</p>
              </div>

              {/* Jump to section */}
              <div className="mb-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Jump to Section</p>
                <div className="space-y-1">
                  <a href="#browse" className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
                    Browse {sheet.count} {sheet.type === "funds" ? "Funds" : "Investors"}
                  </a>
                  <a href="#about-sheet" className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
                    About this Sheet
                  </a>
                  <a href="#related-sheets" className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
                    Related Sheets
                  </a>
                </div>
              </div>

              {/* Featured */}
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Featured {sheet.type === "funds" ? "Funds" : "Investors"}
                </p>
                <div className="space-y-2">
                  {sheet.featured.map((name) => (
                    <div key={name} className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary font-heading text-[10px] font-bold text-primary-foreground">
                        {name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                      </div>
                      <span className="truncate text-sm font-medium text-foreground">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="min-w-0 flex-1">
            {/* Search */}
            <div id="browse" className="mb-6 rounded-xl border border-border bg-card p-3 shadow-sm sm:rounded-2xl sm:p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search ${sheet.type === "funds" ? "funds" : "investors"}...`}
                  className="border-0 bg-secondary pl-10 text-sm focus-visible:ring-1"
                />
                {query && (
                  <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                    <X className="h-4 w-4 text-muted-foreground" />
                  </button>
                )}
              </div>
            </div>

            {/* Table view */}
            {sheet.type === "funds" ? (
              <>
                <p className="mb-4 text-sm text-muted-foreground">
                  Showing {matchedFunds.length} funds
                </p>

                {/* Table header - desktop */}
                <div className="hidden rounded-t-xl border border-border bg-secondary/50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground md:grid md:grid-cols-12 md:gap-4">
                  <div className="col-span-5">Fund Name</div>
                  <div className="col-span-2">Active Sectors</div>
                  <div className="col-span-2">Rounds</div>
                  <div className="col-span-2">Avg. Check</div>
                  <div className="col-span-1">Links</div>
                </div>

                <div className="space-y-0">
                  {matchedFunds.map((fund, i) => (
                    <motion.div
                      key={fund.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.02 }}
                      className="group border-x border-b border-border bg-card px-4 py-4 transition-colors first:rounded-t-xl first:border-t hover:bg-secondary/30 last:rounded-b-xl md:grid md:grid-cols-12 md:items-center md:gap-4"
                    >
                      {/* Fund name + description */}
                      <div className="col-span-5 mb-3 flex items-start gap-3 md:mb-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary font-heading text-xs font-bold text-primary-foreground">
                          {fund.logo}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-heading text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                            {fund.name}
                          </h3>
                          <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{fund.description}</p>
                        </div>
                      </div>

                      {/* Active Sectors */}
                      <div className="col-span-2 mb-2 flex flex-wrap gap-1 md:mb-0">
                        {fund.industries.slice(0, 2).map((ind) => (
                          <span key={ind} className="inline-flex items-center rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
                            {ind}
                          </span>
                        ))}
                        {fund.industries.length > 2 && (
                          <span className="inline-flex items-center rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
                            +{fund.industries.length - 2}
                          </span>
                        )}
                      </div>

                      {/* Rounds */}
                      <div className="col-span-2 mb-2 md:mb-0">
                        <span className="text-xs font-medium text-foreground">{fund.stages.join(", ")}</span>
                      </div>

                      {/* Avg Check */}
                      <div className="col-span-2 mb-2 md:mb-0">
                        <span className="text-xs font-medium text-foreground">{fund.avgCheck}</span>
                      </div>

                      {/* Links */}
                      <div className="col-span-1 flex items-center gap-2">
                        <a href={fund.website} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <a href={fund.website} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                          <Globe className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {matchedFunds.length === 0 && (
                  <div className="py-16 text-center text-muted-foreground">
                    No funds match your search.
                  </div>
                )}
              </>
            ) : (
              <>
                <p className="mb-4 text-sm text-muted-foreground">
                  Showing {matchedInvestors.length} investors
                </p>

                {/* Table header - desktop */}
                <div className="hidden rounded-t-xl border border-border bg-secondary/50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground md:grid md:grid-cols-12 md:gap-4">
                  <div className="col-span-4">Investor</div>
                  <div className="col-span-3">Fund</div>
                  <div className="col-span-2">Sectors</div>
                  <div className="col-span-2">Check Size</div>
                  <div className="col-span-1">Stage</div>
                </div>

                <div className="space-y-0">
                  {matchedInvestors.map((inv, i) => (
                    <motion.div
                      key={inv.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.02 }}
                      className="group border-x border-b border-border bg-card px-4 py-4 transition-colors first:rounded-t-xl first:border-t hover:bg-secondary/30 last:rounded-b-xl md:grid md:grid-cols-12 md:items-center md:gap-4"
                    >
                      <div className="col-span-4 mb-2 flex items-center gap-3 md:mb-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-xs font-bold text-primary">
                          {inv.avatar}
                        </div>
                        <div className="min-w-0">
                          <h3 className="truncate font-heading text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{inv.name}</h3>
                          <p className="truncate text-xs text-muted-foreground">{inv.title}</p>
                        </div>
                      </div>

                      <div className="col-span-3 mb-2 md:mb-0">
                        <span className="text-xs font-medium text-foreground">{inv.fund}</span>
                      </div>

                      <div className="col-span-2 mb-2 flex flex-wrap gap-1 md:mb-0">
                        {inv.sectors.slice(0, 2).map((s) => (
                          <span key={s} className="inline-flex items-center rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">{s}</span>
                        ))}
                        {inv.sectors.length > 2 && (
                          <span className="inline-flex items-center rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">+{inv.sectors.length - 2}</span>
                        )}
                      </div>

                      <div className="col-span-2 mb-2 md:mb-0">
                        <span className="text-xs font-medium text-foreground">{inv.checkSize}</span>
                      </div>

                      <div className="col-span-1">
                        <span className="text-xs font-medium text-foreground">{inv.stages}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {matchedInvestors.length === 0 && (
                  <div className="py-16 text-center text-muted-foreground">
                    No investors match your search.
                  </div>
                )}
              </>
            )}

            {/* About this sheet */}
            <div id="about-sheet" className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h2 className="mb-3 font-heading text-xl font-bold text-foreground sm:text-2xl">About this Sheet</h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{sheet.description}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> Last updated: {sheet.lastUpdated}</span>
                <span>•</span>
                <span>{sheet.count} {sheet.type}</span>
                <span>•</span>
                <span className="capitalize">{sheet.category}</span>
              </div>
            </div>

            {/* Related sheets */}
            {relatedSheets.length > 0 && (
              <div id="related-sheets" className="mt-12">
                <h2 className="mb-6 font-heading text-xl font-bold text-foreground sm:text-2xl">Related Sheets</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedSheets.map((rs) => (
                    <Link
                      key={rs.id}
                      to={`/sheet/${rs.slug}`}
                      className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg hover:shadow-primary/5"
                    >
                      <div className={`bg-gradient-to-r ${rs.color} px-4 py-5`}>
                        <h3 className="font-heading text-base font-bold text-primary-foreground">{rs.title}</h3>
                        <Badge className="mt-2 border-primary-foreground/20 bg-primary-foreground/20 text-primary-foreground text-[10px]">
                          {rs.count} {rs.type}
                        </Badge>
                      </div>
                      <div className="p-4">
                        <p className="line-clamp-2 text-xs text-muted-foreground">{rs.description}</p>
                        <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary">
                          View Sheet <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SheetDetailPage;
