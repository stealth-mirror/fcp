import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Deal, statusConfig } from "@/data/deals";
import {
  Eye, FileText, Clock, Send, AlertTriangle,
  Bookmark, BookmarkCheck, Star, MapPin,
} from "lucide-react";

interface Props {
  deal: Deal;
  index: number;
  onDealClick: (deal: Deal) => void;
  onToggleSave: (id: string) => void;
  onExpressInterest: (deal: Deal) => void;
  onViewDeck: (deal: Deal) => void;
}

const DealCard = ({ deal, index, onDealClick, onToggleSave, onExpressInterest, onViewDeck }: Props) => {
  const sc = statusConfig[deal.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg hover:shadow-primary/5 sm:rounded-2xl cursor-pointer"
      onClick={() => onDealClick(deal)}
    >
      {/* Urgency banner */}
      {deal.status !== "active" && (
        <div className={`flex items-center justify-between px-4 py-1.5 text-[10px] font-semibold sm:px-5 sm:py-2 sm:text-xs ${
          deal.status === "closing" ? "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400" : "bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-400"
        }`}>
          <span className="flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            {deal.status === "closing" ? "Round closing!" : "High interest"}
          </span>
          <span>{deal.daysLeft}d left</span>
        </div>
      )}

      <div className="p-4 sm:p-5">
        {/* Header */}
        <div className="mb-1 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-sm font-bold text-foreground sm:text-lg">{deal.startup}</h3>
              <Badge variant="outline" className={`text-[10px] ${sc.className}`}>{sc.label}</Badge>
            </div>
            <p className="text-xs text-muted-foreground sm:text-sm">{deal.founder} · {deal.industry}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={(e) => { e.stopPropagation(); onToggleSave(deal.id); }}
              className="p-1 rounded-md hover:bg-accent transition-colors"
            >
              {deal.saved ? (
                <BookmarkCheck className="h-4 w-4 text-primary" />
              ) : (
                <Bookmark className="h-4 w-4 text-muted-foreground" />
              )}
            </button>
            <span className="shrink-0 rounded-full bg-blue-100 dark:bg-blue-950 px-2 py-0.5 text-xs font-bold text-primary sm:px-3 sm:py-1 sm:text-sm">
              {deal.raising}
            </span>
          </div>
        </div>

        {/* One liner */}
        <p className="mb-3 text-[11px] text-muted-foreground line-clamp-2 sm:text-xs">{deal.oneLiner}</p>

        {/* Match score + location */}
        <div className="mb-3 flex items-center gap-3 text-[10px] sm:text-xs">
          <span className="flex items-center gap-1 font-medium text-amber-600">
            <Star className="h-3 w-3" /> {deal.matchScore}% match
          </span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-3 w-3" /> {deal.location}
          </span>
        </div>

        {/* Round progress */}
        <div className="mb-3 sm:mb-4">
          <div className="mb-1 flex items-center justify-between text-[10px] sm:text-xs">
            <span className="font-medium text-foreground">Round {deal.filled}% filled</span>
            <span className="text-muted-foreground">{deal.stage}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary sm:h-2.5">
            <motion.div
              className={`h-full rounded-full ${
                deal.filled >= 80 ? "bg-red-500" : deal.filled >= 50 ? "bg-amber-500" : "bg-primary"
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${deal.filled}%` }}
              transition={{ duration: 0.8, delay: index * 0.08 }}
            />
          </div>
        </div>

        {/* Traction badges */}
        {(deal.revenue || deal.yoyGrowth) && (
          <div className="mb-3 flex gap-2">
            {deal.revenue && (
              <span className="rounded-md bg-green-50 dark:bg-green-950 px-2 py-0.5 text-[10px] font-medium text-green-700 dark:text-green-400">
                {deal.revenue}
              </span>
            )}
            {deal.yoyGrowth && (
              <span className="rounded-md bg-blue-50 dark:bg-blue-950 px-2 py-0.5 text-[10px] font-medium text-blue-700 dark:text-blue-400">
                ↑ {deal.yoyGrowth} YoY
              </span>
            )}
          </div>
        )}

        {/* Metrics */}
        <div className="mb-3 grid grid-cols-3 gap-1.5 sm:mb-4 sm:gap-2">
          <div className="rounded-lg bg-secondary/50 p-1.5 text-center sm:p-2">
            <div className="flex items-center justify-center gap-1 text-[10px] text-muted-foreground sm:text-xs">
              <Eye className="h-3 w-3" />
              <span>{deal.investorsViewing}</span>
            </div>
            <p className="text-[9px] text-muted-foreground sm:text-[10px]">Viewing</p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-1.5 text-center sm:p-2">
            <div className="flex items-center justify-center gap-1 text-[10px] text-muted-foreground sm:text-xs">
              <FileText className="h-3 w-3" />
              <span>{deal.deckViews}</span>
            </div>
            <p className="text-[9px] text-muted-foreground sm:text-[10px]">Deck views</p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-1.5 text-center sm:p-2">
            <div className="flex items-center justify-center gap-1 text-[10px] text-muted-foreground sm:text-xs">
              <Clock className="h-3 w-3" />
              <span>{deal.daysLeft}d</span>
            </div>
            <p className="text-[9px] text-muted-foreground sm:text-[10px]">Remaining</p>
          </div>
        </div>

        <div className="mb-3 text-[10px] text-muted-foreground sm:mb-4 sm:text-xs">
          Last activity: {deal.lastActivity}
        </div>

        <div className="flex gap-2">
          <Button
            variant="default"
            size="sm"
            className="flex-1 rounded-lg text-xs sm:text-sm"
            onClick={(e) => { e.stopPropagation(); onExpressInterest(deal); }}
          >
            <Send className="mr-1 h-3 w-3" /> Express interest
          </Button>
          <Button variant="outline" size="sm" className="rounded-lg" onClick={(e) => { e.stopPropagation(); onViewDeck(deal); }}>
            <FileText className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default DealCard;
