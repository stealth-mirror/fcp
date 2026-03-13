import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  ThumbsDown, ArrowRight, CheckCircle, MessageSquare,
} from "lucide-react";
import { Deal } from "@/data/deals";

interface Props {
  deal: Deal | null;
  open: boolean;
  onClose: () => void;
  onPass: (dealId: string, reason: string, feedback: string) => void;
}

const passReasons = [
  "Outside our investment thesis",
  "Stage too early for us",
  "Stage too late for us",
  "Valuation too high",
  "Competitive concerns",
  "Market size too small",
  "Team concerns",
  "Already invested in competitor",
  "Not enough traction",
  "Other",
];

const PassDealModal = ({ deal, open, onClose, onPass }: Props) => {
  const [selectedReason, setSelectedReason] = useState("");
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleReset = () => {
    setSelectedReason("");
    setFeedback("");
    setSubmitted(false);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const handleSubmit = () => {
    if (!deal || !selectedReason) return;
    onPass(deal.id, selectedReason, feedback);
    setSubmitted(true);
  };

  if (!deal) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg flex items-center gap-2">
            {submitted ? (
              <>
                <CheckCircle className="h-5 w-5 text-green-600" /> Deal Passed
              </>
            ) : (
              <>
                <ThumbsDown className="h-5 w-5 text-muted-foreground" /> Pass on {deal.startup}?
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        {!submitted ? (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">Primary reason for passing</p>
              <div className="flex flex-wrap gap-1.5">
                {passReasons.map((reason) => (
                  <button
                    key={reason}
                    onClick={() => setSelectedReason(reason)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                      selectedReason === reason
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/40"
                    }`}
                  >
                    {reason}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1.5">
                Feedback for {deal.founder.split(" ")[0]} (optional)
              </p>
              <Textarea
                placeholder="Share constructive feedback to help the founder improve..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="min-h-[80px] text-sm"
              />
              <p className="mt-1 text-[10px] text-muted-foreground">
                Founders appreciate honest feedback — it helps build long-term relationships
              </p>
            </div>

            <div className="flex justify-between pt-2">
              <Button variant="ghost" onClick={handleClose}>Cancel</Button>
              <Button variant="destructive" onClick={handleSubmit} disabled={!selectedReason}>
                Confirm Pass <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="py-4 text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              {deal.startup} has been moved to your passed deals. {feedback ? `Your feedback has been shared with ${deal.founder.split(" ")[0]}.` : ""}
            </p>

            <div className="rounded-lg border border-border bg-secondary/30 p-3 text-left">
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Quick tip</p>
              <p className="text-xs text-muted-foreground">
                Founders you pass on today may be great investments later. We'll keep you updated if {deal.startup} hits key milestones.
              </p>
            </div>

            <Button onClick={handleClose}>Back to deals</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PassDealModal;
