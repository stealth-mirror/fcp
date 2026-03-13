import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin } from "lucide-react";

type DealPin = {
  id: string;
  city: string;
  country: string;
  founder: string;
  startup: string;
  raised: string;
  stage: string;
  industry: string;
  year: number;
  x: number;
  y: number;
};

const deals: DealPin[] = [
  { id: "1", city: "San Francisco", country: "USA", founder: "Sarah Chen", startup: "NexaAI", raised: "$2.1M", stage: "Seed", industry: "AI", year: 2025, x: 14, y: 38 },
  { id: "2", city: "New York", country: "USA", founder: "Zach Barney", startup: "Mobly", raised: "$2.5M", stage: "Seed", industry: "SaaS", year: 2025, x: 21, y: 36 },
  { id: "3", city: "London", country: "UK", founder: "James Wright", startup: "PayFlow", raised: "$5M", stage: "Series A", industry: "Fintech", year: 2025, x: 47, y: 28 },
  { id: "4", city: "Berlin", country: "Germany", founder: "Lena Müller", startup: "GreenStack", raised: "$3.2M", stage: "Seed", industry: "Cleantech", year: 2024, x: 50, y: 27 },
  { id: "5", city: "Lagos", country: "Nigeria", founder: "Adebayo Okun", startup: "FarmLink", raised: "$1.5M", stage: "Seed", industry: "Agritech", year: 2025, x: 48, y: 52 },
  { id: "6", city: "Singapore", country: "Singapore", founder: "Wei Lin", startup: "ShopMate", raised: "$4M", stage: "Series A", industry: "Marketplace", year: 2025, x: 76, y: 52 },
  { id: "7", city: "São Paulo", country: "Brazil", founder: "Ana Costa", startup: "EduNova", raised: "$750K", stage: "Pre-seed", industry: "Edtech", year: 2024, x: 28, y: 65 },
  { id: "8", city: "Dubai", country: "UAE", founder: "Omar Al-Rashid", startup: "PropTech.io", raised: "$8M", stage: "Series A", industry: "Proptech", year: 2025, x: 58, y: 40 },
  { id: "9", city: "Bangalore", country: "India", founder: "Priya Sharma", startup: "HealthStack", raised: "$5M", stage: "Series A", industry: "Healthtech", year: 2025, x: 68, y: 45 },
  { id: "10", city: "Tokyo", country: "Japan", founder: "Yuki Tanaka", startup: "RoboServe", raised: "$6M", stage: "Series A", industry: "Hardware", year: 2025, x: 83, y: 34 },
  { id: "11", city: "Sydney", country: "Australia", founder: "Tom Blake", startup: "MediaPulse", raised: "$1.2M", stage: "Seed", industry: "Media", year: 2024, x: 86, y: 68 },
  { id: "12", city: "Nairobi", country: "Kenya", founder: "Grace Njeri", startup: "PayEasy", raised: "$2M", stage: "Seed", industry: "Fintech", year: 2025, x: 55, y: 55 },
  { id: "13", city: "Paris", country: "France", founder: "Pierre Dubois", startup: "DeepBio", raised: "$4.5M", stage: "Series A", industry: "Biotech", year: 2025, x: 47, y: 30 },
  { id: "14", city: "Seoul", country: "South Korea", founder: "Min-Ji Park", startup: "GameForge", raised: "$3M", stage: "Seed", industry: "Gaming", year: 2025, x: 81, y: 35 },
  { id: "15", city: "Mexico City", country: "Mexico", founder: "Carlos Rivera", startup: "FinaLink", raised: "$500K", stage: "Pre-seed", industry: "Fintech", year: 2024, x: 16, y: 48 },
];

const totalRaised = deals.reduce((sum, d) => {
  const num = parseFloat(d.raised.replace(/[$MK]/g, ""));
  const mult = d.raised.includes("M") ? 1000000 : d.raised.includes("K") ? 1000 : 1;
  return sum + num * mult;
}, 0);

