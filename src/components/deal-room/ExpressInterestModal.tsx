import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send, CheckCircle, ArrowRight, Calendar, MessageSquare,
  DollarSign, Target, Zap, Clock, Users,
} from "lucide-react";
import { Deal } from "@/data/deals";

type InterestLevel = "exploratory" | "serious" | "commit";
type Step = 1 | 2 | 3 | 4;

interface Props {
  deal: Deal | null;
  open: boolean;
  onClose: () => void;
  onSubmit: (dealId: string, data: InterestData) => void;
}

export type InterestData = {
  level: InterestLevel;
  checkSize: string;
  message: string;
  availableSlots: string[];
  shareProfile: boolean;
};

const interestLevels: { id: InterestLevel; label: string; desc: string; icon: typeof Target }[] = [
  { id: "exploratory", label: "Exploratory", desc: "I'd like to learn more about the company and space", icon: Target },
  { id: "serious", label: "Serious Interest", desc: "This fits our thesis — I want to move to diligence", icon: Zap },
  { id: "commit", label: "Ready to Commit", desc: "I'd like to discuss terms and potentially lead/co-lead", icon: DollarSign },
];

const checkSizeOptions = [
  "$25K – $50K",
  "$50K – $100K",
  "$100K – $250K",
  "$250K – $500K",
  "$500K – $1M",
  "$1M – $2M",
  "$2M+",
];

const timeSlots = [
  "Mon 10:00 AM",
  "Mon 2:00 PM",
  "Tue 11:00 AM",
  "Tue 3:00 PM",
  "Wed 10:00 AM",
  "Wed 1:00 PM",
  "Thu 11:00 AM",
  "Thu 4:00 PM",
  "Fri 10:00 AM",
  "Fri 2:00 PM",
];

