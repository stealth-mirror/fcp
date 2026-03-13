import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  CheckCircle, Send, Search, X, ChevronDown, ChevronUp, Filter,
  Heart, Globe, ExternalLink, Users, Briefcase, SlidersHorizontal,
} from "lucide-react";
import {
  investors, ALL_STAGES, ALL_GEOGRAPHIES, ALL_TYPES, ALL_INDUSTRIES,
  ALL_LEAD_FOLLOW, ALL_HARDWARE_SOFTWARE, ALL_CHECK_SIZES,
  type Stage, type InvestorType, type LeadFollow, type HardwareSoftware,
} from "@/data/investors";
import { useNavigate } from "react-router-dom";
import { computeMatchScore, defaultFounderProfile } from "@/lib/matching";

interface InvestorTableProps {
  showAll?: boolean;
  initialQuery?: string;
}

const checkSizeMatchesRange = (label: string, checksMin: number, checksMax: number): boolean => {
  const ranges: Record<string, [number, number]> = {
    "$0–$250K": [0, 250000],
    "$250K–$1M": [250000, 1000000],
    "$1M–$3M": [1000000, 3000000],
    "$3M–$10M": [3000000, 10000000],
    "$10M–$50M": [10000000, 50000000],
    "$50M+": [50000000, Infinity],
  };
  const r = ranges[label];
  if (!r) return false;
  return checksMin <= r[1] && checksMax >= r[0];
};

type FilterSection = "stages" | "canAlsoEnter" | "leadFollow" | "checkSize" | "hardwareSoftware" | "investmentFocus" | "geography" | "type";

