import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  PieChart, ArrowRight, TrendingDown, Users, DollarSign,
  Plus, Trash2, BarChart3,
} from "lucide-react";

type Investor = {
  id: string;
  name: string;
  amount: number;
  type: "safe" | "priced";
  cap: number;
  discount: number;
};

const defaultInvestors: Investor[] = [
  { id: "1", name: "Angel Investor 1", amount: 100000, type: "safe", cap: 5000000, discount: 20 },
  { id: "2", name: "Pre-Seed Fund", amount: 250000, type: "safe", cap: 8000000, discount: 0 },
  { id: "3", name: "Lead VC", amount: 1000000, type: "priced", cap: 10000000, discount: 0 },
];

const RoundSimulatorPage = () => {
  const [investors, setInvestors] = useState<Investor[]>(defaultInvestors);
  const [preMoneyVal, setPreMoneyVal] = useState(10000000);
  const [optionPool, setOptionPool] = useState(10);
  const [founderShares, setFounderShares] = useState(10000000);

  const addInvestor = () => {
    setInvestors((prev) => [
      ...prev,
      { id: `i-${Date.now()}`, name: `Investor ${prev.length + 1}`, amount: 100000, type: "safe", cap: 8000000, discount: 0 },
    ]);
  };

  const removeInvestor = (id: string) => {
    setInvestors((prev) => prev.filter((i) => i.id !== id));
  };

  const updateInvestor = (id: string, updates: Partial<Investor>) => {
    setInvestors((prev) => prev.map((i) => (i.id === id ? { ...i, ...updates } : i)));
  };

  const simulation = useMemo(() => {
    const totalRaise = investors.reduce((acc, i) => acc + i.amount, 0);
    const postMoney = preMoneyVal + totalRaise;
    const optionPoolShares = (optionPool / 100) * founderShares;
    const totalShares = founderShares + optionPoolShares;

    const investorOwnership = investors.map((inv) => {
      let effectiveVal = preMoneyVal;
      if (inv.type === "safe" && inv.cap > 0) {
        effectiveVal = Math.min(preMoneyVal, inv.cap);
      }
      if (inv.discount > 0) {
        effectiveVal = effectiveVal * (1 - inv.discount / 100);
      }
      const ownership = (inv.amount / (effectiveVal + totalRaise)) * 100;
      return { ...inv, ownership: Math.round(ownership * 100) / 100 };
    });

    const totalInvestorOwnership = investorOwnership.reduce((acc, i) => acc + i.ownership, 0);
    const founderOwnership = 100 - totalInvestorOwnership - optionPool;

    return {
      totalRaise,
      postMoney,
      investorOwnership,
      founderOwnership: Math.round(founderOwnership * 100) / 100,
      totalInvestorOwnership: Math.round(totalInvestorOwnership * 100) / 100,
    };
  }, [investors, preMoneyVal, optionPool, founderShares]);

  const fmt = (n: number) => {
    if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
    if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
    return `$${n.toLocaleString()}`;
  };

  const ownershipData = [
    { label: "Founders", pct: simulation.founderOwnership, color: "bg-primary" },
    ...simulation.investorOwnership.map((inv, i) => ({
      label: inv.name,
      pct: inv.ownership,
      color: ["bg-emerald-500", "bg-amber-500", "bg-purple-500", "bg-pink-500", "bg-cyan-500"][i % 5],
    })),
    { label: "Option Pool", pct: optionPool, color: "bg-muted-foreground/30" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="gradient-hero py-10 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-3 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground">
            <PieChart className="mr-1 h-3 w-3" /> Dilution Modeling
          </Badge>
          <h1 className="mb-3 font-heading text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
            Round Simulator
          </h1>
          <p className="mx-auto max-w-2xl text-primary-foreground/80 sm:text-lg">
            Model SAFE vs. priced rounds. See exactly how much dilution each scenario creates.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Inputs */}
          <div className="space-y-6 lg:col-span-2">
            {/* Round Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Round Settings</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-3">
                <div>
                  <Label className="text-xs">Pre-Money Valuation</Label>
                  <Input type="number" value={preMoneyVal} onChange={(e) => setPreMoneyVal(Number(e.target.value))} className="mt-1.5" />
                </div>
                <div>
                  <Label className="text-xs">Option Pool (%)</Label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <Slider value={[optionPool]} onValueChange={([v]) => setOptionPool(v)} min={0} max={25} step={1} className="flex-1" />
                    <span className="w-10 text-right text-sm font-bold">{optionPool}%</span>
                  </div>
                </div>
                <div>
                  <Label className="text-xs">Founder Shares</Label>
                  <Input type="number" value={founderShares} onChange={(e) => setFounderShares(Number(e.target.value))} className="mt-1.5" />
                </div>
              </CardContent>
            </Card>

            {/* Investors */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Investors</CardTitle>
                <Button variant="outline" size="sm" onClick={addInvestor}>
                  <Plus className="mr-1 h-3 w-3" /> Add
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {investors.map((inv) => (
                  <motion.div key={inv.id} layout className="rounded-lg border border-border p-4">
                    <div className="grid gap-3 sm:grid-cols-5">
                      <div>
                        <Label className="text-[10px]">Name</Label>
                        <Input value={inv.name} onChange={(e) => updateInvestor(inv.id, { name: e.target.value })} className="mt-1 h-8 text-xs" />
                      </div>
                      <div>
                        <Label className="text-[10px]">Amount</Label>
                        <Input type="number" value={inv.amount} onChange={(e) => updateInvestor(inv.id, { amount: Number(e.target.value) })} className="mt-1 h-8 text-xs" />
                      </div>
                      <div>
                        <Label className="text-[10px]">Type</Label>
                        <select
                          value={inv.type}
                          onChange={(e) => updateInvestor(inv.id, { type: e.target.value as "safe" | "priced" })}
                          className="mt-1 h-8 w-full rounded-md border border-input bg-background px-2 text-xs"
                        >
                          <option value="safe">SAFE</option>
                          <option value="priced">Priced</option>
                        </select>
                      </div>
                      <div>
                        <Label className="text-[10px]">Val Cap</Label>
                        <Input type="number" value={inv.cap} onChange={(e) => updateInvestor(inv.id, { cap: Number(e.target.value) })} className="mt-1 h-8 text-xs" disabled={inv.type === "priced"} />
                      </div>
                      <div className="flex items-end gap-2">
                        <div className="flex-1">
                          <Label className="text-[10px]">Discount %</Label>
                          <Input type="number" value={inv.discount} onChange={(e) => updateInvestor(inv.id, { discount: Number(e.target.value) })} className="mt-1 h-8 text-xs" />
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => removeInvestor(inv.id)}>
                          <Trash2 className="h-3.5 w-3.5 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {/* Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Round Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Total Raise", value: fmt(simulation.totalRaise), icon: DollarSign },
                    { label: "Post-Money", value: fmt(simulation.postMoney), icon: BarChart3 },
                    { label: "Founder Keeps", value: `${simulation.founderOwnership}%`, icon: Users },
                    { label: "Total Dilution", value: `${simulation.totalInvestorOwnership}%`, icon: TrendingDown },
                  ].map((m) => (
                    <div key={m.label} className="rounded-lg bg-secondary p-3">
                      <div className="text-[10px] text-muted-foreground">{m.label}</div>
                      <div className="text-lg font-bold text-foreground">{m.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Ownership Bar */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Ownership Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex h-8 overflow-hidden rounded-lg">
                  {ownershipData.map((d) => (
                    <motion.div
                      key={d.label}
                      className={`${d.color} transition-all`}
                      style={{ width: `${Math.max(d.pct, 1)}%` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(d.pct, 1)}%` }}
                      title={`${d.label}: ${d.pct}%`}
                    />
                  ))}
                </div>
                <div className="space-y-2">
                  {ownershipData.map((d) => (
                    <div key={d.label} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className={`h-3 w-3 rounded-sm ${d.color}`} />
                        <span className="text-foreground">{d.label}</span>
                      </div>
                      <span className="font-bold">{d.pct}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground">
              <CardContent className="py-6 text-center">
                <h4 className="mb-2 font-heading text-base font-bold">Model your round with real investors</h4>
                <p className="mb-4 text-xs opacity-80">Access 2,800+ investors and simulate your actual cap table</p>
                <Button variant="secondary" size="sm" asChild>
                  <a href="/signup">Get Started Free <ArrowRight className="ml-2 h-4 w-4" /></a>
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

export default RoundSimulatorPage;
