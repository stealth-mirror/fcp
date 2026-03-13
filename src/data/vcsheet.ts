export type VCFund = {
  id: string;
  name: string;
  logo: string;
  description: string;
  shortDesc: string;
  leadsRounds: boolean;
  stages: string[];
  industries: string[];
  avgCheck: string;
  geography: string;
  website: string;
  portfolioCount: number;
  founded: number;
};

export type VCInvestor = {
  id: string;
  name: string;
  avatar: string;
  title: string;
  fund: string;
  sectors: string[];
  stages: string;
  checkSize: string;
  geography: string;
  linkedIn?: string;
};

export type CuratedSheet = {
  id: string;
  slug: string;
  title: string;
  type: "funds" | "investors";
  category: "sector" | "stage" | "geography" | "misc";
  count: number;
  color: string;
  featured: string[];
  description: string;
  lastUpdated: string;
  relatedSlugs: string[];
};

export const VC_INDUSTRIES = [
  "AI + Compute", "Aerospace", "Biotech", "Cleantech", "Climate",
  "Consumer", "Cybersecurity", "Defense", "Devtools", "Edtech",
  "Energy", "Enterprise", "Enterprise Software", "Fintech",
  "Gaming", "Hardware", "Healthtech", "Logistics", "Manufacturing",
  "Marketplace", "Media", "Proptech", "Robotics", "SaaS", "Web3",
];

export const VC_STAGES = ["Pre-Seed", "Seed", "Series A", "Series B", "Series C+", "Growth"];

export const VC_CHECK_SIZES = [
  "$25K–$100K", "$100K–$500K", "$500K–$2M", "$1M–$5M",
  "$5M–$15M", "$10M–$50M", "$50M+",
];

export const VC_GEOGRAPHIES = [
  "United States", "United Kingdom", "Germany", "France", "Canada",
  "India", "Singapore", "UAE", "Israel", "Japan", "Australia",
  "Brazil", "Nigeria", "Kenya", "South Korea", "Netherlands",
  "Sweden", "Switzerland", "Spain", "Mexico", "Global",
];

