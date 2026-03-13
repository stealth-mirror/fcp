import { Deal, pipelineStages } from "@/data/deals";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { TrendingUp, Target, Clock, DollarSign, Users, FileText } from "lucide-react";

interface Props {
  deals: Deal[];
}

const AnalyticsDashboard = ({ deals }: Props) => {
  // Pipeline funnel data
  const funnelData = pipelineStages
    .filter((s) => s.key !== "passed")
    .map((stage) => ({
      name: stage.label,
      count: deals.filter((d) => d.pipelineStage === stage.key).length,
    }));

  // Industry breakdown
  const industryMap = new Map<string, number>();
  deals.forEach((d) => {
    industryMap.set(d.industry, (industryMap.get(d.industry) || 0) + 1);
  });
  const industryData = Array.from(industryMap.entries()).map(([name, value]) => ({ name, value }));
  const pieColors = ["hsl(var(--primary))", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16"];

  // Stage breakdown
  const stageMap = new Map<string, number>();
  deals.forEach((d) => {
    stageMap.set(d.stage, (stageMap.get(d.stage) || 0) + 1);
  });
  const stageData = Array.from(stageMap.entries()).map(([name, count]) => ({ name, count }));

  // Mock weekly activity data
  const activityData = [
    { week: "W1", sourced: 12, screened: 8, passed: 4 },
    { week: "W2", sourced: 15, screened: 10, passed: 5 },
    { week: "W3", sourced: 9, screened: 6, passed: 3 },
    { week: "W4", sourced: 18, screened: 12, passed: 6 },
  ];

  const totalDeals = deals.length;
  const totalRaising = deals.reduce((s, d) => s + d.raisingNum, 0);
  const avgMatch = Math.round(deals.reduce((s, d) => s + d.matchScore, 0) / totalDeals);
  const savedDeals = deals.filter((d) => d.saved).length;

  const stats = [
    { label: "Active Deals", value: totalDeals.toString(), icon: FileText, color: "text-primary" },
    { label: "Total Capital", value: `$${(totalRaising / 1e6).toFixed(1)}M`, icon: DollarSign, color: "text-green-600" },
    { label: "Avg Match", value: `${avgMatch}%`, icon: Target, color: "text-amber-600" },
    { label: "Saved", value: savedDeals.toString(), icon: Users, color: "text-blue-600" },
  ];

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Pipeline Funnel */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold text-foreground flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" /> Pipeline Funnel
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={funnelData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={90} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Industry Breakdown */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold text-foreground flex items-center gap-2">
            <Target className="h-4 w-4 text-primary" /> Deal Flow by Sector
          </h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie data={industryData} cx="50%" cy="50%" outerRadius={70} innerRadius={35} dataKey="value" strokeWidth={2}>
                  {industryData.map((_, i) => (
                    <Cell key={i} fill={pieColors[i % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5">
              {industryData.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: pieColors[i % pieColors.length] }} />
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold text-foreground flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" /> Weekly Activity
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={activityData}>
              <XAxis dataKey="week" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Line type="monotone" dataKey="sourced" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="screened" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="passed" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-2 flex gap-4 justify-center">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><div className="h-2 w-2 rounded-full bg-primary" /> Sourced</div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><div className="h-2 w-2 rounded-full bg-amber-500" /> Screened</div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><div className="h-2 w-2 rounded-full bg-red-500" /> Passed</div>
          </div>
        </div>

        {/* Stage Breakdown */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold text-foreground flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-primary" /> Deals by Stage
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={stageData}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
