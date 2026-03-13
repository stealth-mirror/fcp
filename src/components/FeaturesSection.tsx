import { motion } from "framer-motion";
import { Zap, Target, Clock, BarChart3, Shield, Users } from "lucide-react";

const features = [
  { icon: Target, title: "Smart Matching", description: "Our algorithm matches founders with investors based on stage, industry, geography, and check size — so every outreach counts." },
  { icon: Clock, title: "Real-Time Deal Alerts", description: "Investors get instant notifications when a matching startup is raising. Move fast — close before competitors even see the deal." },
  { icon: Zap, title: "One-Click Outreach", description: "Submit your deck directly to investors with a 40%+ reply rate. No cold emails, no guesswork, no middlemen." },
  { icon: BarChart3, title: "Deck Analytics", description: "Know exactly who viewed your deck, how long they spent, and which slides grabbed attention. Data-driven fundraising." },
  { icon: Shield, title: "Verified Investors", description: "Every investor on FundBridge is vetted. Real funds, real check sizes, real commitment to startups." },
  { icon: Users, title: "Two-Sided Marketplace", description: "Founders find investors. Investors discover startups. Both sides win — and speed is the competitive advantage." },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="gradient-surface py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-8 max-w-2xl text-center sm:mb-14"
        >
          <h2 className="mb-3 font-heading text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl">
            Your all-in-one <span className="text-gradient">fundraising engine</span>
          </h2>
          <p className="text-sm text-muted-foreground sm:text-lg">
            Find investors faster. Close deals sooner. Built for speed on both sides of the table.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-xl border border-border bg-card p-4 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 sm:rounded-2xl sm:p-6"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:mb-4 sm:h-12 sm:w-12">
                <f.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <h3 className="mb-1.5 font-heading text-base font-semibold text-foreground sm:mb-2 sm:text-lg">{f.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
