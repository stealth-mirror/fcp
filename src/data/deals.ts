export type DealStatus = "hot" | "active" | "closing";
export type PipelineStage = "sourced" | "screening" | "due_diligence" | "term_sheet" | "closed" | "passed";

export type DealNote = {
  id: string;
  author: string;
  avatar: string;
  text: string;
  timestamp: string;
};

export type DueDiligenceItem = {
  id: string;
  label: string;
  completed: boolean;
  assignee?: string;
};

export type Deal = {
  id: string;
  startup: string;
  founder: string;
  founderLinkedin?: string;
  industry: string;
  stage: string;
  raising: string;
  raisingNum: number;
  valuation?: string;
  filled: number;
  investorsViewing: number;
  deckViews: number;
  daysLeft: number;
  status: DealStatus;
  pipelineStage: PipelineStage;
  lastActivity: string;
  matchScore: number;
  location: string;
  website?: string;
  oneLiner: string;
  teamSize: number;
  revenue?: string;
  yoyGrowth?: string;
  highlights: string[];
  risks: string[];
  notes: DealNote[];
  dueDiligence: DueDiligenceItem[];
  source: string;
  introPath?: string;
  saved: boolean;
  tags: string[];
};

export const liveDeals: Deal[] = [
  {
    id: "d1",
    startup: "NexaAI",
    founder: "Sarah Chen",
    founderLinkedin: "https://linkedin.com/in/sarahchen",
    industry: "AI",
    stage: "Seed",
    raising: "$2M",
    raisingNum: 2000000,
    valuation: "$10M pre",
    filled: 73,
    investorsViewing: 8,
    deckViews: 145,
    daysLeft: 12,
    status: "hot",
    pipelineStage: "due_diligence",
    lastActivity: "2 hours ago",
    matchScore: 92,
    location: "San Francisco, CA",
    website: "nexaai.com",
    oneLiner: "AI-powered document analysis reducing legal review time by 80%",
    teamSize: 12,
    revenue: "$45K MRR",
    yoyGrowth: "340%",
    highlights: ["Ex-Google founding team", "3 enterprise pilots signed", "Patent pending NLP tech"],
    risks: ["Competitive market (GPT wrappers)", "No moat beyond speed", "Burn rate high for stage"],
    notes: [
      { id: "n1", author: "Alex P.", avatar: "AP", text: "Strong technical founder. Met at YC Demo Day. Product demo was impressive — 10x faster than Kira Systems.", timestamp: "2 days ago" },
      { id: "n2", author: "Maria K.", avatar: "MK", text: "Checked references with 2 enterprise customers. NPS is very high. Retention looks solid.", timestamp: "1 day ago" },
    ],
    dueDiligence: [
      { id: "dd1", label: "Cap table review", completed: true, assignee: "Alex P." },
      { id: "dd2", label: "Technical architecture review", completed: true, assignee: "CTO" },
      { id: "dd3", label: "Customer reference calls (3)", completed: true, assignee: "Maria K." },
      { id: "dd4", label: "Financial model audit", completed: false, assignee: "Alex P." },
      { id: "dd5", label: "Legal review (IP, contracts)", completed: false, assignee: "Legal" },
      { id: "dd6", label: "Market sizing validation", completed: false, assignee: "Analyst" },
    ],
    source: "YC Demo Day W24",
    introPath: "Sam Altman → Paul Graham → Direct",
    saved: true,
    tags: ["AI/ML", "Enterprise", "Legal Tech"],
  },
  {
    id: "d2",
    startup: "PayFlow",
    founder: "James Wright",
    industry: "Fintech",
    stage: "Series A",
    raising: "$5M",
    raisingNum: 5000000,
    valuation: "$25M pre",
    filled: 45,
    investorsViewing: 5,
    deckViews: 89,
    daysLeft: 28,
    status: "active",
    pipelineStage: "screening",
    lastActivity: "5 hours ago",
    matchScore: 78,
    location: "London, UK",
    website: "payflow.io",
    oneLiner: "Embedded payment orchestration for B2B SaaS platforms",
    teamSize: 28,
    revenue: "$120K MRR",
    yoyGrowth: "180%",
    highlights: ["$1.2M ARR, growing 15% MoM", "Former Stripe engineer as CTO", "SOC2 Type II certified"],
    risks: ["Stripe launching competing feature", "UK-heavy revenue", "Complex regulatory landscape"],
    notes: [
      { id: "n3", author: "David L.", avatar: "DL", text: "Interesting positioning. Need to validate TAM claim of $18B. Seems aggressive.", timestamp: "3 days ago" },
    ],
    dueDiligence: [
      { id: "dd7", label: "Cap table review", completed: false },
      { id: "dd8", label: "Technical architecture review", completed: false },
      { id: "dd9", label: "Customer reference calls (3)", completed: false },
      { id: "dd10", label: "Financial model audit", completed: false },
      { id: "dd11", label: "Regulatory compliance check", completed: false },
    ],
    source: "Warm intro",
    introPath: "Partner at a16z → James Wright",
    saved: false,
    tags: ["Fintech", "Payments", "B2B"],
  },
  {
    id: "d3",
    startup: "GreenStack",
    founder: "Lena Müller",
    industry: "Cleantech",
    stage: "Seed",
    raising: "$3M",
    raisingNum: 3000000,
    valuation: "$15M pre",
    filled: 91,
    investorsViewing: 12,
    deckViews: 230,
    daysLeft: 4,
    status: "closing",
    pipelineStage: "term_sheet",
    lastActivity: "30 minutes ago",
    matchScore: 85,
    location: "Berlin, Germany",
    website: "greenstack.de",
    oneLiner: "Carbon accounting automation for mid-market manufacturers",
    teamSize: 8,
    revenue: "$25K MRR",
    yoyGrowth: "520%",
    highlights: ["EU regulation tailwind (CSRD)", "LOIs from 5 mid-market manufacturers", "PhD team from TU Munich"],
    risks: ["Regulatory dependency", "EU-only for now", "Round closing fast — FOMO risk"],
    notes: [
      { id: "n4", author: "Alex P.", avatar: "AP", text: "Term sheet sent. Competing with Climate Capital. Need to move fast.", timestamp: "6 hours ago" },
      { id: "n5", author: "Maria K.", avatar: "MK", text: "Founders are mission-driven. Strong domain expertise. Pricing power from regulation.", timestamp: "1 day ago" },
    ],
    dueDiligence: [
      { id: "dd12", label: "Cap table review", completed: true },
      { id: "dd13", label: "Technical architecture review", completed: true },
      { id: "dd14", label: "Customer reference calls (3)", completed: true },
      { id: "dd15", label: "Financial model audit", completed: true },
      { id: "dd16", label: "Legal review", completed: true },
      { id: "dd17", label: "Market sizing validation", completed: true },
    ],
    source: "Climate Tech Conference",
    saved: true,
    tags: ["Climate", "SaaS", "Regulation"],
  },
  {
    id: "d4",
    startup: "HealthStack",
    founder: "Priya Sharma",
    industry: "Healthtech",
    stage: "Series A",
    raising: "$5M",
    raisingNum: 5000000,
    valuation: "$30M pre",
    filled: 60,
    investorsViewing: 6,
    deckViews: 112,
    daysLeft: 18,
    status: "active",
    pipelineStage: "screening",
    lastActivity: "1 hour ago",
    matchScore: 71,
    location: "Bangalore, India",
    website: "healthstack.in",
    oneLiner: "AI diagnostic assistant for rural healthcare clinics in emerging markets",
    teamSize: 35,
    revenue: "$80K MRR",
    yoyGrowth: "210%",
    highlights: ["500K patients served", "Government partnership in 3 states", "WHO pilot program"],
    risks: ["Low ARPU market", "Dependency on government contracts", "Currency risk"],
    notes: [],
    dueDiligence: [
      { id: "dd18", label: "Cap table review", completed: false },
      { id: "dd19", label: "Technical review", completed: false },
      { id: "dd20", label: "Reference calls", completed: false },
    ],
    source: "Inbound via website",
    saved: false,
    tags: ["Healthtech", "Impact", "Emerging Markets"],
  },
  {
    id: "d5",
    startup: "ShopMate",
    founder: "Wei Lin",
    industry: "Marketplace",
    stage: "Seed",
    raising: "$1.5M",
    raisingNum: 1500000,
    valuation: "$8M pre",
    filled: 85,
    investorsViewing: 9,
    deckViews: 198,
    daysLeft: 7,
    status: "hot",
    pipelineStage: "due_diligence",
    lastActivity: "45 minutes ago",
    matchScore: 88,
    location: "Singapore",
    website: "shopmate.sg",
    oneLiner: "Social commerce platform connecting micro-influencers with local brands in SEA",
    teamSize: 15,
    revenue: "$60K MRR",
    yoyGrowth: "290%",
    highlights: ["12K active creators", "35% take rate", "Expanding to Indonesia"],
    risks: ["Concentration in Singapore", "TikTok Shop competition", "Unit economics unproven at scale"],
    notes: [
      { id: "n6", author: "David L.", avatar: "DL", text: "Unit economics look good in SG but need to see if they hold in ID. Meeting founder next week.", timestamp: "1 day ago" },
    ],
    dueDiligence: [
      { id: "dd21", label: "Cap table review", completed: true },
      { id: "dd22", label: "Technical review", completed: false },
      { id: "dd23", label: "Customer reference calls", completed: false },
      { id: "dd24", label: "Financial model audit", completed: false },
    ],
    source: "Sequoia scout referral",
    introPath: "Sequoia Scout → Angel investor → Wei Lin",
    saved: true,
    tags: ["Marketplace", "Social Commerce", "SEA"],
  },
  {
    id: "d6",
    startup: "FarmLink",
    founder: "Adebayo Okun",
    industry: "Agritech",
    stage: "Seed",
    raising: "$1.5M",
    raisingNum: 1500000,
    valuation: "$7M pre",
    filled: 35,
    investorsViewing: 3,
    deckViews: 54,
    daysLeft: 35,
    status: "active",
    pipelineStage: "sourced",
    lastActivity: "3 hours ago",
    matchScore: 64,
    location: "Lagos, Nigeria",
    website: "farmlink.ng",
    oneLiner: "Supply chain fintech connecting smallholder farmers to buyers with embedded credit",
    teamSize: 20,
    revenue: "$18K MRR",
    yoyGrowth: "150%",
    highlights: ["4,000 farmers onboarded", "Partnership with First Bank", "Y Combinator W24"],
    risks: ["Default risk on farmer loans", "Infrastructure challenges", "Fragmented market"],
    notes: [],
    dueDiligence: [
      { id: "dd25", label: "Cap table review", completed: false },
      { id: "dd26", label: "Technical review", completed: false },
    ],
    source: "YC batch",
    saved: false,
    tags: ["Agritech", "Fintech", "Africa"],
  },
  {
    id: "d7",
    startup: "CodeForge",
    founder: "Tomás Rivera",
    industry: "DevTools",
    stage: "Pre-seed",
    raising: "$750K",
    raisingNum: 750000,
    valuation: "$4M pre",
    filled: 20,
    investorsViewing: 2,
    deckViews: 31,
    daysLeft: 45,
    status: "active",
    pipelineStage: "sourced",
    lastActivity: "6 hours ago",
    matchScore: 58,
    location: "Buenos Aires, Argentina",
    oneLiner: "AI code review tool that catches security vulnerabilities before merge",
    teamSize: 5,
    revenue: "$5K MRR",
    highlights: ["Ex-Mercado Libre CTO as advisor", "200 beta users", "Open source community growing"],
    risks: ["Very early stage", "GitHub Copilot overlap", "Small team"],
    notes: [],
    dueDiligence: [],
    source: "Cold inbound",
    saved: false,
    tags: ["DevTools", "Security", "AI"],
  },
  {
    id: "d8",
    startup: "EduFlow",
    founder: "Aisha Patel",
    industry: "Edtech",
    stage: "Seed",
    raising: "$2.5M",
    raisingNum: 2500000,
    valuation: "$12M pre",
    filled: 55,
    investorsViewing: 7,
    deckViews: 95,
    daysLeft: 22,
    status: "active",
    pipelineStage: "screening",
    lastActivity: "4 hours ago",
    matchScore: 75,
    location: "Toronto, Canada",
    website: "eduflow.ca",
    oneLiner: "Adaptive learning platform for corporate upskilling with AI-personalized curricula",
    teamSize: 18,
    revenue: "$70K MRR",
    yoyGrowth: "200%",
    highlights: ["15 enterprise clients", "92% completion rate (vs 12% industry avg)", "SOC2 certified"],
    risks: ["Long enterprise sales cycles", "Competing with LinkedIn Learning", "CAC payback > 12 months"],
    notes: [
      { id: "n7", author: "Maria K.", avatar: "MK", text: "Impressive completion metrics. Need to dig into retention and expansion revenue.", timestamp: "2 days ago" },
    ],
    dueDiligence: [
      { id: "dd27", label: "Cap table review", completed: true },
      { id: "dd28", label: "Customer reference calls", completed: false },
      { id: "dd29", label: "Financial model audit", completed: false },
    ],
    source: "Portfolio founder referral",
    introPath: "Portfolio CEO → Aisha Patel",
    saved: false,
    tags: ["Edtech", "Enterprise", "AI"],
  },
];

export const pipelineStages: { key: PipelineStage; label: string; color: string }[] = [
  { key: "sourced", label: "Sourced", color: "bg-muted-foreground" },
  { key: "screening", label: "Screening", color: "bg-blue-500" },
  { key: "due_diligence", label: "Due Diligence", color: "bg-amber-500" },
  { key: "term_sheet", label: "Term Sheet", color: "bg-green-500" },
  { key: "closed", label: "Closed", color: "bg-primary" },
  { key: "passed", label: "Passed", color: "bg-destructive" },
];

export const statusConfig = {
  hot: { label: "🔥 Hot", className: "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-400" },
  active: { label: "Active", className: "bg-blue-100 text-primary border-blue-200 dark:bg-blue-950 dark:text-blue-400" },
  closing: { label: "⚡ Closing Soon", className: "bg-red-100 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-400" },
};