export const vcFunds: VCFund[] = [
  {
    id: "f1", name: "Harpoon Ventures", logo: "HV",
    description: "Early-stage investor focused on national-security technologies, led by a former Navy SEAL, bridging startups to government buyers.",
    shortDesc: "Defense & national security tech",
    leadsRounds: true, stages: ["Seed", "Series A"], industries: ["Defense", "Aerospace", "Cybersecurity"],
    avgCheck: "$1M–$5M", geography: "United States", website: "https://harpoon.vc", portfolioCount: 28, founded: 2019,
  },
  {
    id: "f2", name: "Black Flag", logo: "BF",
    description: "Black Flag provides capital ($100k - $2M) and hands-on support to founders building in aerospace, biology, energy, robotics and beyond.",
    shortDesc: "Capital for deeptech founders",
    leadsRounds: true, stages: ["Pre-Seed", "Seed"], industries: ["Aerospace", "Biotech", "Energy", "Robotics"],
    avgCheck: "$100K–$500K", geography: "United States", website: "https://blackflag.vc", portfolioCount: 35, founded: 2020,
  },
  {
    id: "f3", name: "Refactor Capital", logo: "RC",
    description: "Pre-seed and seed-stage venture fund backing technical founders building enterprise software.",
    shortDesc: "Enterprise software seed fund",
    leadsRounds: true, stages: ["Pre-Seed", "Seed"], industries: ["Enterprise Software", "SaaS", "Devtools"],
    avgCheck: "$500K–$2M", geography: "United States", website: "https://refactor.com", portfolioCount: 52, founded: 2016,
  },
  {
    id: "f4", name: "Alumni Ventures", logo: "AV",
    description: "One of the most active VCs in the U.S., providing access to top-tier venture investments through a unique alumni-network model.",
    shortDesc: "Alumni-network VC model",
    leadsRounds: false, stages: ["Seed", "Series A", "Series B"], industries: ["AI + Compute", "Fintech", "Healthtech", "Enterprise"],
    avgCheck: "$1M–$5M", geography: "United States", website: "https://av.vc", portfolioCount: 900, founded: 2014,
  },
  {
    id: "f5", name: "Humba Ventures", logo: "HB",
    description: "Early-stage fund backing founders in robotics, hardware, and manufacturing with a thesis on physical-world automation.",
    shortDesc: "Robotics & physical automation",
    leadsRounds: true, stages: ["Pre-Seed", "Seed"], industries: ["Robotics", "Hardware", "Manufacturing"],
    avgCheck: "$100K–$500K", geography: "Australia", website: "https://humba.vc", portfolioCount: 22, founded: 2021,
  },
  {
    id: "f6", name: "Riot Ventures", logo: "RV",
    description: "Seed-stage fund investing in cybersecurity, data infrastructure, and developer tools.",
    shortDesc: "Cybersecurity & data infra",
    leadsRounds: true, stages: ["Seed", "Series A"], industries: ["Cybersecurity", "Devtools", "Enterprise Software"],
    avgCheck: "$1M–$5M", geography: "United States", website: "https://riot.vc", portfolioCount: 40, founded: 2018,
  },
  {
    id: "f7", name: "Lowercarbon Capital", logo: "LC",
    description: "Climate-focused venture fund investing in technologies that reduce or eliminate CO2 emissions at scale.",
    shortDesc: "Climate tech at scale",
    leadsRounds: true, stages: ["Seed", "Series A", "Series B"], industries: ["Climate", "Cleantech", "Energy"],
    avgCheck: "$1M–$5M", geography: "United States", website: "https://lowercarbon.com", portfolioCount: 80, founded: 2020,
  },
  {
    id: "f8", name: "Kindred Ventures", logo: "KV",
    description: "Multi-stage fund backing exceptional founders from day zero through IPO with deep conviction and long-term partnership.",
    shortDesc: "Day-zero to IPO partner",
    leadsRounds: true, stages: ["Pre-Seed", "Seed", "Series A"], industries: ["Consumer", "Fintech", "Enterprise"],
    avgCheck: "$500K–$2M", geography: "United States", website: "https://kindredvc.com", portfolioCount: 55, founded: 2015,
  },
  {
    id: "f9", name: "Northzone", logo: "NZ",
    description: "European venture fund backing ambitious founders from seed to growth across consumer, enterprise, and fintech.",
    shortDesc: "European seed-to-growth VC",
    leadsRounds: true, stages: ["Seed", "Series A", "Series B", "Growth"], industries: ["Fintech", "Consumer", "Enterprise Software"],
    avgCheck: "$5M–$15M", geography: "United Kingdom", website: "https://northzone.com", portfolioCount: 120, founded: 2006,
  },
  {
    id: "f10", name: "Antler", logo: "AN",
    description: "Global early-stage VC enabling and investing in the world's most exceptional founders from day zero.",
    shortDesc: "Global day-zero investor",
    leadsRounds: true, stages: ["Pre-Seed", "Seed"], industries: ["AI + Compute", "SaaS", "Fintech", "Consumer"],
    avgCheck: "$100K–$500K", geography: "Singapore", website: "https://antler.co", portfolioCount: 900, founded: 2017,
  },
  {
    id: "f11", name: "BoxGroup", logo: "BG",
    description: "NYC-based seed fund investing in founder-driven consumer and enterprise startups at the earliest stages.",
    shortDesc: "NYC seed fund",
    leadsRounds: true, stages: ["Pre-Seed", "Seed"], industries: ["Consumer", "Fintech", "Devtools"],
    avgCheck: "$500K–$2M", geography: "United States", website: "https://boxgroup.com", portfolioCount: 200, founded: 2010,
  },
  {
    id: "f12", name: "Cantos", logo: "CA",
    description: "Deep tech venture fund investing at the frontier of biotech, climate, and hardware innovation.",
    shortDesc: "Frontier deep tech",
    leadsRounds: true, stages: ["Pre-Seed", "Seed"], industries: ["Biotech", "Climate", "Hardware"],
    avgCheck: "$100K–$500K", geography: "United States", website: "https://cantos.vc", portfolioCount: 45, founded: 2018,
  },
  {
    id: "f13", name: "Julian Capital", logo: "JC",
    description: "Investing in deep tech globally — matching founders with hard-to-find VCs who invest in their niche.",
    shortDesc: "Global deep tech matching",
    leadsRounds: false, stages: ["Pre-Seed", "Seed"], industries: ["Hardware", "Robotics", "Energy", "Aerospace"],
    avgCheck: "$100K–$500K", geography: "Global", website: "https://juliancapital.co", portfolioCount: 30, founded: 2021,
  },
  {
    id: "f14", name: "Balderton Capital", logo: "BC",
    description: "One of Europe's largest venture funds, backing founders from Series A through growth with deep operational support.",
    shortDesc: "Europe's leading growth VC",
    leadsRounds: true, stages: ["Series A", "Series B", "Growth"], industries: ["Fintech", "Enterprise Software", "Consumer", "Healthtech"],
    avgCheck: "$10M–$50M", geography: "United Kingdom", website: "https://balderton.com", portfolioCount: 200, founded: 2000,
  },
  {
    id: "f15", name: "Point Nine Capital", logo: "P9",
    description: "Berlin-based seed fund focused on SaaS, marketplaces, and fintech with a data-driven thesis.",
    shortDesc: "Berlin SaaS seed specialists",
    leadsRounds: true, stages: ["Seed", "Series A"], industries: ["SaaS", "Marketplace", "Fintech"],
    avgCheck: "$500K–$2M", geography: "Germany", website: "https://pointnine.com", portfolioCount: 130, founded: 2011,
  },
  {
    id: "f16", name: "Emerge", logo: "EM",
    description: "Early-stage VC focusing on frontier technologies including AI, quantum computing, and space.",
    shortDesc: "Frontier tech & AI",
    leadsRounds: true, stages: ["Pre-Seed", "Seed"], industries: ["AI + Compute", "Aerospace", "Hardware"],
    avgCheck: "$500K–$2M", geography: "United States", website: "https://emerge.vc", portfolioCount: 38, founded: 2019,
  },
  {
    id: "f17", name: "Partech", logo: "PT",
    description: "Multi-stage venture fund with offices in Paris, Berlin, San Francisco, and Dakar — investing across continents.",
    shortDesc: "Multi-continent VC",
    leadsRounds: true, stages: ["Seed", "Series A", "Series B", "Growth"], industries: ["Enterprise Software", "Fintech", "Consumer"],
    avgCheck: "$5M–$15M", geography: "France", website: "https://partechpartners.com", portfolioCount: 230, founded: 1982,
  },
  {
    id: "f18", name: "Ventures Platform", logo: "VP",
    description: "Africa-focused early-stage fund backing transformative startups across the continent.",
    shortDesc: "Africa's transformative startups",
    leadsRounds: true, stages: ["Pre-Seed", "Seed", "Series A"], industries: ["Fintech", "Healthtech", "Logistics", "Edtech"],
    avgCheck: "$100K–$500K", geography: "Nigeria", website: "https://venturesplatform.com", portfolioCount: 60, founded: 2016,
  },
  {
    id: "f19", name: "Accel", logo: "AC",
    description: "Global venture capital firm partnering with exceptional founders from inception through IPO and beyond.",
    shortDesc: "Global inception-to-IPO VC",
    leadsRounds: true, stages: ["Seed", "Series A", "Series B", "Growth"], industries: ["SaaS", "Consumer", "Fintech", "Enterprise"],
    avgCheck: "$10M–$50M", geography: "United States", website: "https://accel.com", portfolioCount: 500, founded: 1983,
  },
  {
    id: "f20", name: "Wavemaker Partners", logo: "WM",
    description: "Cross-border fund connecting Southeast Asia and US ecosystems with deep tech and enterprise expertise.",
    shortDesc: "SEA-US cross-border fund",
    leadsRounds: true, stages: ["Seed", "Series A"], industries: ["Enterprise Software", "AI + Compute", "Logistics"],
    avgCheck: "$500K–$2M", geography: "Singapore", website: "https://wavemaker.vc", portfolioCount: 75, founded: 2012,
  },
];

