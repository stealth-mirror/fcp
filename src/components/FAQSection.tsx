import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "What is FundBridge?",
    a: "FundBridge is a two-sided fundraising platform that connects startup founders with active investors. Search 15,000+ verified investors by stage, industry, and geography — or if you're an investor, discover high-quality deal flow before competitors.",
  },
  {
    q: "Is FundBridge really free?",
    a: "Yes. 90% of features are free forever — including unlimited investor search, deck submissions, CRM, analytics, and team collaboration. Premium unlocks advanced filters, more outreach, and AI tools.",
  },
  {
    q: "How does it work for investors?",
    a: "Investors create a profile with their thesis, check size, and preferred stages. FundBridge surfaces matching startups in real-time. You get deal alerts, can review decks instantly, and move fast before other funds see the opportunity.",
  },
  {
    q: "What stages and industries are covered?",
    a: "From pre-seed to growth stage, across every industry — SaaS, AI, fintech, healthtech, cleantech, consumer, and more. Our investor database spans 150+ countries.",
  },
  {
    q: "How is FundBridge different from other platforms?",
    a: "FundBridge is built for speed on both sides. Founders get 40%+ reply rates (vs. 2% cold email average). Investors get curated deal flow with urgency signals — see who else is looking at a deal and act before the round closes.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2 className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl">
            Frequently asked questions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-xl border border-border bg-card px-6 shadow-sm"
              >
                <AccordionTrigger className="font-heading text-base font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
