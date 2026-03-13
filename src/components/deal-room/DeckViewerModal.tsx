import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft, ChevronRight, Download, Share2, MessageSquare,
  Maximize2, ExternalLink, FileText, Clock, Bookmark,
} from "lucide-react";
import { Deal } from "@/data/deals";

interface Props {
  deal: Deal | null;
  open: boolean;
  onClose: () => void;
}

type SlideNote = {
  slideIndex: number;
  text: string;
  timestamp: string;
};

// Mock pitch deck slides
const generateSlides = (deal: Deal) => [
  { id: 1, title: "Cover", content: deal.startup, subtitle: deal.oneLiner, type: "cover" as const },
  { id: 2, title: "Problem", content: "The market faces significant inefficiencies that cost businesses millions annually", subtitle: "A $50B+ market ripe for disruption", type: "text" as const },
  { id: 3, title: "Solution", content: deal.oneLiner, subtitle: "Our platform delivers 10x improvement over existing solutions", type: "text" as const },
  { id: 4, title: "Market Size", content: "TAM: $50B → SAM: $8B → SOM: $800M", subtitle: "Growing at 25% CAGR", type: "metrics" as const },
  { id: 5, title: "Traction", content: deal.revenue || "Early stage", subtitle: deal.yoyGrowth ? `${deal.yoyGrowth} year-over-year growth` : "Building momentum", type: "metrics" as const },
  { id: 6, title: "Business Model", content: "SaaS subscription + usage-based pricing", subtitle: "85% gross margins, 130% NRR", type: "text" as const },
  { id: 7, title: "Team", content: `${deal.founder} + ${deal.teamSize - 1} team members`, subtitle: "Previously at top tech companies", type: "team" as const },
  { id: 8, title: "Competition", content: "Differentiated by proprietary technology and go-to-market strategy", subtitle: "Clear moat through data network effects", type: "text" as const },
  { id: 9, title: "Financials", content: `Raising ${deal.raising} at ${deal.valuation || "competitive valuation"}`, subtitle: `Round ${deal.filled}% committed`, type: "metrics" as const },
  { id: 10, title: "Ask", content: `${deal.raising} ${deal.stage} Round`, subtitle: "Use of funds: 60% Engineering, 25% GTM, 15% Ops", type: "ask" as const },
];

const DeckViewerModal = ({ deal, open, onClose }: Props) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideNotes, setSlideNotes] = useState<SlideNote[]>([]);
  const [noteInput, setNoteInput] = useState("");
  const [showNotes, setShowNotes] = useState(false);
  const [timeSpent] = useState(() => {
    // Mock time tracking
    return Array(10).fill(0).map(() => Math.floor(Math.random() * 45) + 5);
  });

  if (!deal) return null;

  const slides = generateSlides(deal);
  const slide = slides[currentSlide];

  const handlePrev = () => setCurrentSlide((p) => Math.max(0, p - 1));
  const handleNext = () => setCurrentSlide((p) => Math.min(slides.length - 1, p + 1));

  const handleAddNote = () => {
    if (!noteInput.trim()) return;
    setSlideNotes((prev) => [
      ...prev,
      { slideIndex: currentSlide, text: noteInput.trim(), timestamp: "Just now" },
    ]);
    setNoteInput("");
  };

  const currentSlideNotes = slideNotes.filter((n) => n.slideIndex === currentSlide);

  // Slide color schemes
  const slideColors: Record<string, string> = {
    cover: "from-primary to-primary/80",
    text: "from-slate-800 to-slate-700 dark:from-slate-700 dark:to-slate-600",
    metrics: "from-blue-800 to-indigo-700 dark:from-blue-700 dark:to-indigo-600",
    team: "from-emerald-800 to-teal-700 dark:from-emerald-700 dark:to-teal-600",
    ask: "from-amber-700 to-orange-600 dark:from-amber-600 dark:to-orange-500",
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[95vh] p-0 overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-3">
            <FileText className="h-4 w-4 text-primary" />
            <div>
              <DialogHeader className="p-0">
                <DialogTitle className="text-sm font-semibold">{deal.startup} — Pitch Deck</DialogTitle>
              </DialogHeader>
              <p className="text-[10px] text-muted-foreground">{slides.length} slides · {deal.stage} · {deal.raising}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Button variant="ghost" size="icon" className="h-8 w-8" title="Bookmark">
              <Bookmark className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" title="Share with team">
              <Share2 className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" title="Download PDF">
              <Download className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={showNotes ? "default" : "ghost"}
              size="icon"
              className="h-8 w-8"
              onClick={() => setShowNotes(!showNotes)}
              title="Toggle notes"
            >
              <MessageSquare className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <div className="flex">
          {/* Main slide area */}
          <div className={`flex-1 flex flex-col ${showNotes ? "border-r border-border" : ""}`}>
            {/* Slide */}
            <div className="relative flex-1 flex items-center justify-center bg-muted/30 p-6 min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.2 }}
                  className={`w-full max-w-2xl aspect-[16/9] rounded-xl bg-gradient-to-br ${slideColors[slide.type]} p-8 sm:p-12 flex flex-col justify-center shadow-xl`}
                >
                  <Badge className="mb-4 w-fit bg-white/20 text-white border-white/30 text-[10px]">
                    {slide.title}
                  </Badge>
                  <h2 className="text-white font-heading text-xl sm:text-3xl font-bold mb-3">
                    {slide.content}
                  </h2>
                  <p className="text-white/70 text-sm sm:text-base">{slide.subtitle}</p>

                  {/* Slide number */}
                  <div className="absolute bottom-3 right-4 text-white/40 text-[10px]">
                    {currentSlide + 1} / {slides.length}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation arrows */}
              <button
                onClick={handlePrev}
                disabled={currentSlide === 0}
                className="absolute left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-card/80 shadow-lg backdrop-blur-sm border border-border transition-all hover:bg-card disabled:opacity-30"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                disabled={currentSlide === slides.length - 1}
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-card/80 shadow-lg backdrop-blur-sm border border-border transition-all hover:bg-card disabled:opacity-30"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Slide thumbnails */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-border p-3 bg-card">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlide(i)}
                  className={`shrink-0 rounded-md border-2 px-2.5 py-1.5 text-[10px] font-medium transition-all ${
                    i === currentSlide
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-transparent bg-secondary text-muted-foreground hover:bg-accent"
                  }`}
                >
                  {i + 1}. {s.title}
                </button>
              ))}
            </div>
          </div>

          {/* Notes panel */}
          {showNotes && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="flex flex-col w-[280px] bg-card"
            >
              <div className="border-b border-border px-4 py-3">
                <h3 className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5 text-primary" />
                  Notes — Slide {currentSlide + 1}
                </h3>
                <div className="flex items-center gap-1.5 mt-1">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground">Time on slide: {timeSpent[currentSlide]}s</span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2 min-h-[200px]">
                {currentSlideNotes.length === 0 && (
                  <p className="text-[11px] text-muted-foreground text-center py-8">No notes for this slide yet</p>
                )}
                {currentSlideNotes.map((note, i) => (
                  <div key={i} className="rounded-lg bg-secondary/50 p-2.5">
                    <p className="text-xs text-foreground">{note.text}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">{note.timestamp}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-border p-3 space-y-2">
                <Textarea
                  placeholder="Add a note about this slide..."
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  className="min-h-[60px] text-xs"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleAddNote(); }
                  }}
                />
                <Button size="sm" className="w-full text-xs" onClick={handleAddNote} disabled={!noteInput.trim()}>
                  Add Note
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeckViewerModal;