const ExpressInterestModal = ({ deal, open, onClose, onSubmit }: Props) => {
  const [step, setStep] = useState<Step>(1);
  const [level, setLevel] = useState<InterestLevel | null>(null);
  const [checkSize, setCheckSize] = useState("");
  const [message, setMessage] = useState("");
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [shareProfile, setShareProfile] = useState(true);

  const handleReset = () => {
    setStep(1);
    setLevel(null);
    setCheckSize("");
    setMessage("");
    setSelectedSlots([]);
    setShareProfile(true);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const handleSubmit = () => {
    if (!deal || !level) return;
    onSubmit(deal.id, {
      level,
      checkSize,
      message,
      availableSlots: selectedSlots,
      shareProfile,
    });
    setStep(4);
  };

  const toggleSlot = (slot: string) => {
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  if (!deal) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg">
            {step < 4 ? `Express Interest in ${deal.startup}` : "Interest Submitted!"}
          </DialogTitle>
        </DialogHeader>

        {/* Step indicator */}
        {step < 4 && (
          <div className="flex items-center gap-1 mb-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold transition-all ${
                  s < step ? "bg-primary text-primary-foreground" :
                  s === step ? "border-2 border-primary text-primary" :
                  "border border-muted-foreground/30 text-muted-foreground/50"
                }`}>
                  {s < step ? <CheckCircle className="h-3.5 w-3.5" /> : s}
                </div>
                {s < 3 && <div className={`mx-1 h-0.5 w-8 ${s < step ? "bg-primary" : "bg-muted-foreground/20"}`} />}
              </div>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* Step 1: Interest Level */}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-3">
              <p className="text-sm text-muted-foreground">How would you describe your interest level?</p>
              <div className="space-y-2">
                {interestLevels.map((il) => (
                  <button
                    key={il.id}
                    onClick={() => setLevel(il.id)}
                    className={`flex w-full items-start gap-3 rounded-xl border-2 p-4 text-left transition-all ${
                      level === il.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      level === il.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                    }`}>
                      <il.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{il.label}</p>
                      <p className="text-xs text-muted-foreground">{il.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <Label className="text-xs">Potential check size</Label>
                <div className="flex flex-wrap gap-1.5">
                  {checkSizeOptions.map((cs) => (
                    <button
                      key={cs}
                      onClick={() => setCheckSize(cs)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                        checkSize === cs
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground hover:bg-accent"
                      }`}
                    >
                      {cs}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <Button onClick={() => setStep(2)} disabled={!level}>
                  Next <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Message + Profile */}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div>
                <Label className="text-xs">Message to {deal.founder} (optional)</Label>
                <Textarea
                  placeholder={`Hi ${deal.founder.split(" ")[0]}, I'm interested in learning more about ${deal.startup}...`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 min-h-[100px] text-sm"
                />
                <p className="mt-1 text-[10px] text-muted-foreground">A personalized note increases response rates by 3x</p>
              </div>

              <div className="rounded-lg border border-border p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs font-medium text-foreground">Share your investor profile</p>
                      <p className="text-[10px] text-muted-foreground">Fund name, thesis, portfolio, check size</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShareProfile(!shareProfile)}
                    className={`relative h-5 w-9 rounded-full transition-colors ${shareProfile ? "bg-primary" : "bg-muted-foreground/30"}`}
                  >
                    <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${shareProfile ? "translate-x-4" : "translate-x-0.5"}`} />
                  </button>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <Button variant="ghost" onClick={() => setStep(1)}>← Back</Button>
                <Button onClick={() => setStep(3)}>
                  Next <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Schedule availability */}
          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <Label className="text-sm font-semibold">Share your availability (optional)</Label>
                </div>
                <p className="text-xs text-muted-foreground mb-3">
                  Select times you're free for an intro call. {deal.founder.split(" ")[0]} will see your availability and can book directly.
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => toggleSlot(slot)}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                        selectedSlots.includes(slot)
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      <Clock className="mr-1 inline h-3 w-3" />
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="rounded-xl border border-border bg-secondary/30 p-4 space-y-2">
                <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">Summary</h4>
                <div className="grid gap-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Deal</span>
                    <span className="font-medium text-foreground">{deal.startup}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Interest Level</span>
                    <Badge variant="outline" className="text-[10px]">
                      {interestLevels.find((il) => il.id === level)?.label}
                    </Badge>
                  </div>
                  {checkSize && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Check Size</span>
                      <span className="font-medium text-foreground">{checkSize}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Profile Shared</span>
                    <span className="font-medium text-foreground">{shareProfile ? "Yes" : "No"}</span>
                  </div>
                  {selectedSlots.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time Slots</span>
                      <span className="font-medium text-foreground">{selectedSlots.length} selected</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <Button variant="ghost" onClick={() => setStep(2)}>← Back</Button>
                <Button variant="hero" onClick={handleSubmit}>
                  <Send className="mr-1.5 h-3.5 w-3.5" /> Submit Interest
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <motion.div key="s4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-950">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground">Interest submitted!</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {deal.founder.split(" ")[0]} has been notified and will typically respond within 24-48 hours.
                </p>
              </div>

              <div className="rounded-xl border border-border p-4 text-left space-y-3">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">What happens next</h4>
                <div className="space-y-2.5">
                  {[
                    { icon: MessageSquare, text: `${deal.founder.split(" ")[0]} reviews your profile & message`, status: "In progress" },
                    { icon: Calendar, text: "Intro call scheduled (if time slots matched)", status: "Pending" },
                    { icon: Target, text: "Due diligence & data room access", status: "Upcoming" },
                    { icon: DollarSign, text: "Term sheet discussion", status: "Later" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        i === 0 ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"
                      }`}>
                        <item.icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-foreground">{item.text}</p>
                      </div>
                      <Badge variant="outline" className={`text-[9px] ${
                        i === 0 ? "border-primary/30 text-primary" : ""
                      }`}>{item.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 justify-center pt-2">
                <Button variant="outline" onClick={handleClose}>
                  Back to deals
                </Button>
                <Button variant="default" onClick={handleClose}>
                  View My Pipeline
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default ExpressInterestModal;
