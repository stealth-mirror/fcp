import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, Eye, Star, Layout } from "lucide-react";

type Deck = {
  id: string;
  startup: string;
  raised: string;
  stage: string;
  industry: string;
  year: number;
  slides: number;
  category: string;
};

const decks: Deck[] = [
  { id: "1", startup: "Airbnb", raised: "$600K", stage: "Seed", industry: "Marketplace", year: 2009, slides: 14, category: "Financials" },
  { id: "2", startup: "Buffer", raised: "$500K", stage: "Seed", industry: "SaaS", year: 2011, slides: 13, category: "Traction" },
  { id: "3", startup: "Front", raised: "$10M", stage: "Series A", industry: "SaaS", year: 2016, slides: 15, category: "Product" },
  { id: "4", startup: "Intercom", raised: "$6M", stage: "Series A", industry: "SaaS", year: 2014, slides: 12, category: "Team" },
  { id: "5", startup: "Mixpanel", raised: "$10M", stage: "Series A", industry: "Analytics", year: 2012, slides: 28, category: "Product" },
  { id: "6", startup: "Coinbase", raised: "$25M", stage: "Series B", industry: "Crypto", year: 2015, slides: 16, category: "Traction" },
  { id: "7", startup: "Uber", raised: "$1.25M", stage: "Seed", industry: "Mobility", year: 2008, slides: 25, category: "Market" },
  { id: "8", startup: "LinkedIn", raised: "$10M", stage: "Series B", industry: "Social", year: 2004, slides: 18, category: "Team" },
  { id: "9", startup: "Tinder", raised: "N/A", stage: "Internal", industry: "Social", year: 2012, slides: 20, category: "Product" },
  { id: "10", startup: "Peloton", raised: "$3.5M", stage: "Seed", industry: "Fitness", year: 2013, slides: 16, category: "Market" },
  { id: "11", startup: "Revolut", raised: "$1.5M", stage: "Seed", industry: "Fintech", year: 2015, slides: 14, category: "Financials" },
  { id: "12", startup: "Canva", raised: "$3M", stage: "Seed", industry: "Design", year: 2013, slides: 21, category: "Product" },
  { id: "13", startup: "Dropbox", raised: "$1.2M", stage: "Seed", industry: "Cloud", year: 2007, slides: 10, category: "Product" },
  { id: "14", startup: "Spotify", raised: "$21M", stage: "Series A", industry: "Music", year: 2008, slides: 24, category: "Market" },
  { id: "15", startup: "Square", raised: "$10M", stage: "Series A", industry: "Fintech", year: 2010, slides: 16, category: "Financials" },
  { id: "16", startup: "Snapchat", raised: "$485K", stage: "Seed", industry: "Social", year: 2012, slides: 12, category: "Traction" },
];

const categories = ["All", "Financials", "Team", "Traction", "Product", "Market"];

const OpenDeckPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = decks.filter((d) => {
    const matchSearch = d.startup.toLowerCase().includes(search.toLowerCase()) || d.industry.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || d.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Pitch Deck Examples:
          </h1>
          <h2 className="mt-1 font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
            Explore <span className="text-gradient">1,500+</span> Startup Slides
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground sm:text-lg">
            Pitch deck inspiration designed to turn your idea into an investment. Looking for the best pitch deck examples to guide your fundraising? OpenDeck is a free library of startup decks, organized by category — financials, team, traction, product, and more.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
            Whether you're starting from scratch or polishing your final draft, these slides provide the inspiration and structure you need to tell your story, design compelling visuals, and capture investor attention.
          </p>
        </div>
      </section>

      <section className="pb-12 sm:pb-20">
        <div className="container mx-auto px-4">
          {/* Category tabs */}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <Button key={cat} size="sm" variant={category === cat ? "default" : "outline"} onClick={() => setCategory(cat)} className="rounded-full text-xs">
                {cat}
              </Button>
            ))}
          </div>

          <div className="mb-6 relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by company or industry..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((deck, i) => (
              <motion.div
                key={deck.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.03, 0.3) }}
                className="group cursor-pointer rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md"
              >
                <div className="flex h-36 items-center justify-center rounded-t-xl bg-gradient-to-br from-primary/10 to-accent/10 relative overflow-hidden">
                  <span className="font-heading text-3xl font-bold text-primary/40 group-hover:text-primary/60 transition-colors">{deck.startup}</span>
                  <Badge variant="secondary" className="absolute top-2 right-2 text-[10px]">{deck.category}</Badge>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-sm font-semibold text-foreground">{deck.startup} Pitch Deck</h3>
                  <p className="text-xs text-muted-foreground">{deck.stage} · {deck.year} · {deck.slides} slides</p>
                  <div className="mt-2 flex items-center justify-between">
                    <Badge variant="outline" className="text-[10px]">{deck.industry}</Badge>
                    <span className="text-xs font-bold text-primary">{deck.raised}</span>
                  </div>
                  <Button size="sm" variant="ghost" className="mt-2 w-full text-xs">
                    <Eye className="mr-1 h-3 w-3" /> View Deck
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="py-12 text-center text-muted-foreground">No decks found.</p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OpenDeckPage;
