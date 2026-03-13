import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ExternalLink, ChevronDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type Designer = {
  id: string;
  name: string;
  tagline: string;
  startingPrice: string;
  languages: string[];
};

const designers: Designer[] = [
  { id: "1", name: "Blake Wassenaar", tagline: "Proven venture studio, 10 ext 18 yr", startingPrice: "$15,000", languages: ["English"] },
  { id: "2", name: "Jack Zerby", tagline: "$2+ billion raised with our decks", startingPrice: "$4,000", languages: ["English", "Hebrew"] },
  { id: "3", name: "Norman Lammers", tagline: "M&A guy with Design experience", startingPrice: "$3,500", languages: ["English", "German"] },
  { id: "4", name: "Scott Nichols, MBA", tagline: "Get funded faster - $75M+ raised", startingPrice: "$2,750", languages: ["English"] },
  { id: "5", name: "Lokesh Chauhan", tagline: "Top 1% Pitch Deck Designer on Contra", startingPrice: "$1,000", languages: ["English"] },
  { id: "6", name: "Duygu Dülger", tagline: "200+ pitch decks, $140M+ raised", startingPrice: "$1,500", languages: ["English"] },
  { id: "7", name: "Momo Yang", tagline: "Senior Brand Designer", startingPrice: "$1,500", languages: ["English"] },
  { id: "8", name: "Vip Sitaraman", tagline: ">$2B raised for both startups & VCs", startingPrice: "$3,000", languages: ["English"] },
  { id: "9", name: "Peter Korbel", tagline: "$2B+ Raised With 135 Madison Pitch Decks", startingPrice: "$5,000", languages: ["English"] },
  { id: "10", name: "Yusuf Usman", tagline: "$35M+ have been raised with my decks", startingPrice: "$1,000", languages: ["English"] },
  { id: "11", name: "Andy Paterson-Jones", tagline: "Inspiring pitch films and decks", startingPrice: "$5,000", languages: ["English"] },
  { id: "12", name: "Fabiola Porras", tagline: "$300M raised with our pitch decks", startingPrice: "$599", languages: ["English"] },
  { id: "13", name: "Illiya Vjestica", tagline: "Creating impact through storytelling", startingPrice: "$10,000", languages: ["English"] },
  { id: "14", name: "Jared Henriques", tagline: "$400M+ raised with our decks", startingPrice: "$5,000", languages: ["English"] },
  { id: "15", name: "Cristina Dolan", tagline: "MIT alumna, multi-exit founder", startingPrice: "$2,000", languages: ["English", "Spanish"] },
  { id: "16", name: "Karan Shah", tagline: "100+ decks designed for YC/500 startups", startingPrice: "$800", languages: ["English", "Hindi"] },
];

const priceRanges = ["All", "Under $1,000", "$1,000-$3,000", "$3,000-$5,000", "$5,000+"];

const faqs = [
  { q: "What is this website?", a: "It is a directory that helps tech founders find pitch deck designers. It's completely free from both sides and serves as a community service for the FundBridge community and all tech founders." },
  { q: "What designer is the best for me?", a: "It depends. Designers specialize by style, stage, and budget. Our directory helps you filter and focus on the ones that may be a good fit. Then, you should get on a few calls and make your own opinion." },
  { q: "Do you guarantee those designers are good?", a: "While we strive to maintain accurate and up-to-date information, we do not vet, endorse, or guarantee the services provided by the designers listed. You should conduct your own due diligence." },
];

const DeckDesignersPage = () => {
  const [priceFilter, setPriceFilter] = useState("All");
  const [showPrice, setShowPrice] = useState(false);

  const filtered = designers.filter((d) => {
    if (priceFilter === "All") return true;
    const price = parseInt(d.startingPrice.replace(/[$,]/g, ""));
    if (priceFilter === "Under $1,000") return price < 1000;
    if (priceFilter === "$1,000-$3,000") return price >= 1000 && price <= 3000;
    if (priceFilter === "$3,000-$5,000") return price > 3000 && price <= 5000;
    if (priceFilter === "$5,000+") return price > 5000;
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Find the perfect designer for your pitch deck
          </h1>
          <p className="mx-auto mt-3 text-muted-foreground">
            Powered by <span className="font-semibold text-primary">FundBridge</span>
          </p>
        </div>
      </section>

      <section className="pb-12 sm:pb-20">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="mb-6 flex gap-2">
            <div className="relative">
              <Button variant="outline" size="sm" onClick={() => setShowPrice(!showPrice)} className="gap-1 text-xs">
                Pricing <ChevronDown className="h-3 w-3" />
              </Button>
              {showPrice && (
                <div className="absolute left-0 top-full z-10 mt-1 w-44 rounded-lg border border-border bg-card p-1 shadow-lg">
                  {priceRanges.map((p) => (
                    <button key={p} onClick={() => { setPriceFilter(p); setShowPrice(false); }}
                      className={`w-full rounded px-3 py-2 text-left text-xs hover:bg-secondary ${priceFilter === p ? "text-primary font-medium" : "text-foreground"}`}>
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.04, 0.3) }}
                className="group rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md overflow-hidden"
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-primary/5 to-accent/10 relative">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 font-heading text-2xl font-bold text-primary">
                    {d.name.split(" ").map(w => w[0]).join("").substring(0, 2)}
                  </div>
                  <div className="absolute top-2 right-2 flex gap-1">
                    {d.languages.map((lang) => (
                      <Badge key={lang} variant="secondary" className="text-[9px]">{lang}</Badge>
                    ))}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-sm font-semibold text-primary">{d.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{d.tagline}</p>
                  <p className="mt-2 text-xs text-muted-foreground">Starting from <span className="font-semibold text-foreground">{d.startingPrice}</span></p>
                  <Button variant="outline" size="sm" className="mt-3 w-full rounded-full text-xs">
                    View Profile <ExternalLink className="ml-1 h-3 w-3" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border bg-card py-12 sm:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
          <div className="mx-auto max-w-2xl">
            <Accordion type="single" collapsible>
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-sm font-semibold">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DeckDesignersPage;
