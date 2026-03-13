import { useState, useRef, DragEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Deal, PipelineStage, pipelineStages, statusConfig } from "@/data/deals";
import {
  GripVertical, Star, Send, FileText, Bookmark, BookmarkCheck,
  MoreHorizontal, ArrowRight, ThumbsDown, Share2, Clock,
  DollarSign, Users, Eye, TrendingUp, AlertTriangle,
} from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

interface Props {
  deals: Deal[];
  onDealClick: (deal: Deal) => void;
  onUpdateStage: (id: string, stage: PipelineStage) => void;
  onToggleSave: (id: string) => void;
  onExpressInterest: (deal: Deal) => void;
  onViewDeck: (deal: Deal) => void;
  onPassDeal: (deal: Deal) => void;
  onShareDeal: (deal: Deal) => void;
}

const PipelineView = ({
  deals, onDealClick, onUpdateStage, onToggleSave,
  onExpressInterest, onViewDeck, onPassDeal, onShareDeal,
}: Props) => {
  const [draggedDeal, setDraggedDeal] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<PipelineStage | null>(null);
  const dragCounter = useRef<Map<string, number>>(new Map());

  const activeStages = pipelineStages.filter((s) => s.key !== "passed");

  // Drag handlers
  const handleDragStart = (e: DragEvent, dealId: string) => {
    setDraggedDeal(dealId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", dealId);
    // Make the ghost semi-transparent
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = "0.5";
    }
  };

  const handleDragEnd = (e: DragEvent) => {
    setDraggedDeal(null);
    setDragOverStage(null);
    dragCounter.current.clear();
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = "1";
    }
  };

  const handleDragEnter = (e: DragEvent, stageKey: PipelineStage) => {
    e.preventDefault();
    const count = (dragCounter.current.get(stageKey) || 0) + 1;
    dragCounter.current.set(stageKey, count);
    setDragOverStage(stageKey);
  };

  const handleDragLeave = (e: DragEvent, stageKey: PipelineStage) => {
    e.preventDefault();
    const count = (dragCounter.current.get(stageKey) || 0) - 1;
    dragCounter.current.set(stageKey, count);
    if (count <= 0) {
      dragCounter.current.set(stageKey, 0);
      if (dragOverStage === stageKey) setDragOverStage(null);
    }
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: DragEvent, stageKey: PipelineStage) => {
    e.preventDefault();
    const dealId = e.dataTransfer.getData("text/plain");
    if (dealId) {
      const deal = deals.find((d) => d.id === dealId);
      if (deal && deal.pipelineStage !== stageKey) {
        onUpdateStage(dealId, stageKey);
        const stageName = pipelineStages.find((s) => s.key === stageKey)?.label;
        toast.success(`${deal.startup} moved to ${stageName}`);
      }
    }
    setDraggedDeal(null);
    setDragOverStage(null);
    dragCounter.current.clear();
  };

  // Stage value calculations
  const getStageValue = (stageKey: PipelineStage) => {
    const stageDeals = deals.filter((d) => d.pipelineStage === stageKey);
    const total = stageDeals.reduce((s, d) => s + d.raisingNum, 0);
    return total >= 1e6 ? `$${(total / 1e6).toFixed(1)}M` : `$${(total / 1e3).toFixed(0)}K`;
  };

  // Urgency indicator
  const getUrgencyColor = (deal: Deal) => {
    if (deal.daysLeft <= 5) return "border-l-red-500";
    if (deal.daysLeft <= 14) return "border-l-amber-500";
    return "border-l-transparent";
  };

  return (
    <div className="space-y-4">
      {/* Pipeline summary bar */}
      <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-3 overflow-x-auto">
        {activeStages.map((stage, i) => {
          const count = deals.filter((d) => d.pipelineStage === stage.key).length;
          const value = getStageValue(stage.key);
          return (
            <div key={stage.key} className="flex items-center gap-3">
              {i > 0 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/30" />}
              <div className="flex items-center gap-2 shrink-0">
                <div className={`h-3 w-3 rounded-full ${stage.color}`} />
                <div>
                  <p className="text-[10px] font-semibold text-muted-foreground">{stage.label}</p>
                  <p className="text-xs font-bold text-foreground">{count} · {value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Kanban columns */}
      <div className="flex gap-3 overflow-x-auto pb-4">
        {activeStages.map((stage) => {
          const stageDeals = deals.filter((d) => d.pipelineStage === stage.key);
          const isDragOver = dragOverStage === stage.key;

          return (
            <div
              key={stage.key}
              className={`min-w-[280px] flex-1 rounded-xl transition-all duration-200 ${
                isDragOver ? "bg-primary/5 ring-2 ring-primary/20 ring-inset" : ""
              }`}
              onDragEnter={(e) => handleDragEnter(e, stage.key)}
              onDragLeave={(e) => handleDragLeave(e, stage.key)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage.key)}
            >
              {/* Column header */}
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${stage.color}`} />
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {stage.label}
                  </h3>
                  <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {stageDeals.length}
                  </span>
                </div>
              </div>

              {/* Deal cards */}
              <div className="space-y-2 min-h-[120px]">
                <AnimatePresence>
                  {stageDeals.map((deal, i) => {
                    const sc = statusConfig[deal.status];
                    const isDragging = draggedDeal === deal.id;
                    const ddDone = deal.dueDiligence.filter((d) => d.completed).length;
                    const ddTotal = deal.dueDiligence.length;

                    return (
                      <motion.div
                        key={deal.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: isDragging ? 0.4 : 1, y: 0, scale: isDragging ? 0.98 : 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: i * 0.03 }}
                        draggable
                        onDragStart={(e) => handleDragStart(e as unknown as DragEvent, deal.id)}
                        onDragEnd={(e) => handleDragEnd(e as unknown as DragEvent)}
                        className={`group cursor-grab active:cursor-grabbing rounded-lg border border-border border-l-[3px] ${getUrgencyColor(deal)} bg-card p-3 shadow-sm transition-all hover:shadow-md hover:border-primary/30`}
                      >
                        {/* Header with grip + name + actions */}
                        <div className="flex items-start justify-between mb-1.5">
                          <div
                            className="flex items-center gap-1.5 flex-1 cursor-pointer"
                            onClick={() => onDealClick(deal)}
                          >
                            <GripVertical className="h-3.5 w-3.5 shrink-0 text-muted-foreground/30 group-hover:text-muted-foreground/60 cursor-grab" />
                            <h4 className="text-sm font-semibold text-foreground truncate">{deal.startup}</h4>
                            <Badge variant="outline" className={`text-[9px] shrink-0 ${sc.className}`}>{sc.label}</Badge>
                          </div>

                          <div className="flex items-center gap-0.5 shrink-0">
                            <button
                              onClick={(e) => { e.stopPropagation(); onToggleSave(deal.id); }}
                              className="p-0.5 rounded hover:bg-accent transition-colors"
                            >
                              {deal.saved ? (
                                <BookmarkCheck className="h-3.5 w-3.5 text-primary" />
                              ) : (
                                <Bookmark className="h-3.5 w-3.5 text-muted-foreground/40 group-hover:text-muted-foreground" />
                              )}
                            </button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <button className="p-0.5 rounded hover:bg-accent transition-colors">
                                  <MoreHorizontal className="h-3.5 w-3.5 text-muted-foreground/40 group-hover:text-muted-foreground" />
                                </button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-44">
                                <DropdownMenuItem onClick={() => onDealClick(deal)} className="text-xs">
                                  <Eye className="mr-2 h-3.5 w-3.5" /> View details
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => onExpressInterest(deal)} className="text-xs">
                                  <Send className="mr-2 h-3.5 w-3.5" /> Express interest
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => onViewDeck(deal)} className="text-xs">
                                  <FileText className="mr-2 h-3.5 w-3.5" /> View deck
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => onShareDeal(deal)} className="text-xs">
                                  <Share2 className="mr-2 h-3.5 w-3.5" /> Share with team
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-xs font-medium text-muted-foreground">
                                  Move to:
                                </DropdownMenuItem>
                                {activeStages
                                  .filter((s) => s.key !== deal.pipelineStage)
                                  .map((s) => (
                                    <DropdownMenuItem
                                      key={s.key}
                                      onClick={() => {
                                        onUpdateStage(deal.id, s.key);
                                        toast.success(`${deal.startup} moved to ${s.label}`);
                                      }}
                                      className="text-xs pl-6"
                                    >
                                      <div className={`mr-2 h-2 w-2 rounded-full ${s.color}`} />
                                      {s.label}
                                    </DropdownMenuItem>
                                  ))}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => onPassDeal(deal)} className="text-xs text-destructive">
                                  <ThumbsDown className="mr-2 h-3.5 w-3.5" /> Pass on deal
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>

                        {/* One-liner */}
                        <p
                          className="text-[11px] text-muted-foreground mb-2 line-clamp-2 cursor-pointer"
                          onClick={() => onDealClick(deal)}
                        >
                          {deal.oneLiner}
                        </p>

                        {/* Raising + Stage */}
                        <div className="flex items-center justify-between text-[10px] mb-1.5">
                          <span className="font-semibold text-foreground">{deal.raising}</span>
                          <span className="text-muted-foreground">{deal.stage}</span>
                        </div>

                        {/* Match + Days left */}
                        <div className="flex items-center justify-between text-[10px] mb-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-amber-500" />
                            <span className="font-medium text-foreground">{deal.matchScore}%</span>
                          </div>
                          <span className={`font-medium ${
                            deal.daysLeft <= 5 ? "text-red-600" : deal.daysLeft <= 14 ? "text-amber-600" : "text-muted-foreground"
                          }`}>
                            {deal.daysLeft <= 5 && <AlertTriangle className="inline h-3 w-3 mr-0.5" />}
                            {deal.daysLeft}d left
                          </span>
                        </div>

                        {/* Progress bar */}
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className={`h-full rounded-full transition-all ${
                              deal.filled >= 80 ? "bg-red-500" : deal.filled >= 50 ? "bg-amber-500" : "bg-primary"
                            }`}
                            style={{ width: `${deal.filled}%` }}
                          />
                        </div>

                        {/* Bottom stats row */}
                        <div className="mt-2 flex items-center justify-between text-[9px] text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <span className="flex items-center gap-0.5">
                              <Eye className="h-2.5 w-2.5" /> {deal.investorsViewing}
                            </span>
                            <span className="flex items-center gap-0.5">
                              <FileText className="h-2.5 w-2.5" /> {deal.deckViews}
                            </span>
                            {deal.revenue && (
                              <span className="flex items-center gap-0.5 text-green-600 font-medium">
                                <DollarSign className="h-2.5 w-2.5" /> {deal.revenue}
                              </span>
                            )}
                          </div>
                          {ddTotal > 0 && (
                            <span className={`font-medium ${ddDone === ddTotal ? "text-green-600" : ""}`}>
                              DD {ddDone}/{ddTotal}
                            </span>
                          )}
                        </div>

                        {/* Quick action buttons on hover */}
                        <div className="mt-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="default"
                            size="sm"
                            className="h-6 flex-1 text-[10px] rounded"
                            onClick={(e) => { e.stopPropagation(); onExpressInterest(deal); }}
                          >
                            <Send className="mr-0.5 h-2.5 w-2.5" /> Interest
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-6 px-2 text-[10px] rounded"
                            onClick={(e) => { e.stopPropagation(); onViewDeck(deal); }}
                          >
                            <FileText className="h-2.5 w-2.5" />
                          </Button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {/* Empty state / drop zone */}
                {stageDeals.length === 0 && (
                  <div className={`flex h-28 items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
                    isDragOver ? "border-primary bg-primary/5" : "border-border"
                  }`}>
                    <p className="text-[11px] text-muted-foreground">
                      {isDragOver ? "Drop here" : "No deals"}
                    </p>
                  </div>
                )}

                {/* Extra drop target when column has items */}
                {stageDeals.length > 0 && isDragOver && (
                  <div className="flex h-16 items-center justify-center rounded-lg border-2 border-dashed border-primary bg-primary/5">
                    <p className="text-[11px] text-primary font-medium">Drop to move here</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Activity feed */}
      <div className="rounded-xl border border-border bg-card p-4">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-primary" /> Recent Pipeline Activity
        </h3>
        <div className="space-y-2">
          {[
            { icon: Send, text: "You expressed interest in NexaAI", time: "2 hours ago", color: "text-primary" },
            { icon: TrendingUp, text: "GreenStack round is now 91% filled — closing soon", time: "4 hours ago", color: "text-red-600" },
            { icon: Users, text: "Alex P. shared PayFlow with you", time: "5 hours ago", color: "text-blue-600" },
            { icon: FileText, text: "ShopMate deck updated — 3 new slides added", time: "8 hours ago", color: "text-amber-600" },
            { icon: Star, text: "EduFlow match score increased to 75% after thesis update", time: "1 day ago", color: "text-amber-500" },
          ].map((activity, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-accent/50 transition-colors">
              <activity.icon className={`h-3.5 w-3.5 shrink-0 ${activity.color}`} />
              <p className="text-xs text-foreground flex-1">{activity.text}</p>
              <span className="text-[10px] text-muted-foreground shrink-0">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PipelineView;
