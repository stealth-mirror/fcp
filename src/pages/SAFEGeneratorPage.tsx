import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import {
  FileText, ArrowRight, ArrowLeft, CheckCircle2, Download,
  Shield, Scale, Sparkles, AlertCircle, Info,
} from "lucide-react";

type SAFEConfig = {
  safeType: "post-money" | "pre-money";
  valuationCap: string;
  discount: string;
  hasDiscount: boolean;
  hasMFN: boolean;
  investmentAmount: string;
  companyName: string;
  investorName: string;
  state: string;
  proRata: boolean;
};

const steps = ["SAFE Type", "Terms", "Parties", "Review & Generate"];

const SAFEGeneratorPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [config, setConfig] = useState<SAFEConfig>({
    safeType: "post-money",
    valuationCap: "",
    discount: "",
    hasDiscount: false,
    hasMFN: false,
    investmentAmount: "",
    companyName: "",
    investorName: "",
    state: "Delaware",
    proRata: true,
  });

  const updateConfig = (updates: Partial<SAFEConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 0));

  const formatCurrency = (val: string) => {
    const num = parseInt(val.replace(/\D/g, ""));
    return isNaN(num) ? "" : `$${num.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="gradient-hero py-10 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-3 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground">
            <Scale className="mr-1 h-3 w-3" /> Legal Templates
          </Badge>
          <h1 className="mb-3 font-heading text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
            SAFE Note Generator
          </h1>
          <p className="mx-auto max-w-2xl text-primary-foreground/80 sm:text-lg">
            Generate standard YC SAFE agreements in minutes. Choose your terms, fill in details, download instantly.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4 py-10">
        {/* Stepper */}
        <div className="mb-10 flex items-center justify-center gap-2">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                i <= currentStep ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
              }`}>
                {i < currentStep ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
              </div>
              <span className={`hidden text-xs font-medium sm:inline ${i <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>
                {step}
              </span>
              {i < steps.length - 1 && <div className={`h-0.5 w-8 ${i < currentStep ? "bg-primary" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          {currentStep === 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Choose SAFE Type</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <RadioGroup value={config.safeType} onValueChange={(v) => updateConfig({ safeType: v as "post-money" | "pre-money" })}>
                  <div className={`flex items-start gap-4 rounded-xl border-2 p-5 transition-colors ${config.safeType === "post-money" ? "border-primary bg-primary/5" : "border-border"}`}>
                    <RadioGroupItem value="post-money" id="post" className="mt-1" />
                    <div>
                      <Label htmlFor="post" className="text-base font-bold cursor-pointer">Post-Money SAFE</Label>
                      <p className="mt-1 text-sm text-muted-foreground">
                        The standard YC SAFE. Valuation cap applies after the investment. Clear ownership math. <strong>Recommended for most raises.</strong>
                      </p>
                      <Badge className="mt-2" variant="secondary">Most Common</Badge>
                    </div>
                  </div>
                  <div className={`flex items-start gap-4 rounded-xl border-2 p-5 transition-colors ${config.safeType === "pre-money" ? "border-primary bg-primary/5" : "border-border"}`}>
                    <RadioGroupItem value="pre-money" id="pre" className="mt-1" />
                    <div>
                      <Label htmlFor="pre" className="text-base font-bold cursor-pointer">Pre-Money SAFE</Label>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Valuation cap is set before the investment. May result in more dilution for investors if multiple SAFEs are issued.
                      </p>
                    </div>
                  </div>
                </RadioGroup>

                <div className="rounded-lg border border-border bg-secondary/50 p-4">
                  <div className="flex items-start gap-2">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <p className="text-xs text-muted-foreground">
                      <strong>Not sure which to pick?</strong> Post-Money SAFEs are the industry standard since 2018. They give investors clear ownership percentages and are what most VCs expect to see.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Set Your Terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label>Valuation Cap</Label>
                  <Input
                    placeholder="e.g., $5,000,000"
                    value={config.valuationCap ? formatCurrency(config.valuationCap) : ""}
                    onChange={(e) => updateConfig({ valuationCap: e.target.value.replace(/\D/g, "") })}
                    className="mt-1.5"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">Maximum company valuation at which the SAFE converts</p>
                </div>

                <div>
                  <Label>Investment Amount</Label>
                  <Input
                    placeholder="e.g., $250,000"
                    value={config.investmentAmount ? formatCurrency(config.investmentAmount) : ""}
                    onChange={(e) => updateConfig({ investmentAmount: e.target.value.replace(/\D/g, "") })}
                    className="mt-1.5"
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Include Discount Rate</Label>
                    <p className="text-xs text-muted-foreground">Apply a discount on conversion price</p>
                  </div>
                  <Switch checked={config.hasDiscount} onCheckedChange={(v) => updateConfig({ hasDiscount: v })} />
                </div>

                {config.hasDiscount && (
                  <div>
                    <Label>Discount Rate (%)</Label>
                    <Input
                      placeholder="e.g., 20"
                      value={config.discount}
                      onChange={(e) => updateConfig({ discount: e.target.value })}
                      className="mt-1.5"
                      type="number"
                      min="0"
                      max="50"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Most Favored Nation (MFN)</Label>
                    <p className="text-xs text-muted-foreground">Investor gets the best terms of any future SAFE</p>
                  </div>
                  <Switch checked={config.hasMFN} onCheckedChange={(v) => updateConfig({ hasMFN: v })} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Pro-Rata Rights</Label>
                    <p className="text-xs text-muted-foreground">Right to participate in the next round</p>
                  </div>
                  <Switch checked={config.proRata} onCheckedChange={(v) => updateConfig({ proRata: v })} />
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Party Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label>Company Name</Label>
                  <Input
                    placeholder="e.g., Acme Inc."
                    value={config.companyName}
                    onChange={(e) => updateConfig({ companyName: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label>Investor Name</Label>
                  <Input
                    placeholder="e.g., Jane Smith"
                    value={config.investorName}
                    onChange={(e) => updateConfig({ investorName: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label>Governing State</Label>
                  <Select value={config.state} onValueChange={(v) => updateConfig({ state: v })}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["Delaware", "California", "New York", "Texas", "Washington"].map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="rounded-lg border border-amber-500/30 bg-amber-50 p-4">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <p className="text-xs text-amber-800">
                      This template generates a standard SAFE based on YC's open-source templates. We recommend having a lawyer review before signing.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 3 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Review & Generate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "SAFE Type", value: config.safeType === "post-money" ? "Post-Money" : "Pre-Money" },
                      { label: "Valuation Cap", value: config.valuationCap ? formatCurrency(config.valuationCap) : "Not set" },
                      { label: "Investment", value: config.investmentAmount ? formatCurrency(config.investmentAmount) : "Not set" },
                      { label: "Discount", value: config.hasDiscount ? `${config.discount}%` : "None" },
                      { label: "MFN", value: config.hasMFN ? "Yes" : "No" },
                      { label: "Pro-Rata", value: config.proRata ? "Yes" : "No" },
                      { label: "Company", value: config.companyName || "Not set" },
                      { label: "Investor", value: config.investorName || "Not set" },
                      { label: "State", value: config.state },
                    ].map((item) => (
                      <div key={item.label} className="rounded-lg bg-secondary p-3">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{item.label}</div>
                        <div className="mt-0.5 text-sm font-semibold text-foreground">{item.value}</div>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="flex flex-col items-center gap-3 py-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-heading text-base font-bold">Your SAFE is ready</h4>
                    <p className="text-center text-xs text-muted-foreground">
                      Download your customized SAFE agreement as a PDF. Always have legal counsel review before signing.
                    </p>
                    <div className="flex gap-3">
                      <Button variant="hero" size="lg" onClick={() => {
                        const doc = `SAFE AGREEMENT\n\n${config.safeType === "post-money" ? "Post-Money" : "Pre-Money"} SAFE\n\nCompany: ${config.companyName || "[Company Name]"}\nInvestor: ${config.investorName || "[Investor Name]"}\nValuation Cap: ${config.valuationCap ? formatCurrency(config.valuationCap) : "[TBD]"}\nInvestment Amount: ${config.investmentAmount ? formatCurrency(config.investmentAmount) : "[TBD]"}\n${config.hasDiscount ? `Discount: ${config.discount}%\n` : ""}${config.hasMFN ? "MFN: Yes\n" : ""}${config.proRata ? "Pro-Rata Rights: Yes\n" : ""}\nGoverning Law: State of ${config.state}\n\nThis document is generated based on standard YC SAFE templates. Please consult legal counsel before execution.`;
                        const blob = new Blob([doc], { type: "text/plain" });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = `SAFE_${config.companyName || "agreement"}.txt`;
                        a.click();
                        URL.revokeObjectURL(url);
                      }}>
                        <Download className="mr-2 h-4 w-4" /> Download SAFE
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Navigation */}
        <div className="mt-6 flex justify-between">
          <Button variant="outline" disabled={currentStep === 0} onClick={prevStep}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
          {currentStep < steps.length - 1 && (
            <Button variant="hero" onClick={nextStep}>
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-center">
          {[
            { icon: Shield, text: "Based on YC's SAFE templates" },
            { icon: Scale, text: "Lawyer-reviewed structure" },
            { icon: Sparkles, text: "100% free to generate" },
          ].map((b) => (
            <div key={b.text} className="flex items-center gap-2 text-xs text-muted-foreground">
              <b.icon className="h-4 w-4 text-primary" /> {b.text}
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SAFEGeneratorPage;