export const vcInvestors: VCInvestor[] = [
  { id: "i1", name: "Claire Smilow", avatar: "CS", title: "Partner", fund: "BoxGroup", sectors: ["Fintech", "Devtools", "Consumer"], stages: "Pre-Seed – Series A", checkSize: "$250K–$1M", geography: "United States" },
  { id: "i2", name: "Ian Rountree", avatar: "IR", title: "Founder & GP", fund: "Cantos", sectors: ["Biotech", "Climate", "Hardware"], stages: "Pre-Seed – Seed", checkSize: "$400K–$1.5M", geography: "United States" },
  { id: "i3", name: "John Forbes", avatar: "JF", title: "Investor", fund: "Julian Capital, Deep Checks", sectors: ["Hardware", "Robotics", "Energy"], stages: "Pre-Seed – Seed", checkSize: "$100K–$500K", geography: "Global" },
  { id: "i4", name: "Gavin Christensen", avatar: "GC", title: "Founder & GP", fund: "Kickstart", sectors: ["Hardware", "SaaS", "Enterprise"], stages: "Seed – Series A", checkSize: "$500K–$3M", geography: "United States" },
  { id: "i5", name: "Todd Jackson", avatar: "TJ", title: "Partner", fund: "First Round Capital", sectors: ["Consumer", "SaaS", "AI + Compute"], stages: "Seed", checkSize: "$1M–$3M", geography: "United States" },
  { id: "i6", name: "Julian Shapiro", avatar: "JS", title: "Managing Partner", fund: "Julian Capital, Deep Checks", sectors: ["Hardware", "Energy", "Climate"], stages: "Pre-Seed – Seed", checkSize: "$100K–$500K", geography: "Global" },
  { id: "i7", name: "Mac Conwell", avatar: "MC", title: "Founder & Managing Partner", fund: "RareBreed Ventures", sectors: ["Consumer", "Enterprise", "Fintech"], stages: "Pre-Seed – Seed", checkSize: "$100K–$500K", geography: "United States" },
  { id: "i8", name: "Brittany Laughlin", avatar: "BL", title: "Founding Partner", fund: "Lattice Ventures", sectors: ["Consumer", "Healthtech", "Edtech"], stages: "Pre-Seed – Seed", checkSize: "$250K–$1M", geography: "United States" },
  { id: "i9", name: "Kathryn Finney", avatar: "KF", title: "Managing GP", fund: "Genius Guild", sectors: ["Consumer", "Fintech", "Marketplace"], stages: "Pre-Seed – Seed", checkSize: "$100K–$500K", geography: "United States" },
  { id: "i10", name: "Alex Luce", avatar: "AL", title: "General Partner", fund: "Creative Ventures", sectors: ["Energy", "Climate", "Hardware"], stages: "Seed – Series A", checkSize: "$500K–$2M", geography: "United States" },
  { id: "i11", name: "Sarah Guo", avatar: "SG", title: "Founder", fund: "Conviction", sectors: ["AI + Compute", "Enterprise Software", "Devtools"], stages: "Seed – Series A", checkSize: "$1M–$5M", geography: "United States" },
  { id: "i12", name: "Harry Stebbings", avatar: "HS", title: "Founder & GP", fund: "20VC", sectors: ["SaaS", "Consumer", "Fintech"], stages: "Seed – Series A", checkSize: "$1M–$5M", geography: "United Kingdom" },
  { id: "i13", name: "Li Jin", avatar: "LJ", title: "Founder & GP", fund: "Atelier Ventures", sectors: ["Creator Economy", "Consumer", "Marketplace"], stages: "Pre-Seed – Seed", checkSize: "$100K–$500K", geography: "United States" },
  { id: "i14", name: "Immad Akhund", avatar: "IA", title: "CEO & Co-founder", fund: "Mercury", sectors: ["Fintech", "SaaS", "Devtools"], stages: "Pre-Seed – Seed", checkSize: "$25K–$100K", geography: "United States" },
  { id: "i15", name: "Elizabeth Yin", avatar: "EY", title: "Co-Founder & GP", fund: "Hustle Fund", sectors: ["SaaS", "Consumer", "Marketplace"], stages: "Pre-Seed", checkSize: "$25K–$100K", geography: "United States" },
  { id: "i16", name: "Reshma Sohoni", avatar: "RS", title: "Co-Founder & GP", fund: "Seedcamp", sectors: ["Enterprise", "AI + Compute", "Fintech"], stages: "Pre-Seed – Seed", checkSize: "$100K–$500K", geography: "United Kingdom" },
  { id: "i17", name: "Kinga Stanislawska", avatar: "KS", title: "Founder & GP", fund: "Experior VC", sectors: ["Enterprise Software", "SaaS", "Healthtech"], stages: "Seed – Series A", checkSize: "$500K–$2M", geography: "Germany" },
  { id: "i18", name: "Nicola Corzine", avatar: "NC", title: "Executive Director", fund: "Nasdaq ECenter", sectors: ["Fintech", "Enterprise", "AI + Compute"], stages: "Series A – Series B", checkSize: "$1M–$5M", geography: "United States" },
  { id: "i19", name: "Ade Olonoh", avatar: "AO", title: "Founder & Angel", fund: "Independent", sectors: ["SaaS", "Devtools", "Enterprise Software"], stages: "Pre-Seed", checkSize: "$25K–$100K", geography: "United States" },
  { id: "i20", name: "Yemi Keri", avatar: "YK", title: "Founding Partner", fund: "Verod-Kepple Africa", sectors: ["Fintech", "Logistics", "Consumer"], stages: "Seed – Series A", checkSize: "$500K–$2M", geography: "Nigeria" },
];