const SuccessMapPage = () => {
  const [selectedDeal, setSelectedDeal] = useState<DealPin | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="gradient-surface py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-3 font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            Success Stories <span className="text-gradient">Around the World</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base lg:text-lg">
            Explore deals facilitated through FundBridge across {deals.length} cities worldwide.
          </p>
        </div>
      </div>

      {/* Stats bar */}
      <div className="border-b border-border bg-card py-6 sm:py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-4 text-center sm:gap-8">
            <div>
              <p className="font-heading text-xl font-bold text-primary sm:text-2xl md:text-3xl">{deals.length}</p>
              <p className="text-xs text-muted-foreground sm:text-sm">Deals closed</p>
            </div>
            <div>
              <p className="font-heading text-xl font-bold text-primary sm:text-2xl md:text-3xl">${(totalRaised / 1000000).toFixed(1)}M+</p>
              <p className="text-xs text-muted-foreground sm:text-sm">Capital facilitated</p>
            </div>
            <div>
              <p className="font-heading text-xl font-bold text-primary sm:text-2xl md:text-3xl">{new Set(deals.map(d => d.country)).size}</p>
              <p className="text-xs text-muted-foreground sm:text-sm">Countries</p>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="relative mx-auto aspect-[2/1] max-w-5xl overflow-hidden rounded-2xl border border-border bg-blue-950 shadow-xl sm:rounded-3xl">
          <div className="absolute inset-0 opacity-20">
            <svg viewBox="0 0 1000 500" className="h-full w-full">
              <ellipse cx="180" cy="200" rx="100" ry="80" fill="currentColor" className="text-blue-300" />
              <ellipse cx="250" cy="350" rx="50" ry="80" fill="currentColor" className="text-blue-300" />
              <ellipse cx="480" cy="180" rx="60" ry="100" fill="currentColor" className="text-blue-300" />
              <ellipse cx="500" cy="300" rx="70" ry="80" fill="currentColor" className="text-blue-300" />
              <ellipse cx="650" cy="250" rx="50" ry="60" fill="currentColor" className="text-blue-300" />
              <ellipse cx="700" cy="200" rx="80" ry="60" fill="currentColor" className="text-blue-300" />
              <ellipse cx="800" cy="220" rx="50" ry="50" fill="currentColor" className="text-blue-300" />
              <ellipse cx="850" cy="380" rx="50" ry="40" fill="currentColor" className="text-blue-300" />
            </svg>
          </div>

          {deals.map((deal) => (
            <motion.button
              key={deal.id}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${deal.x}%`, top: `${deal.y}%` }}
              onClick={() => setSelectedDeal(selectedDeal?.id === deal.id ? null : deal)}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: Math.random() * 0.5 + 0.2, type: "spring" }}
            >
              <div className="relative">
                <div className="absolute -inset-2 animate-ping rounded-full bg-primary/30" />
                <div className="relative flex h-3 w-3 items-center justify-center rounded-full border-2 border-primary-foreground bg-primary shadow-lg sm:h-4 sm:w-4">
                  <div className="h-1 w-1 rounded-full bg-primary-foreground sm:h-1.5 sm:w-1.5" />
                </div>
              </div>
            </motion.button>
          ))}

          {selectedDeal && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute left-1/2 top-4 z-20 w-[200px] -translate-x-1/2 rounded-xl border border-border bg-card p-3 shadow-xl sm:p-4"
            >
              <button
                onClick={() => setSelectedDeal(null)}
                className="absolute right-2 top-2 text-xs text-muted-foreground hover:text-foreground"
              >✕</button>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-heading text-xs font-bold text-foreground sm:text-sm">{selectedDeal.startup}</p>
                  <p className="text-[10px] text-muted-foreground sm:text-xs">{selectedDeal.founder}</p>
                </div>
                <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                  {selectedDeal.raised}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1 text-[10px] text-muted-foreground sm:text-xs">
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{selectedDeal.city}</span>
                <span>·</span>
                <span>{selectedDeal.stage}</span>
                <span>·</span>
                <span>{selectedDeal.industry}</span>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Deal list */}
      <div className="container mx-auto px-4 pb-12 sm:pb-16">
        <h2 className="mb-4 font-heading text-xl font-bold text-foreground sm:mb-6 sm:text-2xl">Recent Deals</h2>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {deals.slice(0, 9).map((deal, i) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md sm:p-5"
            >
              <div className="mb-2 flex items-center justify-between sm:mb-3">
                <span className="font-heading text-sm font-semibold text-foreground sm:text-base">{deal.startup}</span>
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-primary sm:px-2.5 sm:text-xs">{deal.raised}</span>
              </div>
              <p className="mb-2 text-xs text-muted-foreground sm:text-sm">Founded by {deal.founder}</p>
              <div className="flex flex-wrap gap-1.5 text-[10px] text-muted-foreground sm:gap-2 sm:text-xs">
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{deal.city}, {deal.country}</span>
                <span className="rounded border border-border px-1.5 py-0.5">{deal.stage}</span>
                <span className="rounded border border-border px-1.5 py-0.5">{deal.industry}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SuccessMapPage;
