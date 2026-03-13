import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ExternalLink, ChevronDown, Globe } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type Advisor = {
  id: string;
  name: string;
  industries: string;
  roundSize: string;
  countries: string[];
  feeStructure: string;
};

const advisors: Advisor[] = [
  { id: "1", name: "Abhiram Singamsetti", industries: "MedTech, CleanTech, Climate, eCommerce, Marketplaces", roundSize: "Rounds up to $4M", countries: ["India", "Switzerland", "USA"], feeStructure: "Success fee" },
  { id: "2", name: "Sabih Mohsin Saleem", industries: "AI/ML, FinTech, MedTech, SaaS", roundSize: "Rounds from $4M to $20M", countries: ["USA", "Canada", "UK", "Germany"], feeStructure: "Retainer + success" },
  { id: "3", name: "Eduardo Paperini", industries: "AI/ML, Deeptech, FinTech, SaaS, Hardware, Enterprise", roundSize: "Rounds from $750k to $10M", countries: ["Germany", "Norway", "Sweden", "Spain", "UK", "USA"], feeStructure: "Success fee" },
  { id: "4", name: "Simon Fox", industries: "CleanTech, Deeptech, FinTech, MedTech, SaaS", roundSize: "Rounds from $4M to $20M", countries: ["Netherlands", "Germany", "UK", "France"], feeStructure: "Retainer" },
  { id: "5", name: "Andrei Joosten", industries: "Climate, eCommerce, Marketplaces, MedTech, SaaS, Hardware", roundSize: "Rounds from $4M to $10M", countries: ["Poland", "UK", "UAE", "USA", "Portugal"], feeStructure: "Success fee" },
  { id: "6", name: "Oskar Rozwens", industries: "Web3, AI/ML", roundSize: "Rounds from $750k to $10M", countries: ["Canada", "USA"], feeStructure: "Equity" },
  { id: "7", name: "Gaurav Bansal", industries: "FinTech, Deeptech, Climate, CleanTech, SaaS", roundSize: "Rounds up to $4M", countries: ["UAE", "Saudi Arabia", "Qatar"], feeStructure: "Success fee" },
  { id: "8", name: "Allan Faure", industries: "FinTech, eCommerce, SaaS, Web3, AI/ML, Cyber", roundSize: "Rounds up to $4M", countries: ["UK", "Germany", "USA"], feeStructure: "Retainer + success" },
  { id: "9", name: "Joel Guerrero", industries: "Deeptech, eCommerce, FinTech, Hardware, MedTech, SaaS", roundSize: "Rounds from $750k to $10M", countries: ["USA", "Mexico", "Colombia"], feeStructure: "Success fee" },
  { id: "10", name: "Maria Santos", industries: "SaaS, Climate, Consumer, Impact", roundSize: "Rounds up to $4M", countries: ["Portugal", "Spain", "Brazil"], feeStructure: "Equity" },
  { id: "11", name: "James O'Brien", industries: "AI/ML, Enterprise, Cybersecurity", roundSize: "Rounds from $4M to $20M", countries: ["USA", "UK", "Ireland"], feeStructure: "Retainer" },
  { id: "12", name: "Priya Menon", industries: "Healthtech, Edtech, SaaS, Consumer", roundSize: "Rounds up to $4M", countries: ["India", "Singapore", "UAE"], feeStructure: "Success fee" },
];

const roundFilters = ["All", "Up to $4M", "$4M-$10M", "$4M-$20M"];
const feeFilters = ["All", "Success fee", "Retainer", "Retainer + success", "Equity"];

const faqs = [
  { q: "What is this website?", a: "It is a directory that helps tech founders find fundraising advisors. It's completely free from both sides and serves as a community service for the FundBridge community." },
  { q: "What advisor is the best for me?", a: "It depends. Advisors specialize by geography, industry, and round size. Filter by these criteria to find the best match, then schedule introductory calls." },
  { q: "Do you guarantee those advisors are good?", a: "We do not vet, endorse, or guarantee the services provided. You should conduct your own due diligence before engaging any advisor." },
  { q: "How do advisors typically charge?", a: "Fee structures vary: some charge success fees (% of capital raised), others work on retainer, and some take equity. Our directory lets you filter by fee structure." },
];

const FundraisersPage = () => {
  const [roundFilter, setRoundFilter] = useState("All");
  const [feeFilter, setFeeFilter] = useState("All");
  const [showRound, setShowRound] = useState(false);
  const [showFee, setShowFee] = useState(false);

  const filtered = advisors.filter((a) => {
    const matchRound = roundFilter === "All" || a.roundSize.includes(roundFilter.replace("Up to ", "up to ").replace("$4M-$10M", "$4M to $10M").replace("$4M-$20M", "$4M to $20M"));
    const matchFee = feeFilter === "All" || a.feeStructure === feeFilter;
    return matchRound && matchFee;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Find the perfect fundraising advisor for your startup
          </h1>
          <p className="mx-auto mt-3 text-muted-foreground">
            Powered by <span className="font-semibold text-primary">FundBridge</span>
          </p>
        </div>
      </section>

      <section className="pb-12 sm:pb-20">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="mb-6 flex flex-wrap gap-2">
            <div className="relative">
              <Button variant="outline" size="sm" onClick={() => { setShowRound(!showRound); setShowFee(false); }} className="gap-1 text-xs">
                Round size <ChevronDown className="h-3 w-3" />
              </Button>
              {showRound && (
                <div className="absolute left-0 top-full z-10 mt-1 w-40 rounded-lg border border-border bg-card p-1 shadow-lg">
                  {roundFilters.map((r) => (
                    <button key={r} onClick={() => { setRoundFilter(r); setShowRound(false); }}
                      className={`w-full rounded px-3 py-2 text-left text-xs hover:bg-secondary ${roundFilter === r ? "text-primary font-medium" : "text-foreground"}`}>
                      {r}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="relative">
              <Button variant="outline" size="sm" onClick={() => { setShowFee(!showFee); setShowRound(false); }} className="gap-1 text-xs">
                Fee structure <ChevronDown className="h-3 w-3" />
              </Button>
              {showFee && (
                <div className="absolute left-0 top-full z-10 mt-1 w-44 rounded-lg border border-border bg-card p-1 shadow-lg">
                  {feeFilters.map((f) => (
                    <button key={f} onClick={() => { setFeeFilter(f); setShowFee(false); }}
                      className={`w-full rounded px-3 py-2 text-left text-xs hover:bg-secondary ${feeFilter === f ? "text-primary font-medium" : "text-foreground"}`}>
                      {f}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.04, 0.3) }}
                className="rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md overflow-hidden"
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-primary/5 to-accent/10 relative">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 font-heading text-2xl font-bold text-primary">
                    {a.name.split(" ").map(w => w[0]).join("").substring(0, 2)}
                  </div>
                  <div className="absolute top-2 right-2 flex flex-wrap gap-1 max-w-[60%] justify-end">
                    {a.countries.slice(0, 3).map((c) => (
                      <Badge key={c} variant="secondary" className="text-[9px]">{c}</Badge>
                    ))}
                    {a.countries.length > 3 && <Badge variant="secondary" className="text-[9px]">+{a.countries.length - 3}</Badge>}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-sm font-semibold text-primary">{a.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{a.industries}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{a.roundSize}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px]">{a.feeStructure}</Badge>
                  </div>
                  <Button variant="outline" size="sm" className="mt-3 w-full rounded-full text-xs">
                    Get in Touch <ExternalLink className="ml-1 h-3 w-3" />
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

export default FundraisersPage;
