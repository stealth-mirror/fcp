import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Gift, Search, ArrowRight, ExternalLink, Lock, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

type Perk = {
  id: string;
  name: string;
  category: string;
  value: string;
  description: string;
  free: boolean;
  initials: string;
};

const perks: Perk[] = [
  { id: "1", name: "AWS", category: "Cloud", value: "$1,000", description: "Amazon Web Services provides startups with low cost, easy to use infrastructure needed to scale and grow any size business. AWS Activate is a program with resources designed to help startups get started on AWS.", free: false, initials: "AW" },
  { id: "2", name: "Linear", category: "Project Management", value: "$4,200", description: "Linear is a purpose-built tool for planning and building products. Streamline issues, projects, and product roadmaps. Get 6 months free on the Basic or Business Plans.", free: false, initials: "LN" },
  { id: "3", name: "HubSpot for Startups", category: "CRM", value: "$20,000", description: "Unlock 90% OFF HubSpot for Startups + $3,500 in Bonus Perks (Ad Credits, Asana, Dropbox & More!)", free: false, initials: "HS" },
  { id: "4", name: "Google Cloud", category: "Cloud", value: "$100,000", description: "Google Cloud credits for startups including access to Google's AI/ML tools, BigQuery, and Cloud Run.", free: false, initials: "GC" },
  { id: "5", name: "Notion for Startups", category: "Productivity", value: "$6,000", description: "Free Notion Plus plan for up to 6 months for your entire team. Organize docs, wikis, and projects.", free: true, initials: "NO" },
  { id: "6", name: "Stripe Atlas", category: "Payments", value: "$500", description: "Waived setup fee + $500 in processing credits. Incorporate your startup and start accepting payments.", free: true, initials: "SA" },
  { id: "7", name: "Segment", category: "Analytics", value: "$50,000", description: "$50K in Segment credits to unify your customer data from day one. Track events across all platforms.", free: false, initials: "SG" },
  { id: "8", name: "Intercom", category: "Support", value: "$9,500", description: "95% off Intercom for early-stage startups. AI-first customer service platform for startups.", free: false, initials: "IC" },
  { id: "9", name: "Zendesk for Startups", category: "Support", value: "$50,000", description: "6 months free on any Zendesk plan + onboarding support. Customer support at scale.", free: true, initials: "ZD" },
  { id: "10", name: "Carta Launch", category: "Legal", value: "$5,000", description: "Free cap table management, 409A valuations, and equity plan administration for early-stage startups.", free: true, initials: "CA" },
  { id: "11", name: "Airtable", category: "Productivity", value: "$2,000", description: "Enterprise plan credits for building custom apps, workflows, and automations.", free: false, initials: "AT" },
  { id: "12", name: "Figma", category: "Design", value: "$3,000", description: "Free Figma Organization plan for up to a year. Design, prototype, and collaborate in one place.", free: true, initials: "FG" },
  { id: "13", name: "Brex", category: "Finance", value: "$150,000", description: "No personal guarantee business card + exclusive startup rewards and cashback programs.", free: true, initials: "BX" },
  { id: "14", name: "DigitalOcean", category: "Cloud", value: "$10,000", description: "Infrastructure credits for deploying and scaling applications on simple cloud infrastructure.", free: false, initials: "DO" },
  { id: "15", name: "Typeform", category: "Surveys", value: "$1,500", description: "Premium plan credits for building beautiful, conversational forms and surveys.", free: false, initials: "TF" },
  { id: "16", name: "Loom", category: "Communication", value: "$1,200", description: "Free Loom Business plan for async video communication. Record and share instantly.", free: true, initials: "LM" },
  { id: "17", name: "MongoDB Atlas", category: "Database", value: "$5,000", description: "Cloud database credits for building modern applications with a developer-friendly document database.", free: false, initials: "MG" },
  { id: "18", name: "Twilio", category: "Communication", value: "$2,500", description: "Credits for programmable messaging, voice, and video APIs. Build communication into your product.", free: false, initials: "TW" },
  { id: "19", name: "Vercel", category: "Cloud", value: "$3,000", description: "Pro plan credits for deploying frontend applications with edge functions and serverless compute.", free: true, initials: "VC" },
  { id: "20", name: "Mixpanel", category: "Analytics", value: "$50,000", description: "Growth plan credits for product analytics. Understand user behavior and drive growth.", free: false, initials: "MP" },
  { id: "21", name: "SendGrid", category: "Email", value: "$3,000", description: "Email API credits for transactional and marketing emails at scale.", free: false, initials: "SG" },
  { id: "22", name: "Retool", category: "Productivity", value: "$5,000", description: "Build internal tools fast. Free startup plan with database connectors and pre-built components.", free: true, initials: "RT" },
  { id: "23", name: "Datadog", category: "DevOps", value: "$10,000", description: "Monitoring and observability credits for cloud-scale applications.", free: false, initials: "DD" },
  { id: "24", name: "OpenAI", category: "AI", value: "$2,500", description: "API credits for GPT-4, DALL·E, and Whisper. Build AI-powered features into your product.", free: false, initials: "OA" },
];

