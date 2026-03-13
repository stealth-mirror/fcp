import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, CheckCircle } from "lucide-react";
import DevMockPanel from "@/components/DevMockPanel";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type UserRole = "founder" | "investor" | "advisor" | null;
type FounderStep = 1 | 2 | 3;
type InvestorStep = 1 | 2 | 3 | 4;

const roles = [
  { id: "founder" as const, label: "I'm a Founder", primary: true },
  { id: "investor" as const, label: "I'm a VC, angel, scout, accelerator", primary: false },
  { id: "advisor" as const, label: "I'm a fundraising advisor", primary: false },
];

const discoveryOptions = [
  "Google Search",
  "LinkedIn",
  "Twitter / X",
  "Friend / Colleague",
  "Blog / Article",
  "Podcast",
  "Other",
];

const industries = [
  "AI / Machine Learning",
  "SaaS",
  "Fintech",
  "Healthcare",
  "E-commerce",
  "Edtech",
  "Climate / Cleantech",
  "Web3 / Blockchain",
  "Marketplace",
  "Consumer",
  "Other",
];

const stages = [
  "Pre-seed",
  "Seed",
  "Series A",
  "Series B",
  "Series C+",
];

const investorTypes = [
  "VC firm",
  "Solo angel",
  "Angel network",
  "RBF",
  "Incubator, accelerator, startup studio",
  "Other",
];

const investorRoles = [
  "Scout",
  "Analyst",
  "Associate",
  "Sr Associate",
  "VP",
  "Principal",
  "Partner",
  "GP/MD",
  "Portfolio Success",
  "Admin (IR, Ops...)",
  "Other",
];

const mockFirms = [
  "Accel Partners",
  "Andreessen Horowitz",
  "Benchmark Capital",
  "Bessemer Venture Partners",
  "First Round Capital",
  "Founders Fund",
  "General Catalyst",
  "Greylock Partners",
  "Index Ventures",
  "Kleiner Perkins",
  "Lightspeed Venture Partners",
  "NEA",
  "Sequoia Capital",
  "Tiger Global",
  "Union Square Ventures",
  "Y Combinator",
];

const stepLabels = ["Your Profile", "Your Company", "Finish"];

