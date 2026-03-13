import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowRight, Users, Target, Heart, Globe, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const team = [
  { name: "Sarah Chen", role: "CEO & Co-founder", bio: "Ex-Sequoia, Stanford MBA. Raised $50M+ across 3 startups. Passionate about democratizing access to capital." },
  { name: "Marcus Johnson", role: "CTO & Co-founder", bio: "Former Stripe engineer. Built systems processing $1B+ in payments. Full-stack builder at heart." },
  { name: "Priya Patel", role: "Head of Product", bio: "Previously at a16z. 8 years in product management building developer tools." },
  { name: "David Kim", role: "Head of Growth", bio: "Scaled two SaaS companies from $0 to $10M ARR. Growth marketing expert." },
];

const stats = [
  { value: "25,000+", label: "Startups have used FundBridge" },
  { value: "6,000+", label: "VC firms, angel networks & family offices" },
  { value: "500+", label: "Pitches sent through our platform weekly" },
  { value: "50+", label: "Countries represented" },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Story */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="mb-8 text-center font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
                It started like this…
              </h1>
              <div className="space-y-5 text-muted-foreground sm:text-lg leading-relaxed">
                <p>
                  In March 2021, we launched FundBridge as a humble product with an ambitious mission: creating an open gateway between founders and investors across the world.
                </p>
                <p>
                  Today, FundBridge drives deal flow for <strong className="text-foreground">6,000+ VC firms</strong>, angel networks, and family offices. Every week, over <strong className="text-foreground">500 pitches</strong> are sent through our platform.
                </p>
                <p>
                  Behind the scenes, we're just a small team of indie makers who have fun building stuff and working together.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center">
                <p className="font-heading text-3xl font-bold text-primary sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-5 text-muted-foreground sm:text-lg leading-relaxed">
            <p>
              90% of our features are <strong className="text-foreground">free</strong>. Founders will always be able to search for VCs for free. In return, VCs will always be able to receive pitch decks for free.
            </p>
            <p>
              We started to monetize FundBridge in March of 2023, our <Link to="/pricing" className="font-semibold text-primary hover:underline">Premium plan</Link> includes software discounts, advanced features, automatic follow-ups and much more.
            </p>
            <p>
              More than 25,000 startups have used FundBridge for their fundraising! Check out reviews from founders and investors on our <Link to="/wall-of-love" className="font-semibold text-primary hover:underline">Wall of love</Link>.
            </p>
          </div>

          {/* Product Hunt badges */}
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3">
              <Award className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-[10px] font-bold uppercase text-muted-foreground">Product Hunt</p>
                <p className="text-sm font-semibold text-foreground">#1 Product of the Month</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3">
              <Award className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-[10px] font-bold uppercase text-muted-foreground">Product Hunt</p>
                <p className="text-sm font-semibold text-foreground">#1 Product of the Day</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-border bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-2 text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">FundBridge Founding Team</h2>
          <p className="mb-10 text-center text-muted-foreground">Hey, that's us!</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-background p-6 text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary font-heading text-2xl font-bold">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="font-heading text-base font-semibold text-foreground">{member.name}</h3>
                <p className="mb-2 text-sm font-medium text-primary">{member.role}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">Ready to raise smarter?</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Join thousands of founders using FundBridge to find and close their next round.</p>
          <Button variant="hero" size="lg" className="mt-6 rounded-full px-8" asChild>
            <Link to="/signup">Get started for free <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
