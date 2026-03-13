import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  CheckCircle,
  AlertCircle,
  Users,
  Mail,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Copy,
  Linkedin,
  Send,
  Target,
  TrendingUp,
  Loader2,
  Building2,
  Briefcase,
  Globe,
  DollarSign,
  ExternalLink,
} from "lucide-react";
import { computeMatchScore, defaultFounderProfile, type FounderProfile } from "@/lib/matching";
import { toast } from "@/hooks/use-toast";
import type { VCFund } from "@/data/vcsheet";

type Step = "compatibility" | "intro-paths" | "ai-outreach" | "confirmation";

interface MutualConnection {
  id: string;
  name: string;
  avatar: string;
  relationship: string;
  strength: "strong" | "medium" | "weak";
  linkedIn?: string;
}

interface FindIntroModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fund: VCFund | null;
}

// Mock mutual connections data
const getMockConnections = (fundName: string): MutualConnection[] => [
  {
    id: "1",
    name: "Sarah Chen",
    avatar: "SC",
    relationship: `Portfolio founder at ${fundName}`,
    strength: "strong",
    linkedIn: "https://linkedin.com/in/sarachen",
  },
  {
    id: "2",
    name: "Michael Roberts",
    avatar: "MR",
    relationship: "Former colleague, now advisor",
    strength: "medium",
    linkedIn: "https://linkedin.com/in/michaelroberts",
  },
  {
    id: "3",
    name: "Emily Zhang",
    avatar: "EZ",
    relationship: "Met at TechCrunch Disrupt",
    strength: "weak",
  },
];

// AI-generated pitch templates
const generatePitchEmail = (fund: VCFund, founderName: string, startupName: string): string => {
  return `Hi ${fund.name} team,

I'm ${founderName}, founder of ${startupName}. I came across ${fund.name}'s portfolio and was impressed by your focus on ${fund.industries.slice(0, 2).join(" and ")}.

We're building [brief one-liner about your startup]. We're currently at the ${fund.stages[0]} stage and have achieved:
• [Key traction metric 1]
• [Key traction metric 2]
• [Key milestone]

Given your expertise in ${fund.industries[0]}, I believe there's strong alignment with your investment thesis. I'd love to share our deck and explore if there's a fit.

Would you be open to a 20-minute intro call next week?

Best,
${founderName}

P.S. [Personal connection or recent news about the fund]`;
};

const generateIntroRequest = (
  fund: VCFund,
  connection: MutualConnection,
  founderName: string,
  startupName: string
): string => {
  return `Hi ${connection.name.split(" ")[0]},

Hope you're doing well! I noticed you're connected to the ${fund.name} team. I'm currently raising for ${startupName} and think there might be strong alignment with their thesis in ${fund.industries[0]}.

Would you feel comfortable making a warm intro? I'd be happy to send you a brief blurb and our deck to forward along.

No pressure at all if it doesn't feel right — I really appreciate you considering it!

Thanks,
${founderName}`;
};

