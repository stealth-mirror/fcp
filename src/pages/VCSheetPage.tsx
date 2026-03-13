import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, TrendingUp, Users, Star, MapPin, Building2, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

const stages = [
  { label: "Early Stage", href: "#" },
  { label: "Pre-seed", href: "#" },
  { label: "Seed", href: "#" },
  { label: "Series A", href: "#" },
  { label: "Series B", href: "#" },
];

const types = [
  { label: "Angel groups", href: "#" },
  { label: "Corporate VCs", href: "#" },
  { label: "Family offices", href: "#" },
  { label: "Incubators & Accelerators", href: "#" },
  { label: "PE firms", href: "#" },
  { label: "Solo angels", href: "#" },
  { label: "Startup studios", href: "#" },
  { label: "VC firms", href: "#" },
];

const industries = [
  "AI / ML", "Biotech", "Cleantech", "Consumer", "Crypto / Web3", "Cybersecurity",
  "Deeptech", "E-commerce", "Edtech", "Enterprise", "Fintech", "Foodtech",
  "Gaming", "Hardware", "Healthtech", "HR Tech", "IoT", "Legal Tech",
  "Logistics", "Marketplace", "Media", "Proptech", "Robotics", "SaaS", "Social Impact",
];

const locations = [
  "United States", "United Kingdom", "Germany", "France", "India", "Canada",
  "Israel", "Singapore", "Brazil", "Netherlands", "Australia", "Japan",
  "Sweden", "Spain", "South Korea", "Switzerland", "UAE", "Nigeria",
];

const filterTabs = [
  { icon: TrendingUp, label: "Stages" },
  { icon: Users, label: "Investor types" },
  { icon: Star, label: "Lead" },
  { icon: Building2, label: "Industries" },
  { icon: MapPin, label: "Locations" },
];

const VCSheetPage = () => {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("Stages");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-12 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container relative mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Lists of Investors
          </h1>
          <h2 className="mt-2 font-heading text-xl text-foreground sm:text-2xl md:text-3xl">
            Browse by Type, Industry, Stage and Location
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground sm:text-lg">
            Discover comprehensive investor lists tailored to your fundraising needs. Browse through curated lists of investors filtered by investment stage, industry focus, geographical location, and more.
          </p>

          <div className="mx-auto mt-8 max-w-lg relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search an investor list" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 rounded-full" />
          </div>

          {/* Filter tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground">Find</span>
            <Badge variant="outline" className="text-xs">investors</Badge>
            <span className="text-sm text-muted-foreground">by:</span>
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {filterTabs.map((tab) => (
              <Button
                key={tab.label}
                size="sm"
                variant={activeTab === tab.label ? "default" : "outline"}
                onClick={() => setActiveTab(tab.label)}
                className="gap-1.5 rounded-full text-xs"
              >
                <tab.icon className="h-3.5 w-3.5" /> {tab.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="py-8 sm:py-16">
        <div className="container mx-auto px-4">
          {/* By Stage */}
          <div className="mb-12">
            <h3 className="mb-4 font-heading text-lg font-semibold text-foreground sm:text-xl">Find investors by stage of investment</h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {stages.map((s) => (
                <Link key={s.label} to={s.href} className="rounded-lg border border-border p-3 text-sm font-medium text-primary transition-colors hover:bg-secondary">
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          {/* By Type */}
          <div className="mb-12">
            <h3 className="mb-4 font-heading text-lg font-semibold text-foreground sm:text-xl">Find investors by investor type</h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {types.map((t) => (
                <Link key={t.label} to={t.href} className="rounded-lg border border-border p-3 text-sm font-medium text-primary transition-colors hover:bg-secondary">
                  {t.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Lead */}
          <div className="mb-12">
            <h3 className="mb-4 font-heading text-lg font-semibold text-foreground sm:text-xl">Find lead investors</h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <Link to="#" className="rounded-lg border border-border p-3 text-sm font-medium text-primary transition-colors hover:bg-secondary">
                Always leading
              </Link>
            </div>
          </div>

          {/* By Industry */}
          <div className="mb-12">
            <h3 className="mb-4 font-heading text-lg font-semibold text-foreground sm:text-xl">Find investors by industry</h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {industries.filter((ind) => !search || ind.toLowerCase().includes(search.toLowerCase())).map((ind) => (
                <Link key={ind} to="#" className="rounded-lg border border-border p-3 text-sm font-medium text-primary transition-colors hover:bg-secondary">
                  {ind}
                </Link>
              ))}
            </div>
          </div>

          {/* By Location */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold text-foreground sm:text-xl">Find investors by location</h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {locations.map((loc) => (
                <Link key={loc} to="#" className="rounded-lg border border-border p-3 text-sm font-medium text-primary transition-colors hover:bg-secondary">
                  {loc}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VCSheetPage;
