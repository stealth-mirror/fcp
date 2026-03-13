import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Search, LayoutGrid, Kanban, BarChart3, Bookmark, SlidersHorizontal,
} from "lucide-react";
import { liveDeals as initialDeals, Deal } from "@/data/deals";
import DealCard from "@/components/deal-room/DealCard";
import PipelineView from "@/components/deal-room/PipelineView";
import AnalyticsDashboard from "@/components/deal-room/AnalyticsDashboard";
import SavedDealsView from "@/components/deal-room/SavedDealsView";
import DealDetailDrawer from "@/components/deal-room/DealDetailDrawer";
import ExpressInterestModal from "@/components/deal-room/ExpressInterestModal";
import DeckViewerModal from "@/components/deal-room/DeckViewerModal";
import PassDealModal from "@/components/deal-room/PassDealModal";
import ShareDealModal from "@/components/deal-room/ShareDealModal";
import { toast } from "sonner";

type DealFilter = "all" | "hot" | "active" | "closing";

const DealRoomPage = () => {
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [filter, setFilter] = useState<DealFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<string>("match");
  const [industryFilter, setIndustryFilter] = useState<string>("all");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [interestDeal, setInterestDeal] = useState<Deal | null>(null);
  const [deckDeal, setDeckDeal] = useState<Deal | null>(null);
  const [passDeal, setPassDeal] = useState<Deal | null>(null);
  const [shareDeal, setShareDeal] = useState<Deal | null>(null);

  // Filters & search
  const filteredDeals = useMemo(() => {
    let result = deals;

    if (filter !== "all") result = result.filter((d) => d.status === filter);
    if (industryFilter !== "all") result = result.filter((d) => d.industry === industryFilter);
    if (stageFilter !== "all") result = result.filter((d) => d.stage === stageFilter);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (d) =>
          d.startup.toLowerCase().includes(q) ||
          d.founder.toLowerCase().includes(q) ||
          d.industry.toLowerCase().includes(q) ||
          d.oneLiner.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sort
    switch (sortBy) {
      case "match":
        result = [...result].sort((a, b) => b.matchScore - a.matchScore);
        break;
      case "closing":
        result = [...result].sort((a, b) => a.daysLeft - b.daysLeft);
        break;
      case "filled":
        result = [...result].sort((a, b) => b.filled - a.filled);
        break;
      case "raising":
        result = [...result].sort((a, b) => b.raisingNum - a.raisingNum);
        break;
    }

    return result;
  }, [deals, filter, searchQuery, sortBy, industryFilter, stageFilter]);

  const industries = [...new Set(deals.map((d) => d.industry))];
  const stages = [...new Set(deals.map((d) => d.stage))];

  const handleDealClick = (deal: Deal) => {
    setSelectedDeal(deal);
    setDrawerOpen(true);
  };

  const handleToggleSave = (id: string) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, saved: !d.saved } : d))
    );
    if (selectedDeal?.id === id) {
      setSelectedDeal((prev) => prev ? { ...prev, saved: !prev.saved } : null);
    }
  };

  const handleUpdateStage = (id: string, stage: Deal["pipelineStage"]) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, pipelineStage: stage } : d))
    );
    if (selectedDeal?.id === id) {
      setSelectedDeal((prev) => prev ? { ...prev, pipelineStage: stage } : null);
    }
  };

  const handleToggleDD = (dealId: string, ddId: string) => {
    setDeals((prev) =>
      prev.map((d) =>
        d.id === dealId
          ? {
              ...d,
              dueDiligence: d.dueDiligence.map((dd) =>
                dd.id === ddId ? { ...dd, completed: !dd.completed } : dd
              ),
            }
          : d
      )
    );
    if (selectedDeal?.id === dealId) {
      setSelectedDeal((prev) =>
        prev
          ? {
              ...prev,
              dueDiligence: prev.dueDiligence.map((dd) =>
                dd.id === ddId ? { ...dd, completed: !dd.completed } : dd
              ),
            }
          : null
      );
    }
  };

  const handleAddNote = (dealId: string, text: string) => {
    const newNote = {
      id: `n-${Date.now()}`,
      author: "You",
      avatar: "YO",
      text,
      timestamp: "Just now",
    };
    setDeals((prev) =>
      prev.map((d) =>
        d.id === dealId ? { ...d, notes: [...d.notes, newNote] } : d
      )
    );
    if (selectedDeal?.id === dealId) {
      setSelectedDeal((prev) =>
        prev ? { ...prev, notes: [...prev.notes, newNote] } : null
      );
    }
  };

  const handleExpressInterest = (deal: Deal) => setInterestDeal(deal);
  const handleViewDeck = (deal: Deal) => setDeckDeal(deal);
  const handlePassDeal = (deal: Deal) => setPassDeal(deal);
  const handleShareDeal = (deal: Deal) => setShareDeal(deal);

  const handleInterestSubmit = (dealId: string) => {
    setDeals((prev) =>
      prev.map((d) => d.id === dealId ? { ...d, pipelineStage: d.pipelineStage === "sourced" ? "screening" : d.pipelineStage } : d)
    );
    toast.success("Interest submitted successfully!");
  };

  const handlePassSubmit = (dealId: string) => {
    setDeals((prev) =>
      prev.map((d) => d.id === dealId ? { ...d, pipelineStage: "passed" } : d)
    );
  };


  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <div className="gradient-hero py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-3 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground sm:mb-4">
            Live Deal Room
          </Badge>
          <h1 className="mb-2 font-heading text-2xl font-bold text-primary-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            Real-time deal flow
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-primary-foreground/80 sm:text-base lg:text-lg">
            See what's raising right now. Move fast — the best deals don't wait.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 sm:py-10">
        <Tabs defaultValue="deals" className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TabsList className="grid w-full grid-cols-4 sm:w-auto sm:flex">
              <TabsTrigger value="deals" className="gap-1.5 text-xs sm:text-sm">
                <LayoutGrid className="h-3.5 w-3.5" /> Deals
              </TabsTrigger>
              <TabsTrigger value="pipeline" className="gap-1.5 text-xs sm:text-sm">
                <Kanban className="h-3.5 w-3.5" /> Pipeline
              </TabsTrigger>
              <TabsTrigger value="analytics" className="gap-1.5 text-xs sm:text-sm">
                <BarChart3 className="h-3.5 w-3.5" /> Analytics
              </TabsTrigger>
              <TabsTrigger value="saved" className="gap-1.5 text-xs sm:text-sm">
                <Bookmark className="h-3.5 w-3.5" /> Saved
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Deals Tab */}
          <TabsContent value="deals" className="space-y-4">
            {/* Search + Filters */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search deals, founders, industries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Select value={industryFilter} onValueChange={setIndustryFilter}>
                  <SelectTrigger className="w-32 text-xs h-9">
                    <SlidersHorizontal className="mr-1 h-3 w-3" />
                    <SelectValue placeholder="Industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All industries</SelectItem>
                    {industries.map((ind) => (
                      <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={stageFilter} onValueChange={setStageFilter}>
                  <SelectTrigger className="w-28 text-xs h-9">
                    <SelectValue placeholder="Stage" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All stages</SelectItem>
                    {stages.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-28 text-xs h-9">
                    <SelectValue placeholder="Sort" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="match">Best Match</SelectItem>
                    <SelectItem value="closing">Closing Soon</SelectItem>
                    <SelectItem value="filled">Most Filled</SelectItem>
                    <SelectItem value="raising">Largest Round</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Status filters */}
            <div className="flex flex-wrap items-center gap-2">
              {(["all", "hot", "active", "closing"] as const).map((f) => (
                <Button
                  key={f}
                  variant={filter === f ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(f)}
                  className="rounded-lg text-xs capitalize"
                >
                  {f === "all" ? "All deals" : f === "hot" ? "🔥 Hot" : f === "closing" ? "⚡ Closing soon" : "Active"}
                </Button>
              ))}
              <span className="ml-auto text-xs text-muted-foreground">{filteredDeals.length} deals</span>
            </div>

            {/* Deal cards grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDeals.map((deal, i) => (
                <DealCard
                  key={deal.id}
                  deal={deal}
                  index={i}
                  onDealClick={handleDealClick}
                  onToggleSave={handleToggleSave}
                  onExpressInterest={handleExpressInterest}
                  onViewDeck={handleViewDeck}
                />
              ))}
            </div>

            {filteredDeals.length === 0 && (
              <div className="py-16 text-center">
                <p className="text-muted-foreground">No deals match your filters.</p>
              </div>
            )}
          </TabsContent>

          {/* Pipeline Tab */}
          <TabsContent value="pipeline">
            <PipelineView
              deals={deals}
              onDealClick={handleDealClick}
              onUpdateStage={handleUpdateStage}
              onToggleSave={handleToggleSave}
              onExpressInterest={handleExpressInterest}
              onViewDeck={handleViewDeck}
              onPassDeal={handlePassDeal}
              onShareDeal={handleShareDeal}
            />
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <AnalyticsDashboard deals={deals} />
          </TabsContent>

          {/* Saved Tab */}
          <TabsContent value="saved">
            <SavedDealsView
              deals={deals}
              onDealClick={handleDealClick}
              onToggleSave={handleToggleSave}
              onExpressInterest={handleExpressInterest}
              onViewDeck={handleViewDeck}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Deal Detail Drawer */}
      <DealDetailDrawer
        deal={selectedDeal}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onToggleSave={handleToggleSave}
        onUpdateStage={handleUpdateStage}
        onToggleDD={handleToggleDD}
        onAddNote={handleAddNote}
        onExpressInterest={handleExpressInterest}
        onViewDeck={handleViewDeck}
        onPassDeal={handlePassDeal}
        onShareDeal={handleShareDeal}
      />

      {/* Modals */}
      <ExpressInterestModal
        deal={interestDeal}
        open={!!interestDeal}
        onClose={() => setInterestDeal(null)}
        onSubmit={handleInterestSubmit}
      />
      <DeckViewerModal
        deal={deckDeal}
        open={!!deckDeal}
        onClose={() => setDeckDeal(null)}
      />
      <PassDealModal
        deal={passDeal}
        open={!!passDeal}
        onClose={() => setPassDeal(null)}
        onPass={handlePassSubmit}
      />
      <ShareDealModal
        deal={shareDeal}
        open={!!shareDeal}
        onClose={() => setShareDeal(null)}
      />

      <Footer />
    </div>
  );
};

export default DealRoomPage;
