import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Sparkles } from "lucide-react";

const freeFeatures = [
  "Unlimited investor search",
  "Submit unlimited decks",
  "Deck analytics & tracking",
  "Fundraising CRM",
  "Automatic follow-ups",
  "Team collaboration",
];

const premiumFeatures = [
  "Everything in Free",
  "10x more daily outreach",
  "Advanced investor filters",
  "Warm intro finder",
  "Priority deal alerts for investors",
  "AI-powered email personalization",
  "Pitch deck templates",
  "1-on-1 fundraising coaching",
];

const PricingSection = () => {
  return (
    <section id="pricing" className="gradient-surface py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-8 max-w-2xl text-center sm:mb-14"
        >
          <h2 className="mb-3 font-heading text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl">
            90% of features are <span className="text-gradient">free forever</span>
          </h2>
          <p className="text-sm text-muted-foreground sm:text-lg">
            Start raising today. Upgrade when you want to move even faster.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl gap-4 sm:gap-6 md:grid-cols-2">
          {/* Free */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl border border-border bg-card p-6 shadow-sm sm:rounded-2xl sm:p-8"
          >
            <h3 className="mb-1 font-heading text-lg font-bold text-foreground sm:text-xl">Free</h3>
            <p className="mb-4 text-xs text-muted-foreground sm:mb-6 sm:text-sm">Everything you need to start raising</p>
            <div className="mb-4 sm:mb-6">
              <span className="font-heading text-3xl font-bold text-foreground sm:text-4xl">$0</span>
              <span className="text-sm text-muted-foreground"> / forever</span>
            </div>
            <Button variant="hero-outline" className="mb-6 w-full text-sm sm:mb-8">Get started free</Button>
            <ul className="space-y-2 sm:space-y-3">
              {freeFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-foreground sm:text-sm">
                  <Check className="h-4 w-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Premium */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-xl border-2 border-primary bg-card p-6 shadow-lg shadow-glow sm:rounded-2xl sm:p-8"
          >
            <div className="absolute -top-3 right-4 flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold text-primary-foreground sm:right-6 sm:text-xs">
              <Sparkles className="h-3 w-3" /> Most popular
            </div>
            <h3 className="mb-1 font-heading text-lg font-bold text-foreground sm:text-xl">Premium</h3>
            <p className="mb-4 text-xs text-muted-foreground sm:mb-6 sm:text-sm">Raise 10× faster with advanced tools</p>
            <div className="mb-4 sm:mb-6">
              <span className="font-heading text-3xl font-bold text-foreground sm:text-4xl">$99</span>
              <span className="text-sm text-muted-foreground"> / month</span>
              <span className="ml-2 text-xs text-muted-foreground sm:text-sm">or $299/year</span>
            </div>
            <Button variant="hero" className="mb-6 w-full text-sm sm:mb-8">
              Upgrade now <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <ul className="space-y-2 sm:space-y-3">
              {premiumFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-foreground sm:text-sm">
                  <Check className="h-4 w-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