export const curatedSheets: CuratedSheet[] = [
  // Sector
  { id: "s1", slug: "robotic-funds", title: "Robotic Funds", type: "funds", category: "sector", count: 33, color: "from-blue-500 to-cyan-500", featured: ["Humba Ventures", "Refactor Capital", "Alumni Ventures"], description: "A curated list of investors with deep expertise in robotics, automation, and hardware who understand the capital intensity, longer development cycles, and go-to-market challenges unique to building physical intelligent systems.", lastUpdated: "18 Feb 2026", relatedSlugs: ["deeptech-hardware-funds", "ai-compute-funds"] },
  { id: "s2", slug: "investors-in-hardware", title: "Investors in Hardware", type: "investors", category: "sector", count: 37, color: "from-orange-500 to-red-500", featured: ["Gavin Christensen", "Todd Jackson", "Julian Shapiro"], description: "Individual investors who actively back hardware startups — from semiconductors to consumer electronics and industrial automation.", lastUpdated: "12 Feb 2026", relatedSlugs: ["robotic-funds", "deeptech-hardware-funds"] },
  { id: "s3", slug: "future-of-work-investors", title: "Future of Work Investors", type: "investors", category: "sector", count: 32, color: "from-purple-500 to-pink-500", featured: ["Mac Conwell", "Brittany Laughlin", "Kathryn Finney"], description: "Investors focused on the future of work — remote tools, HR tech, freelancer platforms, and workforce automation.", lastUpdated: "10 Feb 2026", relatedSlugs: ["ai-compute-funds", "marketplace-funds"] },
  { id: "s4", slug: "energy-investors", title: "Energy Investors", type: "investors", category: "sector", count: 28, color: "from-yellow-500 to-orange-500", featured: ["Alex Luce", "Julian Shapiro", "John Forbes"], description: "Investors backing the energy transition — from renewable generation and storage to grid modernization and energy efficiency.", lastUpdated: "8 Feb 2026", relatedSlugs: ["climate-funds", "deeptech-hardware-funds"] },
  { id: "s5", slug: "ai-compute-funds", title: "AI + Compute Funds", type: "funds", category: "sector", count: 65, color: "from-violet-500 to-purple-600", featured: ["Conviction", "Emerge", "Accel"], description: "Venture funds with a primary thesis around artificial intelligence, machine learning, and compute infrastructure.", lastUpdated: "20 Feb 2026", relatedSlugs: ["robotic-funds", "devtools-investors"] },
  { id: "s6", slug: "fintech-funds", title: "Fintech Funds", type: "funds", category: "sector", count: 48, color: "from-green-500 to-emerald-600", featured: ["Point Nine Capital", "BoxGroup", "Northzone"], description: "Funds dedicated to financial technology — payments, banking, lending, insurance, and wealth management startups.", lastUpdated: "15 Feb 2026", relatedSlugs: ["marketplace-funds", "pre-seed-funds"] },
  { id: "s7", slug: "biotech-funds", title: "Biotech Funds", type: "funds", category: "sector", count: 31, color: "from-pink-500 to-rose-600", featured: ["Cantos", "Julian Capital", "Balderton Capital"], description: "Funds backing biotechnology, life sciences, and pharmaceutical startups from discovery through clinical trials.", lastUpdated: "5 Feb 2026", relatedSlugs: ["deeptech-hardware-funds", "climate-funds"] },
  { id: "s8", slug: "deeptech-hardware-funds", title: "Deeptech / Hardware Funds", type: "funds", category: "sector", count: 42, color: "from-slate-500 to-slate-700", featured: ["Black Flag", "Emerge", "Cantos"], description: "Funds investing in deep technology and hardware — companies with long R&D cycles and strong IP moats.", lastUpdated: "14 Feb 2026", relatedSlugs: ["robotic-funds", "investors-in-hardware"] },
  { id: "s9", slug: "climate-funds", title: "Climate Funds", type: "funds", category: "sector", count: 39, color: "from-emerald-500 to-teal-600", featured: ["Lowercarbon Capital", "Cantos", "Julian Capital"], description: "Venture funds investing in climate tech — carbon removal, sustainable materials, clean energy, and environmental solutions.", lastUpdated: "18 Feb 2026", relatedSlugs: ["energy-investors", "biotech-funds"] },
  { id: "s10", slug: "cybersecurity-funds", title: "Cybersecurity Funds", type: "funds", category: "sector", count: 25, color: "from-red-500 to-orange-600", featured: ["Riot Ventures", "Harpoon Ventures", "Accel"], description: "Funds focused on cybersecurity — identity, threat detection, infrastructure protection, and compliance.", lastUpdated: "11 Feb 2026", relatedSlugs: ["devtools-investors", "ai-compute-funds"] },
  { id: "s11", slug: "devtools-investors", title: "Devtools Investors", type: "investors", category: "sector", count: 30, color: "from-indigo-500 to-blue-600", featured: ["Claire Smilow", "Sarah Guo", "Ade Olonoh"], description: "Individual investors who back developer tools, infrastructure, and open-source companies.", lastUpdated: "9 Feb 2026", relatedSlugs: ["ai-compute-funds", "cybersecurity-funds"] },
  { id: "s12", slug: "marketplace-funds", title: "Marketplace Funds", type: "funds", category: "sector", count: 22, color: "from-cyan-500 to-blue-500", featured: ["Point Nine Capital", "BoxGroup", "Kindred Ventures"], description: "Funds backing marketplace and platform businesses — connecting buyers and sellers across industries.", lastUpdated: "7 Feb 2026", relatedSlugs: ["fintech-funds", "future-of-work-investors"] },
  // Stage
  { id: "st1", slug: "pre-seed-funds", title: "Pre-Seed Funds", type: "funds", category: "stage", count: 85, color: "from-lime-500 to-green-600", featured: ["Black Flag", "Antler", "Hustle Fund"], description: "Funds that invest at the pre-seed stage — typically backing founders with an idea, MVP, or early traction.", lastUpdated: "20 Feb 2026", relatedSlugs: ["seed-funds", "solo-gps"] },
  { id: "st2", slug: "seed-funds", title: "Seed Funds", type: "funds", category: "stage", count: 120, color: "from-blue-500 to-indigo-600", featured: ["Refactor Capital", "Kindred Ventures", "Riot Ventures"], description: "Funds focused on seed-stage investing — backing startups with product-market fit signals and early revenue.", lastUpdated: "19 Feb 2026", relatedSlugs: ["pre-seed-funds", "series-a-funds"] },
  { id: "st3", slug: "series-a-funds", title: "Series A Funds", type: "funds", category: "stage", count: 95, color: "from-purple-500 to-violet-600", featured: ["Northzone", "Balderton Capital", "Accel"], description: "Funds that lead or participate in Series A rounds — typically $5M–$20M into startups with proven traction.", lastUpdated: "17 Feb 2026", relatedSlugs: ["seed-funds", "growth-investors"] },
  { id: "st4", slug: "growth-investors", title: "Growth Investors", type: "investors", category: "stage", count: 40, color: "from-orange-500 to-amber-600", featured: ["Harry Stebbings", "Nicola Corzine", "Reshma Sohoni"], description: "Investors who participate in growth-stage rounds — Series B and beyond.", lastUpdated: "13 Feb 2026", relatedSlugs: ["series-a-funds", "european-funds"] },
  // Geography
  { id: "g1", slug: "us-investors", title: "US Investors", type: "investors", category: "geography", count: 250, color: "from-blue-600 to-red-500", featured: ["Todd Jackson", "Sarah Guo", "Elizabeth Yin"], description: "Individual investors based in the United States actively backing startups.", lastUpdated: "20 Feb 2026", relatedSlugs: ["seed-funds", "ai-compute-funds"] },
  { id: "g2", slug: "european-funds", title: "European Funds", type: "funds", category: "geography", count: 85, color: "from-blue-500 to-yellow-500", featured: ["Northzone", "Point Nine Capital", "Balderton Capital"], description: "Venture funds headquartered in Europe investing across the continent and globally.", lastUpdated: "16 Feb 2026", relatedSlugs: ["africa-funds", "asia-pacific-investors"] },
  { id: "g3", slug: "africa-funds", title: "Africa Funds", type: "funds", category: "geography", count: 35, color: "from-green-600 to-yellow-500", featured: ["Ventures Platform", "Verod-Kepple Africa"], description: "Venture funds investing in African startups across fintech, logistics, healthtech, and more.", lastUpdated: "10 Feb 2026", relatedSlugs: ["european-funds", "pre-seed-funds"] },
  { id: "g4", slug: "asia-pacific-investors", title: "Asia-Pacific Investors", type: "investors", category: "geography", count: 60, color: "from-red-500 to-pink-600", featured: ["Antler", "Wavemaker Partners"], description: "Investors focused on the Asia-Pacific region — Southeast Asia, India, Japan, Australia, and beyond.", lastUpdated: "12 Feb 2026", relatedSlugs: ["european-funds", "us-investors"] },
  // Misc
  { id: "m1", slug: "female-led-funds", title: "Female-Led Funds", type: "funds", category: "misc", count: 45, color: "from-pink-500 to-purple-600", featured: ["Hustle Fund", "Lattice Ventures", "Genius Guild"], description: "Venture funds led by female general partners and founding partners.", lastUpdated: "18 Feb 2026", relatedSlugs: ["solo-gps", "first-time-fund-managers"] },
  { id: "m2", slug: "solo-gps", title: "Solo GPs", type: "investors", category: "misc", count: 55, color: "from-teal-500 to-cyan-600", featured: ["Li Jin", "Immad Akhund", "Ade Olonoh"], description: "Solo general partners running their own funds — often with deep operator experience.", lastUpdated: "15 Feb 2026", relatedSlugs: ["female-led-funds", "pre-seed-funds"] },
  { id: "m3", slug: "first-time-fund-managers", title: "First-Time Fund Managers", type: "funds", category: "misc", count: 30, color: "from-amber-500 to-orange-600", featured: ["RareBreed Ventures", "Conviction", "Atelier Ventures"], description: "Emerging managers raising or deploying their first institutional fund.", lastUpdated: "14 Feb 2026", relatedSlugs: ["solo-gps", "female-led-funds"] },
];
