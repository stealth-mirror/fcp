import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ExternalLink, ChevronDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type Builder = {
  id: string;
  name: string;
  startingPrice: string;
  languages: string;
  specialties: string[];
  acceptsEquity: boolean;
};

const builders: Builder[] = [
  { id: "1", name: "Luke Dalton", startingPrice: "$4k", languages: "English", specialties: ["SaaS", "Web3", "Fintech"], acceptsEquity: false },
  { id: "2", name: "Krishna Garigipati", startingPrice: "$5k", languages: "English", specialties: ["SaaS", "AI"], acceptsEquity: false },
  { id: "3", name: "Aleksandr Ivannikov", startingPrice: "$10k", languages: "English", specialties: ["AI", "Web3", "Fintech"], acceptsEquity: true },
  { id: "4", name: "Olken Merxira", startingPrice: "$10k", languages: "English", specialties: ["SaaS", "AI", "Ecommerce"], acceptsEquity: false },
  { id: "5", name: "Faseel Anwar", startingPrice: "$3k", languages: "English", specialties: ["SaaS", "Web3", "Mobile app"], acceptsEquity: false },
  { id: "6", name: "Promise Ekorko", startingPrice: "$15k", languages: "English", specialties: ["SaaS", "Marketplaces", "Mobile app"], acceptsEquity: false },
  { id: "7", name: "Alireza Bashiri", startingPrice: "$7k", languages: "English", specialties: ["SaaS", "AI", "Mobile app"], acceptsEquity: true },
  { id: "8", name: "Stefan Wagner", startingPrice: "$3k", languages: "English, German", specialties: ["SaaS", "AI", "Mobile app"], acceptsEquity: false },
  { id: "9", name: "Saad Mehdaoui", startingPrice: "$2k", languages: "English, Portuguese, Spanish, French, Arabic", specialties: ["SaaS", "Fintech", "Mobile app"], acceptsEquity: false },
  { id: "10", name: "Afrasiab", startingPrice: "$5k", languages: "English", specialties: ["SaaS", "Marketplaces", "Ecommerce"], acceptsEquity: false },
  { id: "11", name: "Josh Love", startingPrice: "$5k", languages: "English, Spanish", specialties: ["SaaS", "Healthtech", "Mobile app"], acceptsEquity: true },
  { id: "12", name: "Başak Uğur Önem", startingPrice: "$4k", languages: "English", specialties: ["AI", "Web3", "Fintech"], acceptsEquity: false },
  { id: "13", name: "Maria Rodriguez", startingPrice: "$6k", languages: "English, Spanish", specialties: ["SaaS", "Edtech", "Mobile app"], acceptsEquity: false },
  { id: "14", name: "Chen Wei", startingPrice: "$8k", languages: "English, Chinese", specialties: ["AI", "Fintech", "Enterprise"], acceptsEquity: true },
  { id: "15", name: "Raj Patel", startingPrice: "$4k", languages: "English, Hindi", specialties: ["SaaS", "Marketplace", "AI"], acceptsEquity: false },
  { id: "16", name: "Anna Kowalski", startingPrice: "$5k", languages: "English, Polish", specialties: ["Mobile app", "Consumer", "SaaS"], acceptsEquity: false },
];

const mvpTypes = ["All", "SaaS", "AI", "Mobile app", "Web3", "Fintech", "Marketplace", "Ecommerce", "Healthtech"];
const equityOptions = ["All", "Yes", "No"];

const faqs = [
  { q: "What is this website?", a: "It is a directory that helps tech founders find MVP builders. It's completely free from both sides and serves as a community service for the FundBridge community and more generally all tech founders." },
  { q: "What builder is the best for me?", a: "It depends on your tech stack, budget, and timeline. Use our filters to narrow down builders by specialty, pricing, and whether they accept equity." },
  { q: "Do you guarantee those builders are good?", a: "While we strive to maintain accurate information, we do not vet or guarantee the services provided. You should conduct your own due diligence before hiring." },
  { q: "Can I pay with equity?", a: "Some builders accept equity as partial or full payment. Use the 'Accepts equity?' filter to find them." },
];

const MVPBuildersPage = () => {
  const [typeFilter, setTypeFilter] = useState("All");
  const [equityFilter, setEquityFilter] = useState("All");
  const [showType, setShowType] = useState(false);
  const [showEquity, setShowEquity] = useState(false);

  const filtered = builders.filter((b) => {
    const matchType = typeFilter === "All" || b.specialties.includes(typeFilter);
    const matchEquity = equityFilter === "All" || (equityFilter === "Yes" ? b.acceptsEquity : !b.acceptsEquity);
    return matchType && matchEquity;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Find the perfect MVP builder for your startup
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
              <Button variant="outline" size="sm" onClick={() => { setShowType(!showType); setShowEquity(false); }} className="gap-1 text-xs">
                MVP type <ChevronDown className="h-3 w-3" />
              </Button>
              {showType && (
                <div className="absolute left-0 top-full z-10 mt-1 w-40 rounded-lg border border-border bg-card p-1 shadow-lg">
                  {mvpTypes.map((t) => (
                    <button key={t} onClick={() => { setTypeFilter(t); setShowType(false); }}
                      className={`w-full rounded px-3 py-2 text-left text-xs hover:bg-secondary ${typeFilter === t ? "text-primary font-medium" : "text-foreground"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="relative">
              <Button variant="outline" size="sm" onClick={() => { setShowEquity(!showEquity); setShowType(false); }} className="gap-1 text-xs">
                Accepts equity? <ChevronDown className="h-3 w-3" />
              </Button>
              {showEquity && (
                <div className="absolute left-0 top-full z-10 mt-1 w-32 rounded-lg border border-border bg-card p-1 shadow-lg">
                  {equityOptions.map((e) => (
                    <button key={e} onClick={() => { setEquityFilter(e); setShowEquity(false); }}
                      className={`w-full rounded px-3 py-2 text-left text-xs hover:bg-secondary ${equityFilter === e ? "text-primary font-medium" : "text-foreground"}`}>
                      {e}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.04, 0.3) }}
                className="rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md overflow-hidden"
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-primary/5 to-accent/10 relative">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 font-heading text-2xl font-bold text-primary">
                    {b.name.split(" ").map(w => w[0]).join("").substring(0, 2)}
                  </div>
                  <div className="absolute top-2 right-2 flex flex-wrap gap-1 max-w-[70%] justify-end">
                    {b.specialties.map((s) => (
                      <Badge key={s} variant="secondary" className="text-[9px]">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-sm font-semibold text-primary">{b.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">Starting from <span className="font-semibold text-foreground">{b.startingPrice}</span></p>
                  <p className="mt-1 text-xs text-muted-foreground">Speaks {b.languages}</p>
                  {b.acceptsEquity && (
                    <Badge className="mt-2 bg-green-100 text-green-700 border-green-200 text-[10px]">Accepts equity</Badge>
                  )}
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

export default MVPBuildersPage;