const categories = ["All", ...Array.from(new Set(perks.map((p) => p.category)))];

const totalValue = perks.reduce((sum, p) => sum + parseInt(p.value.replace(/[$,]/g, "")), 0);

const sortOptions = ["Default", "Value: High to Low", "Value: Low to High", "Name: A-Z"];

const PerksPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Default");
  const [showSort, setShowSort] = useState(false);

  let filtered = perks.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCat = category === "All" || p.category === category;
    return matchesSearch && matchesCat;
  });

  if (sortBy === "Value: High to Low") filtered = [...filtered].sort((a, b) => parseInt(b.value.replace(/[$,]/g, "")) - parseInt(a.value.replace(/[$,]/g, "")));
  if (sortBy === "Value: Low to High") filtered = [...filtered].sort((a, b) => parseInt(a.value.replace(/[$,]/g, "")) - parseInt(b.value.replace(/[$,]/g, "")));
  if (sortBy === "Name: A-Z") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Startup Discounts
          </h1>
          <h2 className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
            <span className="text-gradient">${(totalValue / 1000000).toFixed(1)}M+</span> in Credits & Savings for Top Software
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground sm:text-lg">
            Unlock {perks.length}+ exclusive SaaS deals that help founders cut costs and grow faster. Software costs add up quickly when you're building a company. FundBridge Perks brings these costs down by giving founders access to exclusive deals from the tools they rely on most.
          </p>
          <Button variant="hero" className="mt-6 rounded-full px-8" asChild>
            <Link to="/membership">Unlock all deals with Premium <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="container mx-auto px-4">
          {/* Search + Sort */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search perks..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
            <div className="relative">
              <Button variant="outline" size="sm" onClick={() => setShowSort(!showSort)} className="gap-1">
                Sort <ChevronDown className="h-3.5 w-3.5" />
              </Button>
              {showSort && (
                <div className="absolute right-0 top-full z-10 mt-1 w-48 rounded-lg border border-border bg-card p-1 shadow-lg">
                  {sortOptions.map((opt) => (
                    <button key={opt} onClick={() => { setSortBy(opt); setShowSort(false); }}
                      className={`w-full rounded px-3 py-2 text-left text-xs transition-colors hover:bg-secondary ${sortBy === opt ? "text-primary font-medium" : "text-foreground"}`}>
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Category filters */}
          <div className="mb-6 flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <Button key={cat} size="sm" variant={category === cat ? "default" : "outline"} onClick={() => setCategory(cat)} className="rounded-full text-xs">
                {cat}
              </Button>
            ))}
          </div>

          {/* Results count */}
          <p className="mb-4 text-sm text-muted-foreground">{filtered.length} deals</p>

          {/* Perks list */}
          <div className="space-y-3">
            {filtered.map((perk, i) => (
              <motion.div
                key={perk.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.02, 0.3) }}
                className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md sm:flex-row sm:items-center sm:gap-5 sm:p-5"
              >
                <div className="flex items-center gap-3 sm:w-12">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-heading text-xs font-bold text-primary">
                    {perk.initials}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-start gap-2">
                    <h3 className="font-heading text-sm font-semibold text-foreground">{perk.name}</h3>
                    <Badge variant="outline" className="shrink-0 text-[10px]">{perk.category}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{perk.description}</p>
                </div>
                <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                  <span className="text-sm font-bold text-primary">Save {perk.value}</span>
                  {perk.free ? (
                    <Badge className="bg-green-100 text-green-700 border-green-200 text-[10px]">Free</Badge>
                  ) : (
                    <Badge variant="outline" className="text-[10px]"><Lock className="mr-0.5 h-2.5 w-2.5" /> Premium</Badge>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="py-12 text-center text-muted-foreground">No perks found. Try adjusting your filters.</p>
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-card py-12 sm:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">
            How it Works — FundBridge Discounts for Startups
          </h2>
          <p className="mb-8 text-center text-muted-foreground">There are 3 simple steps to claiming your rewards:</p>
          <div className="mx-auto max-w-2xl space-y-6">
            <div>
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">1. Browse the perks</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">We've rounded up {perks.length}+ of the most popular SaaS tools founders actually use—cloud, CRM, analytics, marketing, finance—you name it. You'll get a sneak peek at everything in the library so you know exactly what's waiting for you.</p>
            </div>
            <div>
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">2. Unlock all the incredible discounts</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">You can claim all these deals by purchasing FundBridge Premium. For $99/month or $299/year, you get full access to the library—${(totalValue / 1000000).toFixed(1)} million in savings included. These aren't the same freebie deals you'll find on random coupon sites; we curated the best tools founders actually use.</p>
            </div>
            <div>
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">3. Grab them and go</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Each perk page contains a direct link or a promo code to claim the deal. Most activations take less than 2 minutes. No lengthy application—just click, apply, and save.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PerksPage;