const StepIndicator = ({ currentStep }: { currentStep: FounderStep }) => (
  <div className="flex items-center justify-center gap-0 mb-10">
    {stepLabels.map((label, i) => {
      const stepNum = i + 1;
      const isActive = stepNum === currentStep;
      const isCompleted = stepNum < currentStep;
      return (
        <div key={label} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold transition-all ${
                isCompleted
                  ? "border-primary bg-primary text-primary-foreground"
                  : isActive
                  ? "border-primary text-primary"
                  : "border-muted-foreground/30 text-muted-foreground/50"
              }`}
            >
              {isCompleted ? <Check className="h-4 w-4" /> : stepNum}
            </div>
            <span
              className={`mt-1.5 text-[11px] font-semibold uppercase tracking-wider ${
                isActive ? "text-primary" : isCompleted ? "text-primary" : "text-muted-foreground/50"
              }`}
            >
              {label}
            </span>
          </div>
          {i < stepLabels.length - 1 && (
            <div
              className={`mx-2 h-0.5 w-16 ${
                isCompleted ? "bg-primary" : "bg-muted-foreground/20"
              }`}
            />
          )}
        </div>
      );
    })}
  </div>
);

const SignupPage = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [founderStep, setFounderStep] = useState<FounderStep>(1);

  // Step 1 — Profile
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [twitter, setTwitter] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [discovery, setDiscovery] = useState("");

  // Step 2 — Company
  const [companyName, setCompanyName] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [industry, setIndustry] = useState("");
  const [stage, setStage] = useState("");
  const [raising, setRaising] = useState("");
  const [pitch, setPitch] = useState("");

  const handleBack = () => {
    if (selectedRole === "founder" && founderStep > 1) {
      setFounderStep((s) => (s - 1) as FounderStep);
    } else if (selectedRole === "investor" && investorStep > 1) {
      if (investorStep === 2) {
        setInvestorRole("");
        setFirmSearch("");
        setSelectedFirm("");
        setFirmNotListed(false);
        setCustomFirmName("");
      }
      setInvestorStep((s) => (s - 1) as InvestorStep);
    } else {
      setSelectedRole(null);
      setFounderStep(1);
      setInvestorStep(1);
    }
  };

  const handleProfileNext = (e: React.FormEvent) => {
    e.preventDefault();
    setFounderStep(2);
  };

  const handleCompanyNext = (e: React.FormEvent) => {
    e.preventDefault();
    setFounderStep(3);
  };

  // Investor flow
  const [investorStep, setInvestorStep] = useState<InvestorStep>(1);
  const [investorType, setInvestorType] = useState("");
  const [investorRole, setInvestorRole] = useState("");
  const [firmSearch, setFirmSearch] = useState("");
  const [selectedFirm, setSelectedFirm] = useState("");
  const [showFirmResults, setShowFirmResults] = useState(false);
  const [firmNotListed, setFirmNotListed] = useState(false);
  const [customFirmName, setCustomFirmName] = useState("");

  const filteredFirms = firmSearch.length > 0
    ? mockFirms.filter((f) => f.toLowerCase().includes(firmSearch.toLowerCase()))
    : [];

  // Non-founder simple signup
  const [name, setName] = useState("");
  const [investorLastName, setInvestorLastName] = useState("");
  const [simpleEmail, setSimpleEmail] = useState("");
  const [simplePassword, setSimplePassword] = useState("");
  const [simpleConfirmPassword, setSimpleConfirmPassword] = useState("");

  const handleInvestorProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInvestorStep(4);
  };

  // Mock panel helpers
  const mockFillFounderStep1 = () => {
    setFirstName("Jane");
    setLastName("Doe");
    setLinkedin("https://linkedin.com/in/janedoe");
    setTwitter("@janedoe");
    setEmail("jane@mystartup.com");
    setPassword("password123");
    setConfirmPassword("password123");
    setDiscovery("LinkedIn");
  };
  const mockFillFounderStep2 = () => {
    setCompanyName("Acme AI");
    setCompanyWebsite("https://acme-ai.com");
    setIndustry("AI / Machine Learning");
    setStage("Seed");
    setRaising("1500000");
    setPitch("We help startups find investors using AI matching");
  };
  const mockFillInvestorStep3 = () => {
    setName("John");
    setInvestorLastName("Smith");
    setSimpleEmail("john@sequoia.com");
    setSimplePassword("password123");
    setSimpleConfirmPassword("password123");
  };
  const mockReset = () => {
    setSelectedRole(null);
    setFounderStep(1);
    setInvestorStep(1);
    setFirstName(""); setLastName(""); setLinkedin(""); setTwitter("");
    setEmail(""); setPassword(""); setConfirmPassword(""); setDiscovery("");
    setCompanyName(""); setCompanyWebsite(""); setIndustry(""); setStage("");
    setRaising(""); setPitch("");
    setInvestorType(""); setInvestorRole(""); setFirmSearch(""); setSelectedFirm("");
    setFirmNotListed(false); setCustomFirmName("");
    setName(""); setInvestorLastName(""); setSimpleEmail(""); setSimplePassword(""); setSimpleConfirmPassword("");
  };
  const mockJumpToRole = (role: "founder" | "investor" | "advisor") => {
    setSelectedRole(role);
    if (role === "founder") { setInvestorStep(1); }
    if (role === "investor") { setFounderStep(1); setInvestorType("VC firm"); }
    if (role === "advisor") { setFounderStep(1); setInvestorStep(1); }
  };
  const mockJumpToFounderStep = (step: 1 | 2 | 3) => {
    setSelectedRole("founder");
    setFounderStep(step);
  };
  const mockJumpToInvestorStep = (step: 1 | 2 | 3 | 4) => {
    setSelectedRole("investor");
    if (step >= 2) { setInvestorType("VC firm"); }
    if (step >= 3) { setInvestorRole("Partner"); setSelectedFirm("Sequoia Capital"); setFirmSearch("Sequoia Capital"); }
    setInvestorStep(step);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
        <AnimatePresence mode="wait">
          {/* ── Step 0: Role Selection ── */}
          {!selectedRole && (
            <motion.div
              key="role-select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex w-full max-w-md flex-col items-center text-center"
            >
              <h1 className="mb-8 font-heading text-3xl font-bold text-foreground">
                Join <span className="text-gradient">FundBridge</span> for free
              </h1>
              <div className="flex w-full flex-col gap-4">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`w-full rounded-xl border-2 px-6 py-4 text-base font-semibold transition-all duration-200 ${
                      role.primary
                        ? "gradient-cta border-transparent text-primary-foreground shadow-lg hover:shadow-xl hover:scale-[1.02]"
                        : "border-border bg-card text-foreground hover:border-primary hover:bg-accent"
                    }`}
                  >
                    {role.label}
                  </button>
                ))}
              </div>
              <p className="mt-8 text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="font-medium text-primary hover:underline">
                  Log in
                </Link>
              </p>
            </motion.div>
          )}

          {/* ── Founder Multi-Step Flow ── */}
          {selectedRole === "founder" && (
            <motion.div
              key={`founder-step-${founderStep}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl"
            >
              <StepIndicator currentStep={founderStep} />

              {/* Step 1: Profile */}
              {founderStep === 1 && (
                <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
                  <h2 className="mb-6 text-center font-heading text-2xl font-bold text-foreground">
                    Create your profile
                  </h2>
                  <form onSubmit={handleProfileNext} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="first-name">
                          First name <span className="text-destructive">*</span>
                        </Label>
                        <Input id="first-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="mt-1" required />
                      </div>
                      <div>
                        <Label htmlFor="last-name">
                          Last name <span className="text-destructive">*</span>
                        </Label>
                        <Input id="last-name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="mt-1" required />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="linkedin">LinkedIn profile</Label>
                      <Input id="linkedin" placeholder="https://www.linkedin.com/..." value={linkedin} onChange={(e) => setLinkedin(e.target.value)} className="mt-1" />
                    </div>

                    <div>
                      <Label htmlFor="twitter">Twitter handle</Label>
                      <Input id="twitter" placeholder="@YourHandle" value={twitter} onChange={(e) => setTwitter(e.target.value)} className="mt-1" />
                    </div>

                    <div>
                      <Label htmlFor="signup-email">
                        Email address <span className="text-destructive">*</span>
                      </Label>
                      <Input id="signup-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" required />
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        Use a professional email e.g. <span className="text-primary">marco@mystartup.com ✓</span>
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="signup-password">
                          Password <span className="text-destructive">*</span>
                        </Label>
                        <Input id="signup-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1" required minLength={8} />
                      </div>
                      <div>
                        <Label htmlFor="confirm-password">
                          Confirm password <span className="text-destructive">*</span>
                        </Label>
                        <Input id="confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="mt-1" required minLength={8} />
                      </div>
                    </div>

                    <div>
                      <Label>
                        How did you discover FundBridge? <span className="text-destructive">*</span>
                      </Label>
                      <Select value={discovery} onValueChange={setDiscovery} required>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Please select an option" />
                        </SelectTrigger>
                        <SelectContent>
                          {discoveryOptions.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      <span className="text-destructive">*</span> mandatory fields
                    </p>

                    <div className="flex items-center justify-center gap-4 pt-2">
                      <Button type="button" variant="ghost" onClick={handleBack}>
                        ← Back
                      </Button>
                      <Button type="submit" variant="hero">
                        Next <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </form>
                </div>
              )}

              {/* Step 2: Company */}
              {founderStep === 2 && (
                <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
                  <h2 className="mb-6 text-center font-heading text-2xl font-bold text-foreground">
                    Tell us about your company
                  </h2>
                  <form onSubmit={handleCompanyNext} className="space-y-5">
                    <div>
                      <Label htmlFor="company-name">
                        Company name <span className="text-destructive">*</span>
                      </Label>
                      <Input id="company-name" placeholder="Acme Inc." value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="mt-1" required />
                    </div>

                    <div>
                      <Label htmlFor="company-website">Company website</Label>
                      <Input id="company-website" placeholder="https://acme.com" value={companyWebsite} onChange={(e) => setCompanyWebsite(e.target.value)} className="mt-1" />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label>
                          Industry <span className="text-destructive">*</span>
                        </Label>
                        <Select value={industry} onValueChange={setIndustry} required>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select industry" />
                          </SelectTrigger>
                          <SelectContent>
                            {industries.map((ind) => (
                              <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>
                          Stage <span className="text-destructive">*</span>
                        </Label>
                        <Select value={stage} onValueChange={setStage} required>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select stage" />
                          </SelectTrigger>
                          <SelectContent>
                            {stages.map((s) => (
                              <SelectItem key={s} value={s}>{s}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="raising">How much are you raising? ($)</Label>
                      <Input id="raising" type="number" placeholder="e.g. 1500000" value={raising} onChange={(e) => setRaising(e.target.value)} className="mt-1" />
                    </div>

                    <div>
                      <Label htmlFor="pitch">One-line pitch</Label>
                      <Input id="pitch" placeholder="We help X do Y by Z" value={pitch} onChange={(e) => setPitch(e.target.value)} className="mt-1" />
                    </div>

                    <div className="flex items-center justify-center gap-4 pt-2">
                      <Button type="button" variant="ghost" onClick={handleBack}>
                        ← Back
                      </Button>
                      <Button type="submit" variant="hero">
                        Next <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </form>
                </div>
              )}

              {/* Step 3: Finish */}
              {founderStep === 3 && (
                <div className="rounded-2xl border border-border bg-card p-8 shadow-lg text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="mb-3 font-heading text-2xl font-bold text-foreground">
                    You're all set, {firstName}!
                  </h2>
                  <p className="mb-8 text-muted-foreground">
                    Your account is ready. Start exploring investors and submitting your pitch deck.
                  </p>
                  <div className="flex flex-col items-center gap-3">
                    <Button variant="hero" className="w-full max-w-xs" asChild>
                      <Link to="/investors">
                        Browse investors <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" asChild>
                      <Link to="/">Go to homepage</Link>
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ── Advisor Info Screen ── */}
          {selectedRole === "advisor" && (
            <motion.div
              key="advisor-info"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-3xl"
            >
              <h1 className="mb-3 text-center font-heading text-2xl font-bold text-foreground">
                For fundraising advisors & investment bankers:
              </h1>

              <div className="mt-10 grid gap-8 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-8">
                  <h3 className="mb-4 font-heading text-lg font-bold text-foreground">To find new clients:</h3>
                  <p className="text-sm text-muted-foreground">
                    Please register to our sister website{" "}
                    <a href="#" className="font-medium text-primary hover:underline">FundraisingAdvisors.app</a>{" "}
                    (also free).
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-card p-8">
                  <h3 className="mb-4 font-heading text-lg font-bold text-foreground">To raise funds for your clients:</h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    For now, each startup needs to register individually on FundBridge.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    A new "Advisor mode" is coming soon.{" "}
                    <a href="#" className="font-medium text-primary hover:underline">Join the waitlist here</a>.
                  </p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button variant="ghost" onClick={handleBack}>
                  ← Back to role selection
                </Button>
              </div>
            </motion.div>
          )}

          {/* ── Investor Multi-Step Flow ── */}
          {selectedRole === "investor" && (
            <motion.div
              key={`investor-step-${investorStep}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex w-full max-w-md flex-col items-center text-center"
            >
              <h1 className="mb-2 font-heading text-2xl font-bold text-foreground">
                Join <span className="text-gradient">FundBridge</span> for free
              </h1>

              {/* Step 1: Investor Type */}
              {investorStep === 1 && (
                <div className="mt-8 w-full">
                  <p className="mb-4 text-sm text-muted-foreground">What type of investor are you?</p>
                  <Select value={investorType} onValueChange={(val) => { setInvestorType(val); setInvestorStep(2); }}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select your investor type" />
                    </SelectTrigger>
                    <SelectContent>
                      {investorTypes.map((t) => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="mt-6">
                    <Button variant="ghost" onClick={handleBack}>← Back</Button>
                  </div>
                </div>
              )}

              {/* Step 2: Role + Firm */}
              {investorStep === 2 && (
                <div className="mt-8 w-full space-y-4">
                  <p className="mb-2 text-sm text-muted-foreground">Pick your role and select your firm</p>

                  <Select value={investorRole} onValueChange={setInvestorRole}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Your role" />
                    </SelectTrigger>
                    <SelectContent>
                      {investorRoles.map((r) => (
                        <SelectItem key={r} value={r}>{r}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {investorRole && !firmNotListed && (
                    <div className="relative">
                      <div className="relative">
                        <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                        </svg>
                        <Input
                          placeholder="Search for a firm"
                          value={firmSearch}
                          onChange={(e) => { setFirmSearch(e.target.value); setShowFirmResults(true); setSelectedFirm(""); }}
                          className="pl-10"
                          onFocus={() => setShowFirmResults(true)}
                        />
                      </div>
                      {showFirmResults && filteredFirms.length > 0 && (
                        <div className="absolute z-10 mt-1 w-full rounded-lg border border-border bg-card shadow-lg max-h-48 overflow-y-auto">
                          {filteredFirms.map((firm) => (
                            <button
                              key={firm}
                              onClick={() => { setSelectedFirm(firm); setFirmSearch(firm); setShowFirmResults(false); }}
                              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-foreground hover:bg-accent transition-colors"
                            >
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-xs font-bold text-primary">
                                {firm.charAt(0)}
                              </div>
                              {firm}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {firmNotListed && (
                    <div>
                      <Input
                        placeholder="Enter your firm name"
                        value={customFirmName}
                        onChange={(e) => setCustomFirmName(e.target.value)}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-center gap-4 pt-2">
                    <Button variant="ghost" onClick={handleBack}>← Back</Button>
                    {!firmNotListed && (
                      <button
                        onClick={() => { setFirmNotListed(true); setFirmSearch(""); setSelectedFirm(""); }}
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        + My firm is not on the list
                      </button>
                    )}
                  </div>

                  {(selectedFirm || (firmNotListed && customFirmName)) && (
                    <Button
                      variant="hero"
                      className="w-full"
                      onClick={() => setInvestorStep(3)}
                    >
                      Next <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  )}
                </div>
              )}

              {/* Step 3: Profile Form */}
              {investorStep === 3 && (
                <div className="mt-6 w-full rounded-2xl border border-border bg-card p-8 shadow-lg text-left">
                  <h2 className="mb-6 text-center font-heading text-xl font-bold text-foreground">Create your profile</h2>
                  <form onSubmit={handleInvestorProfileSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label>First name <span className="text-destructive">*</span></Label>
                        <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1" required />
                      </div>
                      <div>
                        <Label>Last name <span className="text-destructive">*</span></Label>
                        <Input value={investorLastName} onChange={(e) => setInvestorLastName(e.target.value)} className="mt-1" required />
                      </div>
                    </div>
                    <div>
                      <Label>Email <span className="text-destructive">*</span></Label>
                      <Input type="email" placeholder="you@example.com" value={simpleEmail} onChange={(e) => setSimpleEmail(e.target.value)} className="mt-1" required />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label>Password <span className="text-destructive">*</span></Label>
                        <Input type="password" placeholder="Min. 8 characters" value={simplePassword} onChange={(e) => setSimplePassword(e.target.value)} className="mt-1" required minLength={8} />
                      </div>
                      <div>
                        <Label>Confirm password <span className="text-destructive">*</span></Label>
                        <Input type="password" placeholder="Min. 8 characters" value={simpleConfirmPassword} onChange={(e) => setSimpleConfirmPassword(e.target.value)} className="mt-1" required minLength={8} />
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-4 pt-2">
                      <Button type="button" variant="ghost" onClick={handleBack}>← Back</Button>
                      <Button type="submit" variant="hero">
                        Get deal flow for free <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </form>
                </div>
              )}

              {/* Step 4: Investor Success */}
              {investorStep === 4 && (
                <div className="mt-6 w-full rounded-2xl border border-border bg-card p-8 shadow-lg text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="mb-3 font-heading text-2xl font-bold text-foreground">
                    Welcome, {name}!
                  </h2>
                  <p className="mb-2 text-muted-foreground">
                    Your investor profile has been created successfully.
                  </p>
                  <p className="mb-8 text-sm text-muted-foreground">
                    You'll now receive curated deal flow from top founders raising capital.
                  </p>
                  <div className="flex flex-col items-center gap-3">
                    <Button variant="hero" className="w-full max-w-xs" asChild>
                      <Link to="/deal-room">
                        Go to Deal Room <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="ghost" asChild>
                      <Link to="/for-investors">Explore investor features</Link>
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* DEV-ONLY: Mock Admin Panel — Do NOT export to GitHub */}
      {import.meta.env.DEV && (
        <DevMockPanel
          onFillFounderStep1={mockFillFounderStep1}
          onFillFounderStep2={mockFillFounderStep2}
          onFillInvestorStep3={mockFillInvestorStep3}
          onJumpToRole={mockJumpToRole}
          onJumpToFounderStep={mockJumpToFounderStep}
          onJumpToInvestorStep={mockJumpToInvestorStep}
          onReset={mockReset}
          currentRole={selectedRole}
          currentFounderStep={founderStep}
          currentInvestorStep={investorStep}
        />
      )}
    </div>
  );
};

export default SignupPage;
