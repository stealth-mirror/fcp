import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import {
  Calculator, ArrowRight, TrendingUp, DollarSign, Clock,
  Target, AlertCircle, CheckCircle2, Fuel, Rocket,
} from "lucide-react";

const RaiseCalculatorPage = () => {
  const [monthlyBurn, setMonthlyBurn] = useState(50000);
  const [currentCash, setCurrentCash] = useState(100000);
  const [targetRunway, setTargetRunway] = useState(18);
  const [growthRate, setGrowthRate] = useState(15);
  const [monthlyRevenue, setMonthlyRevenue] = useState(10000);
  const [teamSize, setTeamSize] = useState(5);

  const analysis = useMemo(() => {
    const currentRunway = currentCash > 0 ? Math.max(0, currentCash / (monthlyBurn - monthlyRevenue)) : 0;
    const netBurn = monthlyBurn - monthlyRevenue;
    const neededForRunway = netBurn * targetRunway;
    const raiseAmount = Math.max(0, neededForRunway - currentCash);
    const buffer = raiseAmount * 0.2;
    const recommendedRaise = raiseAmount + buffer;

    // Projected revenue at end of runway
    const projectedRevenue = monthlyRevenue * Math.pow(1 + growthRate / 100, targetRunway);
    const projectedARR = projectedRevenue * 12;

    // Suggested valuation (10-15x ARR at seed stage)
    const suggestedValLow = projectedARR * 8;
    const suggestedValHigh = projectedARR * 15;

    // Fundraising timeline
    const urgency = currentRunway < 3 ? "critical" : currentRunway < 6 ? "urgent" : "healthy";
    const fundraisingMonths = recommendedRaise > 2000000 ? 6 : recommendedRaise > 500000 ? 4 : 3;

    return {
      currentRunway: Math.round(currentRunway * 10) / 10,
      netBurn,
      raiseAmount: Math.round(recommendedRaise),
      projectedRevenue: Math.round(projectedRevenue),
      projectedARR: Math.round(projectedARR),
      suggestedValLow: Math.round(suggestedValLow),
      suggestedValHigh: Math.round(suggestedValHigh),
      urgency,
      fundraisingMonths,
      dilution: recommendedRaise > 0 ? Math.round((recommendedRaise / (suggestedValLow + recommendedRaise)) * 100) : 0,
    };
  }, [monthlyBurn, currentCash, targetRunway, growthRate, monthlyRevenue, teamSize]);

  const fmt = (n: number) => {
    if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
    if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
    return `$${n.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="gradient-hero py-10 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-3 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground">
            <Calculator className="mr-1 h-3 w-3" /> Smart Tool
          </Badge>
          <h1 className="mb-3 font-heading text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
            Raise Calculator
          </h1>
          <p className="mx-auto max-w-2xl text-primary-foreground/80 sm:text-lg">
            Calculate exactly how much to raise based on your burn rate, growth, and runway targets.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 py-10">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Inputs */}
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Fuel className="h-4 w-4 text-primary" /> Your Numbers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-xs">Monthly Burn Rate</Label>
                  <Input
                    type="number"
                    value={monthlyBurn}
                    onChange={(e) => setMonthlyBurn(Number(e.target.value))}
                    className="mt-1.5"
                  />
                  <Slider value={[monthlyBurn]} onValueChange={([v]) => setMonthlyBurn(v)} min={5000} max={500000} step={5000} className="mt-2" />
                  <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>$5K</span><span>$500K</span></div>
                </div>

                <div>
                  <Label className="text-xs">Monthly Revenue</Label>
                  <Input type="number" value={monthlyRevenue} onChange={(e) => setMonthlyRevenue(Number(e.target.value))} className="mt-1.5" />
                  <Slider value={[monthlyRevenue]} onValueChange={([v]) => setMonthlyRevenue(v)} min={0} max={200000} step={1000} className="mt-2" />
                </div>

                <div>
                  <Label className="text-xs">Cash in Bank</Label>
                  <Input type="number" value={currentCash} onChange={(e) => setCurrentCash(Number(e.target.value))} className="mt-1.5" />
                </div>

                <Separator />

                <div>
                  <Label className="text-xs">MoM Growth Rate (%)</Label>
                  <div className="mt-1.5 flex items-center gap-3">
                    <Slider value={[growthRate]} onValueChange={([v]) => setGrowthRate(v)} min={0} max={50} step={1} className="flex-1" />
                    <span className="w-12 text-right text-sm font-bold text-primary">{growthRate}%</span>
                  </div>
                </div>

                <div>
                  <Label className="text-xs">Target Runway (months)</Label>
                  <div className="mt-1.5 flex items-center gap-3">
                    <Slider value={[targetRunway]} onValueChange={([v]) => setTargetRunway(v)} min={6} max={36} step={1} className="flex-1" />
                    <span className="w-12 text-right text-sm font-bold text-primary">{targetRunway}mo</span>
                  </div>
                </div>

                <div>
                  <Label className="text-xs">Team Size</Label>
                  <Input type="number" value={teamSize} onChange={(e) => setTeamSize(Number(e.target.value))} className="mt-1.5" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="space-y-6 lg:col-span-3">
            {/* Urgency Banner */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Card className={`border-2 ${
                analysis.urgency === "critical" ? "border-destructive/50 bg-destructive/5" :
                analysis.urgency === "urgent" ? "border-amber-500/50 bg-amber-50" :
                "border-emerald-500/50 bg-emerald-50"
              }`}>
                <CardContent className="flex items-center gap-4 py-5">
                  {analysis.urgency === "critical" ? (
                    <AlertCircle className="h-8 w-8 text-destructive" />
                  ) : analysis.urgency === "urgent" ? (
                    <Clock className="h-8 w-8 text-amber-500" />
                  ) : (
                    <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                  )}
                  <div>
                    <div className="text-sm font-bold text-foreground">
                      {analysis.urgency === "critical" ? "🚨 Critical — Start raising NOW" :
                       analysis.urgency === "urgent" ? "⚠️ Start fundraising soon" :
                       "✅ Healthy runway"}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Current runway: {analysis.currentRunway} months • Net burn: {fmt(analysis.netBurn)}/mo
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Key Metrics */}
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Recommended Raise", value: fmt(analysis.raiseAmount), icon: DollarSign, desc: "Including 20% buffer", color: "text-primary" },
                { label: "Estimated Dilution", value: `${analysis.dilution}%`, icon: Target, desc: "At suggested low valuation", color: "text-amber-500" },
                { label: "Projected MRR", value: fmt(analysis.projectedRevenue), icon: TrendingUp, desc: `At ${targetRunway} months`, color: "text-emerald-500" },
                { label: "Fundraising Timeline", value: `~${analysis.fundraisingMonths} months`, icon: Clock, desc: "Expected time to close", color: "text-purple-500" },
              ].map((m, i) => (
                <motion.div key={m.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <Card>
                    <CardContent className="py-5">
                      <div className="flex items-start gap-3">
                        <m.icon className={`h-6 w-6 ${m.color}`} />
                        <div>
                          <div className="text-xs text-muted-foreground">{m.label}</div>
                          <div className="text-2xl font-bold text-foreground">{m.value}</div>
                          <div className="text-[10px] text-muted-foreground">{m.desc}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Suggested Valuation */}
            <Card>
              <CardContent className="py-5">
                <h4 className="mb-3 font-heading text-sm font-bold">Suggested Valuation Range</h4>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="mb-2 h-3 rounded-full bg-secondary">
                      <div className="h-3 rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: "60%" }} />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{fmt(analysis.suggestedValLow)}</span>
                      <span className="font-bold text-foreground">{fmt(Math.round((analysis.suggestedValLow + analysis.suggestedValHigh) / 2))}</span>
                      <span>{fmt(analysis.suggestedValHigh)}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Based on 8-15x projected ARR of {fmt(analysis.projectedARR)} at {targetRunway} months
                </p>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
              <CardContent className="py-6 text-center">
                <Rocket className="mx-auto mb-3 h-8 w-8" />
                <h4 className="mb-1 font-heading text-base font-bold">Ready to raise {fmt(analysis.raiseAmount)}?</h4>
                <p className="mb-4 text-xs opacity-80">Match with investors who write checks in your range — for free</p>
                <Button variant="secondary" asChild>
                  <a href="/signup">Find Investors <ArrowRight className="ml-2 h-4 w-4" /></a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RaiseCalculatorPage;