const InvestorTable = ({ showAll = false, initialQuery = "" }: InvestorTableProps) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const [selectedStages, setSelectedStages] = useState<Stage[]>([]);
  const [selectedCanAlsoEnter, setSelectedCanAlsoEnter] = useState<Stage[]>([]);
  const [selectedGeos, setSelectedGeos] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<InvestorType[]>([]);
  const [selectedLeadFollow, setSelectedLeadFollow] = useState<LeadFollow[]>([]);
  const [selectedHardwareSoftware, setSelectedHardwareSoftware] = useState<HardwareSoftware[]>([]);
  const [selectedCheckSizes, setSelectedCheckSizes] = useState<string[]>([]);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [showAllResults, setShowAllResults] = useState(showAll);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<FilterSection>>(
    new Set(["stages", "leadFollow", "checkSize", "investmentFocus"])
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const toggleSection = (section: FilterSection) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      next.has(section) ? next.delete(section) : next.add(section);
      return next;
    });
  };

  const toggleItem = <T,>(arr: T[], item: T, setter: React.Dispatch<React.SetStateAction<T[]>>) => {
    setter(arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item]);
  };

  const filtered = useMemo(() => {
    return investors.filter((inv) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        inv.name.toLowerCase().includes(q) ||
        inv.industries.some((ind) => ind.toLowerCase().includes(q)) ||
        inv.type.toLowerCase().includes(q) ||
        inv.geography.toLowerCase().includes(q) ||
        (inv.description && inv.description.toLowerCase().includes(q));

      const matchesStage =
        selectedStages.length === 0 ||
        inv.stages.some((s) => selectedStages.includes(s));

      const matchesCanAlsoEnter =
        selectedCanAlsoEnter.length === 0 ||
        (inv.canAlsoEnter && inv.canAlsoEnter.some((s) => selectedCanAlsoEnter.includes(s)));

      const matchesGeo =
        selectedGeos.length === 0 || selectedGeos.includes(inv.geography);

      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(inv.type);

      const matchesLeadFollow =
        selectedLeadFollow.length === 0 || selectedLeadFollow.includes(inv.leadFollow);

      const matchesHardwareSoftware =
        selectedHardwareSoftware.length === 0 || selectedHardwareSoftware.includes(inv.hardwareSoftware);

      const matchesCheckSize =
        selectedCheckSizes.length === 0 ||
        selectedCheckSizes.some((cs) => checkSizeMatchesRange(cs, inv.checksMin, inv.checksMax));

      const matchesIndustry =
        selectedIndustries.length === 0 ||
        inv.industries.some((ind) => selectedIndustries.includes(ind));

      return matchesQuery && matchesStage && matchesCanAlsoEnter && matchesGeo && matchesType &&
        matchesLeadFollow && matchesHardwareSoftware && matchesCheckSize && matchesIndustry;
    });
  }, [query, selectedStages, selectedCanAlsoEnter, selectedGeos, selectedTypes,
    selectedLeadFollow, selectedHardwareSoftware, selectedCheckSizes, selectedIndustries]);

  const displayed = showAllResults ? filtered : filtered.slice(0, 8);
  const activeFilters =
    selectedStages.length + selectedCanAlsoEnter.length + selectedGeos.length +
    selectedTypes.length + selectedLeadFollow.length + selectedHardwareSoftware.length +
    selectedCheckSizes.length + selectedIndustries.length;

  const clearAllFilters = () => {
    setQuery("");
    setSelectedStages([]); setSelectedCanAlsoEnter([]); setSelectedGeos([]);
    setSelectedTypes([]); setSelectedLeadFollow([]); setSelectedHardwareSoftware([]);
    setSelectedCheckSizes([]); setSelectedIndustries([]);
  };

  const FilterCheckbox = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) => (
    <button onClick={onChange} className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs transition-colors sm:text-sm ${
      checked ? "bg-primary/10 text-primary font-medium" : "text-foreground hover:bg-secondary"
    }`}>
      <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
        checked ? "border-primary bg-primary" : "border-border"
      }`}>
        {checked && <span className="text-[10px] text-primary-foreground">✓</span>}
      </div>
      <span className="truncate">{label}</span>
    </button>
  );

  const FilterGroup = ({ title, section, children }: { title: string; section: FilterSection; children: React.ReactNode }) => (
    <div className="border-b border-border pb-3 last:border-0 last:pb-0">
      <button
        onClick={() => toggleSection(section)}
        className="mb-1.5 flex w-full items-center justify-between text-left"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</span>
        {expandedSections.has(section) ? <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" /> : <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />}
      </button>
      {expandedSections.has(section) && <div className="space-y-0.5">{children}</div>}
    </div>
  );

  const sidebarContent = (
    <div className="space-y-3">
      <FilterGroup title="Primary Stage Focus" section="stages">
        {ALL_STAGES.map((s) => (
          <FilterCheckbox key={s} label={s} checked={selectedStages.includes(s)} onChange={() => toggleItem(selectedStages, s, setSelectedStages)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Can Also Enter At" section="canAlsoEnter">
        {ALL_STAGES.map((s) => (
          <FilterCheckbox key={s} label={s} checked={selectedCanAlsoEnter.includes(s)} onChange={() => toggleItem(selectedCanAlsoEnter, s, setSelectedCanAlsoEnter)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Lead / Follow" section="leadFollow">
        {ALL_LEAD_FOLLOW.map((lf) => (
          <FilterCheckbox key={lf} label={lf} checked={selectedLeadFollow.includes(lf)} onChange={() => toggleItem(selectedLeadFollow, lf, setSelectedLeadFollow)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Initial Check Size" section="checkSize">
        {ALL_CHECK_SIZES.map((cs) => (
          <FilterCheckbox key={cs} label={cs} checked={selectedCheckSizes.includes(cs)} onChange={() => toggleItem(selectedCheckSizes, cs, setSelectedCheckSizes)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Hardware / Software" section="hardwareSoftware">
        {ALL_HARDWARE_SOFTWARE.map((hs) => (
          <FilterCheckbox key={hs} label={hs} checked={selectedHardwareSoftware.includes(hs)} onChange={() => toggleItem(selectedHardwareSoftware, hs, setSelectedHardwareSoftware)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Investment Focus" section="investmentFocus">
        {ALL_INDUSTRIES.map((ind) => (
          <FilterCheckbox key={ind} label={ind} checked={selectedIndustries.includes(ind)} onChange={() => toggleItem(selectedIndustries, ind, setSelectedIndustries)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Geography" section="geography">
        {ALL_GEOGRAPHIES.map((g) => (
          <FilterCheckbox key={g} label={g} checked={selectedGeos.includes(g)} onChange={() => toggleItem(selectedGeos, g, setSelectedGeos)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Investor Type" section="type">
        {ALL_TYPES.map((t) => (
          <FilterCheckbox key={t} label={t} checked={selectedTypes.includes(t)} onChange={() => toggleItem(selectedTypes, t, setSelectedTypes)} />
        ))}
      </FilterGroup>
    </div>
  );

  return (
    <section id="investors" className="py-8 sm:py-12 md:py-16">
      <div className="container mx-auto px-4">
        {!showAll && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-6 text-center sm:mb-8">
            <h2 className="mb-2 font-heading text-2xl font-bold text-foreground sm:mb-3 sm:text-3xl md:text-4xl">
              15,000+ investors <span className="text-gradient">actively looking</span>
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">Real investors. Real check sizes. Real response rates.</p>
          </motion.div>
        )}

        {/* Search bar */}
        <div className="mb-4 rounded-xl border border-border bg-card p-2 shadow-sm sm:mb-6 sm:rounded-2xl sm:p-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by firm name, industry, geography..."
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
              onClick={() => setShowMobileFilters(!showMobileFilters)}
            >
              <SlidersHorizontal className="mr-1 h-4 w-4" />
              Filters
              {activeFilters > 0 && (
                <Badge variant="default" className="ml-1 h-5 px-1.5 text-[10px]">{activeFilters}</Badge>
              )}
            </Button>

            {activeFilters > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters} className="hidden text-xs text-destructive sm:inline-flex">
                <X className="mr-1 h-3 w-3" /> Clear all
              </Button>
            )}
          </div>

          {/* Active filter badges */}
          {activeFilters > 0 && (
            <div className="mt-2 flex flex-wrap gap-1 border-t border-border pt-2 sm:mt-3 sm:gap-1.5 sm:pt-3">
              <Filter className="mr-1 h-4 w-4 shrink-0 text-muted-foreground" />
              {selectedStages.map((s) => (
                <Badge key={`s-${s}`} variant="secondary" className="cursor-pointer gap-1 text-[10px] sm:text-xs" onClick={() => toggleItem(selectedStages, s, setSelectedStages)}>
                  {s} <X className="h-2.5 w-2.5" />
                </Badge>
              ))}
              {selectedCanAlsoEnter.map((s) => (
                <Badge key={`c-${s}`} variant="secondary" className="cursor-pointer gap-1 text-[10px] sm:text-xs" onClick={() => toggleItem(selectedCanAlsoEnter, s, setSelectedCanAlsoEnter)}>
                  Also: {s} <X className="h-2.5 w-2.5" />
                </Badge>
              ))}
              {selectedLeadFollow.map((lf) => (
                <Badge key={`lf-${lf}`} variant="secondary" className="cursor-pointer gap-1 text-[10px] sm:text-xs" onClick={() => toggleItem(selectedLeadFollow, lf, setSelectedLeadFollow)}>
                  {lf} <X className="h-2.5 w-2.5" />
                </Badge>
              ))}
              {selectedCheckSizes.map((cs) => (
                <Badge key={`cs-${cs}`} variant="secondary" className="cursor-pointer gap-1 text-[10px] sm:text-xs" onClick={() => toggleItem(selectedCheckSizes, cs, setSelectedCheckSizes)}>
                  {cs} <X className="h-2.5 w-2.5" />
                </Badge>
              ))}
              {selectedHardwareSoftware.map((hs) => (
                <Badge key={`hs-${hs}`} variant="secondary" className="cursor-pointer gap-1 text-[10px] sm:text-xs" onClick={() => toggleItem(selectedHardwareSoftware, hs, setSelectedHardwareSoftware)}>
                  {hs} <X className="h-2.5 w-2.5" />
                </Badge>
              ))}
              {selectedIndustries.map((ind) => (
                <Badge key={`i-${ind}`} variant="secondary" className="cursor-pointer gap-1 text-[10px] sm:text-xs" onClick={() => toggleItem(selectedIndustries, ind, setSelectedIndustries)}>
                  {ind} <X className="h-2.5 w-2.5" />
                </Badge>
              ))}
              {selectedGeos.map((g) => (
                <Badge key={`g-${g}`} variant="secondary" className="cursor-pointer gap-1 text-[10px] sm:text-xs" onClick={() => toggleItem(selectedGeos, g, setSelectedGeos)}>
                  {g} <X className="h-2.5 w-2.5" />
                </Badge>
              ))}
              {selectedTypes.map((t) => (
                <Badge key={`t-${t}`} variant="secondary" className="cursor-pointer gap-1 text-[10px] sm:text-xs" onClick={() => toggleItem(selectedTypes, t, setSelectedTypes)}>
                  {t} <X className="h-2.5 w-2.5" />
                </Badge>
              ))}
              <Button variant="ghost" size="sm" onClick={clearAllFilters} className="h-6 text-[10px] text-destructive sm:hidden">
                Clear all
              </Button>
            </div>
          )}
        </div>

        {/* Main layout: sidebar + grid */}
        <div className="flex gap-6">
          {/* Sidebar filters - desktop */}
          <aside className="hidden w-56 shrink-0 lg:block xl:w-64">
            <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-border bg-card p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Filters</h3>
                {activeFilters > 0 && (
                  <button onClick={clearAllFilters} className="text-[10px] font-medium text-destructive hover:underline">
                    Clear all
                  </button>
                )}
              </div>
              {sidebarContent}
            </div>
          </aside>

          {/* Mobile sidebar overlay */}
          <AnimatePresence>
            {showMobileFilters && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm lg:hidden"
                  onClick={() => setShowMobileFilters(false)}
                />
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                  className="fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto bg-card p-4 shadow-xl sm:w-80 lg:hidden"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-heading text-sm font-bold text-foreground">Filters</h3>
                    <div className="flex gap-2">
                      {activeFilters > 0 && (
                        <button onClick={clearAllFilters} className="text-xs font-medium text-destructive">Clear all</button>
                      )}
                      <button onClick={() => setShowMobileFilters(false)}>
                        <X className="h-5 w-5 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                  {sidebarContent}
                  <Button className="mt-4 w-full" onClick={() => setShowMobileFilters(false)}>
                    Show {filtered.length} results
                  </Button>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Results */}
          <div className="min-w-0 flex-1">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs text-muted-foreground sm:text-sm">
                Showing <strong className="text-foreground">{displayed.length}</strong> of{" "}
                <strong className="text-foreground">{filtered.length}</strong> investors
              </p>
            </div>

            {/* Card grid */}
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
              {displayed.map((inv, i) => {
                const score = computeMatchScore(
                  { industries: inv.industries, stages: inv.stages, geography: inv.geography, checksMin: inv.checksMin, checksMax: inv.checksMax },
                  defaultFounderProfile
                );
                return (
                  <motion.div
                    key={inv.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => navigate(`/investor/${inv.id}`)}
                    className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg hover:shadow-primary/5 sm:rounded-2xl"
                  >
                    <div className="p-4 sm:p-5">
                      {/* Header */}
                      <div className="mb-3 flex items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 font-heading text-sm font-bold text-primary sm:h-12 sm:w-12">
                          {inv.name.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <h3 className="truncate font-heading text-sm font-bold text-foreground group-hover:text-primary transition-colors sm:text-base">
                              {inv.name}
                            </h3>
                            {inv.verified && <CheckCircle className="h-4 w-4 shrink-0 text-primary" />}
                          </div>
                          <p className="text-[10px] text-muted-foreground sm:text-xs">{inv.type} · {inv.flag} {inv.geography}</p>
                        </div>
                        <div className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold sm:text-xs ${
                          score >= 80 ? "bg-green-100 text-green-700" : score >= 50 ? "bg-blue-100 text-primary" : "bg-secondary text-muted-foreground"
                        }`}>
                          <Heart className="h-3 w-3" /> {score}%
                        </div>
                      </div>

                      {/* Description */}
                      <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {inv.description}
                      </p>

                      {/* Stage badges */}
                      <div className="mb-3 flex flex-wrap gap-1">
                        {inv.stages.map((s) => (
                          <Badge key={s} className="bg-blue-100 text-primary hover:bg-blue-200 text-[10px] sm:text-xs">{s}</Badge>
                        ))}
                        {inv.canAlsoEnter?.map((s) => (
                          <Badge key={`also-${s}`} variant="outline" className="text-[10px] sm:text-xs">{s}</Badge>
                        ))}
                      </div>

                      {/* Key info grid */}
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[10px] text-muted-foreground sm:text-xs">
                        <div className="flex items-center gap-1.5">
                          <Briefcase className="h-3 w-3 shrink-0" />
                          <span className="truncate">{inv.checksLabel}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="h-3 w-3 shrink-0" />
                          <span>{inv.leadFollow}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Globe className="h-3 w-3 shrink-0" />
                          <span>{inv.hardwareSoftware}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`h-2 w-2 shrink-0 rounded-full ${
                            inv.openRate >= 90 ? "bg-green-500" : inv.openRate >= 80 ? "bg-yellow-500" : "bg-orange-500"
                          }`} />
                          <span>{inv.openRate}% open rate</span>
                        </div>
                      </div>

                      {/* Industries */}
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {inv.industries.slice(0, 3).map((ind) => (
                          <Badge key={ind} variant="outline" className="text-[9px] sm:text-[10px]">{ind}</Badge>
                        ))}
                        {inv.industries.length > 3 && (
                          <Badge variant="outline" className="text-[9px] sm:text-[10px]">+{inv.industries.length - 3}</Badge>
                        )}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between border-t border-border bg-secondary/30 px-4 py-2.5 sm:px-5">
                      {inv.website ? (
                        <a
                          href={inv.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1 text-[10px] font-medium text-primary hover:underline sm:text-xs"
                        >
                          <ExternalLink className="h-3 w-3" /> website
                        </a>
                      ) : (
                        <span />
                      )}
                      <Button
                        size="sm"
                        variant="default"
                        className="h-7 rounded-lg text-[10px] sm:text-xs"
                        onClick={(e) => { e.stopPropagation(); navigate(`/investor/${inv.id}`); }}
                      >
                        <Send className="mr-1 h-3 w-3" /> Submit deck
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {displayed.length === 0 && (
              <div className="rounded-2xl border border-border bg-card py-16 text-center">
                <Search className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                <p className="font-heading text-base font-semibold text-foreground sm:text-lg">No investors match your filters</p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">Try adjusting your search or removing some filters.</p>
                <Button variant="outline" size="sm" className="mt-4" onClick={clearAllFilters}>Clear all filters</Button>
              </div>
            )}

            {!showAllResults && filtered.length > 8 && (
              <div className="mt-6 text-center">
                <Button variant="hero" onClick={() => navigate("/investors")} className="text-sm sm:text-base">
                  View all {filtered.length} investors →
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestorTable;
