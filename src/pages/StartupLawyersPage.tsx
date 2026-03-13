import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type Lawyer = {
  id: string;
  name: string;
  firm: string;
  location: string;
  specialties: string[];
  startingPrice: string;
};

const lawyers: Lawyer[] = [
  { id: "1", name: "Wilson Sonsini", firm: "Wilson Sonsini Goodrich & Rosati", location: "Palo Alto, CA", specialties: ["SAFE Notes", "Series A", "M&A"], startingPrice: "$5,000" },
  { id: "2", name: "Cooley LLP", firm: "Cooley LLP", location: "San Francisco, CA", specialties: ["VC Financing", "IPO", "Tech"], startingPrice: "$4,000" },
  { id: "3", name: "Orrick", firm: "Orrick, Herrington & Sutcliffe", location: "San Francisco, CA", specialties: ["Startup Formation", "IP", "Fintech"], startingPrice: "$3,500" },
  { id: "4", name: "Gunderson Dettmer", firm: "Gunderson Dettmer", location: "Silicon Valley, CA", specialties: ["Emerging Companies", "VC", "Seed"], startingPrice: "$2,500" },
  { id: "5", name: "Goodwin Procter", firm: "Goodwin Procter LLP", location: "Boston, MA", specialties: ["Life Sciences", "PE", "Growth Equity"], startingPrice: "$4,500" },
  { id: "6", name: "Clerky", firm: "Clerky", location: "San Francisco, CA", specialties: ["Formation", "SAFE Notes", "Seed"], startingPrice: "$799" },
  { id: "7", name: "Fenwick & West", firm: "Fenwick & West LLP", location: "Mountain View, CA", specialties: ["Tech M&A", "IP", "VC"], startingPrice: "$4,000" },
  { id: "8", name: "Latham & Watkins", firm: "Latham & Watkins LLP", location: "San Francisco, CA", specialties: ["Growth Equity", "IPO", "Tech"], startingPrice: "$6,000" },
  { id: "9", name: "DLA Piper", firm: "DLA Piper LLP", location: "Global", specialties: ["Cross-border", "VC", "IP"], startingPrice: "$3,000" },
  { id: "10", name: "Lowenstein Sandler", firm: "Lowenstein Sandler LLP", location: "New York, NY", specialties: ["VC Financing", "Tech", "Life Sciences"], startingPrice: "$3,500" },
  { id: "11", name: "Stripe Atlas Legal", firm: "Stripe Atlas", location: "Remote", specialties: ["Incorporation", "Banking", "Tax"], startingPrice: "$500" },
  { id: "12", name: "LegalZoom", firm: "LegalZoom", location: "Remote", specialties: ["Formation", "Trademarks", "Compliance"], startingPrice: "$299" },
];

const faqs = [
  { q: "What is this website?", a: "It is a directory that helps tech founders find startup lawyers. It's completely free from both sides and serves as a community service for the FundBridge community and more generally all tech founders." },
  { q: "What lawyer is the best for me?", a: "It depends. Lawyers specialize by jurisdiction and by expertise. Our directory helps you filter and focus on the ones that may be a good fit. Then, you should get on a few calls and make your own opinion." },
  { q: "Do you guarantee those lawyers are good?", a: "While we strive to maintain accurate and up-to-date information, we do not vet, endorse, or guarantee the services provided by the lawyers listed. You should conduct your own due diligence before hiring a lawyer." },
  { q: "What's the difference between a lawyer and an attorney?", a: "When you find out, please let us know :p" },
];

const StartupLawyersPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Find the perfect lawyer for your startup
          </h1>
          <p className="mx-auto mt-3 text-muted-foreground">
            Powered by <span className="font-semibold text-primary">FundBridge</span>
          </p>
        </div>
      </section>

      <section className="pb-12 sm:pb-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {lawyers.map((l, i) => (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.04, 0.3) }}
                className="rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md overflow-hidden"
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-primary/5 to-accent/10">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 font-heading text-2xl font-bold text-primary">
                    {l.name.split(" ").map(w => w[0]).join("").substring(0, 2)}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-sm font-semibold text-primary">{l.name}</h3>
                  <p className="text-xs text-muted-foreground">{l.firm}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{l.location}</p>
                  <p className="mt-2 text-xs text-muted-foreground">Starting from <span className="font-semibold text-foreground">{l.startingPrice}</span></p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {l.specialties.map((s) => (
                      <Badge key={s} variant="secondary" className="text-[9px]">{s}</Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="mt-3 w-full rounded-full text-xs">
                    Contact <ExternalLink className="ml-1 h-3 w-3" />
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

export default StartupLawyersPage;