export function FindIntroModal({ open, onOpenChange, fund }: FindIntroModalProps) {
  const [step, setStep] = useState<Step>("compatibility");
  const [selectedPath, setSelectedPath] = useState<"warm" | "direct">("warm");
  const [selectedConnection, setSelectedConnection] = useState<string>("");
  const [founderName, setFounderName] = useState("Alex Founder");
  const [startupName, setStartupName] = useState("TechStartup AI");
  const [generatedMessage, setGeneratedMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [messageSent, setMessageSent] = useState(false);

  const steps: Step[] = ["compatibility", "intro-paths", "ai-outreach", "confirmation"];
  const currentStepIndex = steps.indexOf(step);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  // Calculate compatibility score
  const matchScore = useMemo(() => {
    if (!fund) return 0;
    return computeMatchScore(
      {
        industries: fund.industries,
        stages: fund.stages,
        geography: fund.geography,
        checksMin: 100000,
        checksMax: 5000000,
      },
      defaultFounderProfile
    );
  }, [fund]);

  const mutualConnections = useMemo(() => {
    return fund ? getMockConnections(fund.name) : [];
  }, [fund]);

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setStep(steps[nextIndex]);
    }
  };

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setStep(steps[prevIndex]);
    }
  };

  const handleGenerateMessage = () => {
    if (!fund) return;
    setIsGenerating(true);
    
    // Simulate AI generation delay
    setTimeout(() => {
      if (selectedPath === "warm" && selectedConnection) {
        const connection = mutualConnections.find((c) => c.id === selectedConnection);
        if (connection) {
          setGeneratedMessage(generateIntroRequest(fund, connection, founderName, startupName));
        }
      } else {
        setGeneratedMessage(generatePitchEmail(fund, founderName, startupName));
      }
      setIsGenerating(false);
    }, 1500);
  };

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(generatedMessage);
    toast({ title: "Copied to clipboard", description: "Message copied successfully" });
  };

  const handleSendMessage = () => {
    setMessageSent(true);
    handleNext();
  };

  const resetModal = () => {
    setStep("compatibility");
    setSelectedPath("warm");
    setSelectedConnection("");
    setGeneratedMessage("");
    setMessageSent(false);
  };

  const handleClose = (open: boolean) => {
    if (!open) resetModal();
    onOpenChange(open);
  };

  if (!fund) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="pb-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary font-heading text-xs font-bold text-primary-foreground">
              {fund.logo}
            </div>
            <div>
              <DialogTitle className="text-left">{fund.name}</DialogTitle>
              <DialogDescription className="text-left text-xs">
                {fund.shortDesc}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Progress indicator */}
        <div className="space-y-2">
          <Progress value={progress} className="h-1.5" />
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>Compatibility</span>
            <span>Intro Path</span>
            <span>AI Outreach</span>
            <span>Done</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Compatibility Check */}
          {step === "compatibility" && (
            <motion.div
              key="compatibility"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 py-4"
            >
              {/* Match Score */}
              <div className="rounded-xl border border-border bg-secondary/30 p-5 text-center">
                <div className="relative mx-auto mb-3 flex h-24 w-24 items-center justify-center">
                  <svg className="absolute h-full w-full -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="42"
                      fill="none"
                      strokeWidth="8"
                      className="stroke-muted"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="42"
                      fill="none"
                      strokeWidth="8"
                      strokeDasharray={`${(matchScore / 100) * 264} 264`}
                      strokeLinecap="round"
                      className={`${
                        matchScore >= 70
                          ? "stroke-green-500"
                          : matchScore >= 40
                          ? "stroke-yellow-500"
                          : "stroke-red-500"
                      }`}
                    />
                  </svg>
                  <span className="font-heading text-2xl font-bold">{matchScore}%</span>
                </div>
                <p className="font-medium text-foreground">
                  {matchScore >= 70
                    ? "Strong Match"
                    : matchScore >= 40
                    ? "Moderate Match"
                    : "Low Match"}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Based on your startup profile vs. {fund.name}'s thesis
                </p>
              </div>

              {/* Compatibility breakdown */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-foreground">Compatibility Breakdown</h4>
                
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-3">
                    <Briefcase className="mt-0.5 h-4 w-4 text-primary" />
                    <div>
                      <p className="text-xs font-medium text-foreground">Industry Focus</p>
                      <p className="text-xs text-muted-foreground">
                        {fund.industries.includes(defaultFounderProfile.industry) ? (
                          <span className="text-green-600">✓ {defaultFounderProfile.industry} matches</span>
                        ) : (
                          <span className="text-yellow-600">Partial match (generalist)</span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-3">
                    <Target className="mt-0.5 h-4 w-4 text-primary" />
                    <div>
                      <p className="text-xs font-medium text-foreground">Stage Alignment</p>
                      <p className="text-xs text-muted-foreground">
                        {fund.stages.includes(defaultFounderProfile.stage) ? (
                          <span className="text-green-600">✓ {defaultFounderProfile.stage} stage supported</span>
                        ) : (
                          <span className="text-red-600">Stage mismatch</span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-3">
                    <Globe className="mt-0.5 h-4 w-4 text-primary" />
                    <div>
                      <p className="text-xs font-medium text-foreground">Geography</p>
                      <p className="text-xs text-muted-foreground">
                        {fund.geography === defaultFounderProfile.geography ||
                        fund.geography === "Global" ? (
                          <span className="text-green-600">✓ {fund.geography}</span>
                        ) : (
                          <span className="text-yellow-600">{fund.geography} focus</span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg border border-border bg-card p-3">
                    <DollarSign className="mt-0.5 h-4 w-4 text-primary" />
                    <div>
                      <p className="text-xs font-medium text-foreground">Check Size</p>
                      <p className="text-xs text-muted-foreground">
                        <span className="text-green-600">✓ {fund.avgCheck}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Warning for low match */}
              {matchScore < 40 && (
                <div className="flex gap-2 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-yellow-600" />
                  <div>
                    <p className="text-xs font-medium text-yellow-700">Lower compatibility detected</p>
                    <p className="text-xs text-yellow-600">
                      This investor may not be the best fit. Consider exploring other options.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <Button onClick={handleNext} className="gap-2">
                  Continue to Intro Options <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Intro Paths */}
          {step === "intro-paths" && (
            <motion.div
              key="intro-paths"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 py-4"
            >
              <RadioGroup
                value={selectedPath}
                onValueChange={(v) => setSelectedPath(v as "warm" | "direct")}
                className="space-y-3"
              >
                {/* Warm Intro Option */}
                <div
                  className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${
                    selectedPath === "warm"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedPath("warm")}
                >
                  <div className="flex items-start gap-3">
                    <RadioGroupItem value="warm" id="warm" className="mt-1" />
                    <div className="flex-1">
                      <Label htmlFor="warm" className="cursor-pointer">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-primary" />
                          <span className="font-semibold">Warm Introduction</span>
                          <Badge className="bg-green-100 text-green-700 text-[10px]">
                            Recommended
                          </Badge>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Get introduced through a mutual connection (3.5x higher response rate)
                        </p>
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Direct Outreach Option */}
                <div
                  className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${
                    selectedPath === "direct"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedPath("direct")}
                >
                  <div className="flex items-start gap-3">
                    <RadioGroupItem value="direct" id="direct" className="mt-1" />
                    <div className="flex-1">
                      <Label htmlFor="direct" className="cursor-pointer">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-primary" />
                          <span className="font-semibold">Direct Outreach</span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Send a personalized cold email directly to the fund
                        </p>
                      </Label>
                    </div>
                  </div>
                </div>
              </RadioGroup>

              {/* Mutual Connections List (shown when warm intro selected) */}
              {selectedPath === "warm" && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-foreground">
                    Your Mutual Connections ({mutualConnections.length})
                  </h4>
                  <div className="space-y-2">
                    {mutualConnections.map((conn) => (
                      <div
                        key={conn.id}
                        className={`cursor-pointer rounded-lg border-2 p-3 transition-all ${
                          selectedConnection === conn.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setSelectedConnection(conn.id)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary font-semibold text-xs text-primary">
                            {conn.avatar}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="truncate text-sm font-medium text-foreground">
                                {conn.name}
                              </p>
                              <Badge
                                variant="outline"
                                className={`text-[10px] ${
                                  conn.strength === "strong"
                                    ? "border-green-500 text-green-600"
                                    : conn.strength === "medium"
                                    ? "border-yellow-500 text-yellow-600"
                                    : "border-muted text-muted-foreground"
                                }`}
                              >
                                {conn.strength}
                              </Badge>
                            </div>
                            <p className="truncate text-xs text-muted-foreground">
                              {conn.relationship}
                            </p>
                          </div>
                          {conn.linkedIn && (
                            <a
                              href={conn.linkedIn}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-muted-foreground hover:text-primary"
                            >
                              <Linkedin className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {mutualConnections.length === 0 && (
                    <div className="rounded-lg border border-dashed border-border p-6 text-center">
                      <Users className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        No mutual connections found. Try direct outreach instead.
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-between pt-2">
                <Button variant="ghost" onClick={handleBack} className="gap-2">
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={selectedPath === "warm" && !selectedConnection}
                  className="gap-2"
                >
                  Continue to AI Outreach <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: AI Outreach */}
          {step === "ai-outreach" && (
            <motion.div
              key="ai-outreach"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 py-4"
            >
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="font-medium text-foreground">
                  {selectedPath === "warm" ? "AI Intro Request Generator" : "AI Cold Email Generator"}
                </span>
              </div>

              {/* Personalization inputs */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="founderName" className="text-xs">Your Name</Label>
                  <Input
                    id="founderName"
                    value={founderName}
                    onChange={(e) => setFounderName(e.target.value)}
                    placeholder="Your name"
                    className="text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="startupName" className="text-xs">Startup Name</Label>
                  <Input
                    id="startupName"
                    value={startupName}
                    onChange={(e) => setStartupName(e.target.value)}
                    placeholder="Your startup"
                    className="text-sm"
                  />
                </div>
              </div>

              {/* Generate button */}
              {!generatedMessage && (
                <Button
                  onClick={handleGenerateMessage}
                  disabled={isGenerating}
                  className="w-full gap-2"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating personalized message...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Generate {selectedPath === "warm" ? "Intro Request" : "Cold Email"}
                    </>
                  )}
                </Button>
              )}

              {/* Generated message */}
              {generatedMessage && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      Generated Message
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCopyMessage}
                      className="h-7 gap-1 px-2 text-xs"
                    >
                      <Copy className="h-3 w-3" /> Copy
                    </Button>
                  </div>
                  <Textarea
                    value={generatedMessage}
                    onChange={(e) => setGeneratedMessage(e.target.value)}
                    className="min-h-[200px] text-sm"
                    placeholder="Your message will appear here..."
                  />
                  <p className="text-xs text-muted-foreground">
                    ✏️ Feel free to edit the message before sending
                  </p>
                </div>
              )}

              <div className="flex justify-between pt-2">
                <Button variant="ghost" onClick={handleBack} className="gap-2">
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={handleSendMessage}
                  disabled={!generatedMessage}
                  className="gap-2"
                >
                  <Send className="h-4 w-4" /> Mark as Sent & Continue
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Confirmation */}
          {step === "confirmation" && (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mb-2 font-heading text-xl font-bold text-foreground">
                Outreach Initiated!
              </h3>
              <p className="mb-6 text-sm text-muted-foreground">
                {selectedPath === "warm"
                  ? `Your intro request to ${fund.name} via your connection has been prepared.`
                  : `Your cold email to ${fund.name} has been prepared.`}
              </p>

              <div className="mx-auto max-w-sm space-y-3 rounded-xl border border-border bg-secondary/30 p-4 text-left">
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="font-medium text-foreground">Next Steps</span>
                </div>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-3 w-3 shrink-0 text-green-600" />
                    {selectedPath === "warm"
                      ? "Send the intro request to your connection"
                      : "Send the email to the fund"}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-3 w-3 shrink-0 text-green-600" />
                    Follow up within 5-7 days if no response
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-3 w-3 shrink-0 text-green-600" />
                    Track this outreach in your CRM
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <Button variant="outline" onClick={() => handleClose(false)}>
                  Close
                </Button>
                <Button asChild className="gap-2">
                  <a href={fund.website} target="_blank" rel="noopener noreferrer">
                    Visit {fund.name} <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
