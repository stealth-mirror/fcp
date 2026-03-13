import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  ExternalLink, MapPin, Users, TrendingUp, Bookmark, BookmarkCheck,
  Send, Globe, AlertTriangle, CheckCircle, Clock, FileText, MessageSquare,
  Shield, Link2, Star,
} from "lucide-react";
import { Deal, statusConfig, pipelineStages } from "@/data/deals";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

interface Props {
  deal: Deal | null;
  open: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onUpdateStage: (id: string, stage: Deal["pipelineStage"]) => void;
  onToggleDD: (dealId: string, ddId: string) => void;
  onAddNote: (dealId: string, text: string) => void;
  onExpressInterest: (deal: Deal) => void;
  onViewDeck: (deal: Deal) => void;
  onPassDeal: (deal: Deal) => void;
  onShareDeal: (deal: Deal) => void;
}

const DealDetailDrawer = ({ deal, open, onClose, onToggleSave, onUpdateStage, onToggleDD, onAddNote, onExpressInterest, onViewDeck, onPassDeal, onShareDeal }: Props) => {
  const [newNote, setNewNote] = useState("");

  if (!deal) return null;

  const sc = statusConfig[deal.status];
  const ddCompleted = deal.dueDiligence.filter((d) => d.completed).length;
  const ddTotal = deal.dueDiligence.length;
  const ddPercent = ddTotal > 0 ? Math.round((ddCompleted / ddTotal) * 100) : 0;

  const handleAddNote = () => {
    if (newNote.trim()) {
      onAddNote(deal.id, newNote.trim());
      setNewNote("");
    }
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-2xl">
        <SheetHeader className="pb-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <SheetTitle className="font-heading text-xl">{deal.startup}</SheetTitle>
                <Badge variant="outline" className={sc.className}>{sc.label}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{deal.oneLiner}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onToggleSave(deal.id)}
              className="shrink-0"
            >
              {deal.saved ? (
                <BookmarkCheck className="h-5 w-5 text-primary" />
              ) : (
                <Bookmark className="h-5 w-5" />
              )}
            </Button>
          </div>

          {/* Quick stats row */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-border p-3 text-center">
              <p className="text-lg font-bold text-foreground">{deal.raising}</p>
              <p className="text-[10px] text-muted-foreground">Raising</p>
            </div>
            <div className="rounded-lg border border-border p-3 text-center">
              <p className="text-lg font-bold text-foreground">{deal.valuation || "N/A"}</p>
              <p className="text-[10px] text-muted-foreground">Valuation</p>
            </div>
            <div className="rounded-lg border border-border p-3 text-center">
              <p className="text-lg font-bold text-primary">{deal.matchScore}%</p>
              <p className="text-[10px] text-muted-foreground">Match Score</p>
            </div>
            <div className="rounded-lg border border-border p-3 text-center">
              <p className="text-lg font-bold text-foreground">{deal.filled}%</p>
              <p className="text-[10px] text-muted-foreground">Round Filled</p>
            </div>
          </div>

          {/* Pipeline stage selector */}
          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs font-medium text-muted-foreground">Pipeline:</span>
            <Select
              value={deal.pipelineStage}
              onValueChange={(val) => onUpdateStage(deal.id, val as Deal["pipelineStage"])}
            >
              <SelectTrigger className="w-40 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pipelineStages.map((s) => (
                  <SelectItem key={s.key} value={s.key} className="text-xs">
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </SheetHeader>

        <Tabs defaultValue="overview" className="mt-2">
          <TabsList className="w-full grid grid-cols-4">
            <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
            <TabsTrigger value="diligence" className="text-xs">
              DD ({ddCompleted}/{ddTotal})
            </TabsTrigger>
            <TabsTrigger value="notes" className="text-xs">
              Notes ({deal.notes.length})
            </TabsTrigger>
            <TabsTrigger value="signals" className="text-xs">Signals</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-5 mt-4">
            {/* Company info */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-foreground">Company Details</h4>
              <div className="grid gap-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  <span><strong className="text-foreground">{deal.founder}</strong> · {deal.teamSize} team members</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{deal.location}</span>
                </div>
                {deal.website && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Globe className="h-3.5 w-3.5" />
                    <a href={`https://${deal.website}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                      {deal.website} <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Link2 className="h-3.5 w-3.5" />
                  <span>Source: {deal.source}</span>
                </div>
                {deal.introPath && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    <span className="text-xs">Intro path: {deal.introPath}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Traction */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-foreground">Traction</h4>
              <div className="grid grid-cols-3 gap-3">
                {deal.revenue && (
                  <div className="rounded-lg bg-secondary/50 p-3 text-center">
                    <p className="text-sm font-bold text-foreground">{deal.revenue}</p>
                    <p className="text-[10px] text-muted-foreground">Revenue</p>
                  </div>
                )}
                {deal.yoyGrowth && (
                  <div className="rounded-lg bg-secondary/50 p-3 text-center">
                    <p className="text-sm font-bold text-green-600">{deal.yoyGrowth}</p>
                    <p className="text-[10px] text-muted-foreground">YoY Growth</p>
                  </div>
                )}
                <div className="rounded-lg bg-secondary/50 p-3 text-center">
                  <p className="text-sm font-bold text-foreground">{deal.stage}</p>
                  <p className="text-[10px] text-muted-foreground">Stage</p>
                </div>
              </div>
            </div>

            {/* Highlights & Risks */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-green-600 flex items-center gap-1">
                  <CheckCircle className="h-3.5 w-3.5" /> Highlights
                </h4>
                <ul className="space-y-1.5">
                  {deal.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-red-600 flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5" /> Risks
                </h4>
                <ul className="space-y-1.5">
                  {deal.risks.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {deal.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-[10px]">{tag}</Badge>
              ))}
            </div>
          </TabsContent>

          {/* Due Diligence Tab */}
          <TabsContent value="diligence" className="mt-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-foreground">Due Diligence Checklist</h4>
              <span className="text-xs text-muted-foreground">{ddPercent}% complete</span>
            </div>
            <Progress value={ddPercent} className="h-2" />

            {deal.dueDiligence.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">No due diligence items yet. Move deal to screening to start.</p>
            ) : (
              <div className="space-y-2">
                {deal.dueDiligence.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-accent/50"
                  >
                    <Checkbox
                      checked={item.completed}
                      onCheckedChange={() => onToggleDD(deal.id, item.id)}
                    />
                    <div className="flex-1">
                      <p className={`text-sm ${item.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                        {item.label}
                      </p>
                      {item.assignee && (
                        <p className="text-[10px] text-muted-foreground">Assigned to {item.assignee}</p>
                      )}
                    </div>
                    {item.completed ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <Clock className="h-4 w-4 text-muted-foreground/50" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Notes Tab */}
          <TabsContent value="notes" className="mt-4 space-y-4">
            <div className="space-y-3">
              {deal.notes.map((note) => (
                <div key={note.id} className="rounded-lg border border-border p-3">
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                      {note.avatar}
                    </div>
                    <span className="text-xs font-medium text-foreground">{note.author}</span>
                    <span className="text-[10px] text-muted-foreground">· {note.timestamp}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{note.text}</p>
                </div>
              ))}
              {deal.notes.length === 0 && (
                <p className="text-sm text-muted-foreground py-6 text-center">No notes yet. Be the first to add one.</p>
              )}
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <Textarea
                placeholder="Add an internal note about this deal..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                className="min-h-[80px] text-sm"
              />
              <Button size="sm" onClick={handleAddNote} disabled={!newNote.trim()}>
                <MessageSquare className="mr-1 h-3.5 w-3.5" /> Add Note
              </Button>
            </div>
          </TabsContent>

          {/* Signals Tab */}
          <TabsContent value="signals" className="mt-4 space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Deal Signals & Activity</h4>

            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Star className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Match Score: {deal.matchScore}%</p>
                  <p className="text-[10px] text-muted-foreground">Based on your investment thesis and past portfolio</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-950">
                  <TrendingUp className="h-4 w-4 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{deal.investorsViewing} investors viewing</p>
                  <p className="text-[10px] text-muted-foreground">{deal.deckViews} deck views · {deal.daysLeft} days remaining</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950">
                  <FileText className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Round {deal.filled}% filled</p>
                  <p className="text-[10px] text-muted-foreground">Last activity: {deal.lastActivity}</p>
                </div>
              </div>

              {deal.introPath && (
                <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 dark:bg-green-950">
                    <Shield className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Warm Introduction</p>
                    <p className="text-[10px] text-muted-foreground">{deal.introPath}</p>
                  </div>
                </div>
              )}
            </div>

            {/* CTA */}
            <div className="flex gap-2 pt-2">
              <Button variant="default" className="flex-1" onClick={() => { onClose(); onExpressInterest(deal); }}>
                <Send className="mr-1.5 h-3.5 w-3.5" /> Express Interest
              </Button>
              <Button variant="outline" onClick={() => { onClose(); onViewDeck(deal); }}>
                <FileText className="mr-1.5 h-3.5 w-3.5" /> View Deck
              </Button>
            </div>
            <div className="flex gap-2 pt-1">
              <Button variant="ghost" className="flex-1 text-xs" onClick={() => { onClose(); onShareDeal(deal); }}>
                Share with team
              </Button>
              <Button variant="ghost" className="flex-1 text-xs text-destructive hover:text-destructive" onClick={() => { onClose(); onPassDeal(deal); }}>
                Pass on deal
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
};

export default DealDetailDrawer;
