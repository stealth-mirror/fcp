import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Founder, NexaAI",
    text: "FundBridge connected us with our lead investor in 48 hours. The open rate on our deck submissions was incredible — we closed our seed round in 3 weeks.",
    raised: "$2.1M Seed",
  },
  {
    name: "Marcus Williams",
    role: "Partner, Blue Harbor Ventures",
    text: "As an investor, the deal flow quality is outstanding. I've found 3 portfolio companies through FundBridge that I would have missed otherwise.",
    raised: "Deployed $8M",
  },
  {
    name: "Priya Sharma",
    role: "CEO, HealthStack",
    text: "The smart matching feature saved us months. Instead of cold-emailing 500 VCs, we pitched 12 perfectly-matched investors and got 4 term sheets.",
    raised: "$5M Series A",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-8 max-w-2xl text-center sm:mb-14"
        >
          <h2 className="mb-3 font-heading text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl">
            Why founders & investors <span className="text-gradient">trust FundBridge</span>
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">Real results from real people on both sides of the deal.</p>
        </motion.div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative rounded-xl border border-border bg-card p-4 shadow-sm sm:rounded-2xl sm:p-6"
            >
              <Quote className="mb-3 h-6 w-6 text-blue-200 sm:mb-4 sm:h-8 sm:w-8" />
              <p className="mb-4 text-xs leading-relaxed text-muted-foreground sm:mb-6 sm:text-sm">"{t.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-[10px] text-muted-foreground sm:text-xs">{t.role}</p>
                </div>
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-primary sm:px-3 sm:py-1 sm:text-xs">{t.raised}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
