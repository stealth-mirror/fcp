import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Plus, Trash2, ArrowRight, DollarSign, TrendingDown } from "lucide-react";

type Round = {
  id: string;
  name: string;
  raised: number;
  preMoneyVal: number;
  optionPoolPct: number;
};

const defaultRounds: Round[] = [
  { id: "1", name: "Pre-Seed", raised: 500000, preMoneyVal: 2000000, optionPoolPct: 10 },
  { id: "2", name: "Seed", raised: 2000000, preMoneyVal: 8000000, optionPoolPct: 10 },
];

const COLORS = [
  "hsl(220, 72%, 50%)",
  "hsl(200, 90%, 50%)",
  "hsl(160, 70%, 45%)",
  "hsl(280, 60%, 55%)",
  "hsl(30, 90%, 55%)",
  "hsl(350, 70%, 55%)",
  "hsl(180, 60%, 45%)",
];

const CapTablePage = () => {
  const [founderShares, setFounderShares] = useState(10000000);
  const [rounds, setRounds] = useState<Round[]>(defaultRounds);

  const addRound = () => {
    setRounds([
      ...rounds,
      {
        id: Date.now().toString(),
        name: `Round ${rounds.length + 1}`,
        raised: 1000000,
        preMoneyVal: 10000000,
        optionPoolPct: 10,
      },
    ]);
  };

  const removeRound = (id: string) => {
    setRounds(rounds.filter((r) => r.id !== id));
  };

  const updateRound = (id: string, field: keyof Round, value: string) => {
    setRounds(
      rounds.map((r) =>
        r.id === id ? { ...r, [field]: field === "name" ? value : parseFloat(value) || 0 } : r
      )
    );
  };

  const capTable = useMemo(() => {
    let founderOwnership = 1.0;
    const investors: { name: string; ownership: number }[] = [];

    for (const round of rounds) {
      const postMoney = round.preMoneyVal + round.raised;
      const dilutionFromRound = round.raised / postMoney;
      const optionDilution = round.optionPoolPct / 100;
      const totalDilution = 1 - dilutionFromRound - optionDilution * (1 - dilutionFromRound);
      founderOwnership *= totalDilution;
      investors.forEach((inv) => { inv.ownership *= totalDilution; });
      investors.push({ name: round.name + " Investors", ownership: dilutionFromRound });
    }

    const totalAllocated = founderOwnership + investors.reduce((sum, inv) => sum + inv.ownership, 0);
    const optionPool = Math.max(0, 1 - totalAllocated);

    return { founder: founderOwnership, investors, optionPool };
  }, [rounds]);

  const chartData = [
    { name: "Founders", value: Math.round(capTable.founder * 10000) / 100 },
    ...capTable.investors.map((inv) => ({
      name: inv.name,
      value: Math.round(inv.ownership * 10000) / 100,
    })),
    ...(capTable.optionPool > 0.001
      ? [{ name: "Option Pool", value: Math.round(capTable.optionPool * 10000) / 100 }]
      : []),
  ];

  const totalRaised = rounds.reduce((sum, r) => sum + r.raised, 0);
  const lastPostMoney = rounds.length > 0 ? rounds[rounds.length - 1].preMoneyVal + rounds[rounds.length - 1].raised : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="gradient-surface py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-3 font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            Cap Table <span className="text-gradient">Simulator</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base lg:text-lg">
            Model your fundraising rounds and see how ownership changes with each dilution event.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Left: Inputs */}
          <div>
            <div className="mb-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:mb-6 sm:rounded-2xl sm:p-6">
              <h3 className="mb-3 font-heading text-base font-semibold text-foreground sm:mb-4 sm:text-lg">Founding Shares</h3>
              <Label className="text-xs sm:text-sm">Total founder shares at incorporation</Label>
              <Input
                type="number"
                value={founderShares}
                onChange={(e) => setFounderShares(parseInt(e.target.value) || 0)}
                className="mt-1"
              />
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-base font-semibold text-foreground sm:text-lg">Funding Rounds</h3>
                <Button variant="outline" size="sm" onClick={addRound} className="text-xs sm:text-sm">
                  <Plus className="mr-1 h-4 w-4" /> Add round
                </Button>
              </div>

              {rounds.map((round) => (
                <motion.div
                  key={round.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-border bg-card p-4 shadow-sm sm:rounded-2xl sm:p-6"
                >
                  <div className="mb-3 flex items-center justify-between sm:mb-4">
                    <Input
                      value={round.name}
                      onChange={(e) => updateRound(round.id, "name", e.target.value)}
                      className="max-w-36 border-0 bg-transparent p-0 font-heading text-base font-semibold text-foreground focus-visible:ring-0 sm:max-w-48 sm:text-lg"
                    />
                    {rounds.length > 1 && (
                      <button onClick={() => removeRound(round.id)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                    <div>
                      <Label className="text-[10px] sm:text-xs">Amount Raised ($)</Label>
                      <Input
                        type="number"
                        value={round.raised}
                        onChange={(e) => updateRound(round.id, "raised", e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-[10px] sm:text-xs">Pre-Money Val ($)</Label>
                      <Input
                        type="number"
                        value={round.preMoneyVal}
                        onChange={(e) => updateRound(round.id, "preMoneyVal", e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-[10px] sm:text-xs">Option Pool (%)</Label>
                      <Input
                        type="number"
                        value={round.optionPoolPct}
                        onChange={(e) => updateRound(round.id, "optionPoolPct", e.target.value)}
                        className="mt-1"
                        min={0}
                        max={30}
                      />
                    </div>
                  </div>

                  <div className="mt-2 text-[10px] text-muted-foreground sm:mt-3 sm:text-xs">
                    Post-money: ${((round.preMoneyVal + round.raised) / 1000000).toFixed(1)}M · 
                    Investor gets: {((round.raised / (round.preMoneyVal + round.raised)) * 100).toFixed(1)}%
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Results */}
          <div>
            {/* Stats */}
            <div className="mb-4 grid grid-cols-3 gap-2 sm:mb-6 sm:gap-4">
              <div className="rounded-xl border border-border bg-card p-3 text-center shadow-sm sm:rounded-2xl sm:p-4">
                <DollarSign className="mx-auto mb-1 h-4 w-4 text-primary sm:h-5 sm:w-5" />
                <p className="font-heading text-lg font-bold text-foreground sm:text-2xl">
                  ${(totalRaised / 1000000).toFixed(1)}M
                </p>
                <p className="text-[10px] text-muted-foreground sm:text-xs">Total raised</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-3 text-center shadow-sm sm:rounded-2xl sm:p-4">
                <TrendingDown className="mx-auto mb-1 h-4 w-4 text-destructive sm:h-5 sm:w-5" />
                <p className="font-heading text-lg font-bold text-foreground sm:text-2xl">
                  {(capTable.founder * 100).toFixed(1)}%
                </p>
                <p className="text-[10px] text-muted-foreground sm:text-xs">Founder own.</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-3 text-center shadow-sm sm:rounded-2xl sm:p-4">
                <DollarSign className="mx-auto mb-1 h-4 w-4 text-primary sm:h-5 sm:w-5" />
                <p className="font-heading text-lg font-bold text-foreground sm:text-2xl">
                  ${(lastPostMoney / 1000000).toFixed(1)}M
                </p>
                <p className="text-[10px] text-muted-foreground sm:text-xs">Latest val.</p>
              </div>
            </div>

            {/* Pie Chart */}
            <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:rounded-2xl sm:p-6">
              <h3 className="mb-3 font-heading text-base font-semibold text-foreground sm:mb-4 sm:text-lg">Ownership Breakdown</h3>
              <div className="h-64 sm:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {chartData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val: number) => `${val}%`} />
                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Ownership table */}
            <div className="mt-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:mt-6 sm:rounded-2xl sm:p-6">
              <h3 className="mb-3 font-heading text-base font-semibold text-foreground sm:mb-4 sm:text-lg">Ownership Table</h3>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-2 text-left text-[10px] font-semibold uppercase text-muted-foreground sm:pb-3 sm:text-xs">Holder</th>
                    <th className="pb-2 text-right text-[10px] font-semibold uppercase text-muted-foreground sm:pb-3 sm:text-xs">Ownership</th>
                  </tr>
                </thead>
                <tbody>
                  {chartData.map((row, i) => (
                    <tr key={i} className="border-b border-border last:border-0">
                      <td className="py-2 text-xs text-foreground sm:py-3 sm:text-sm">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                          <span className="truncate">{row.name}</span>
                        </div>
                      </td>
                      <td className="py-2 text-right text-xs font-semibold text-foreground sm:py-3 sm:text-sm">{row.value}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CapTablePage;
