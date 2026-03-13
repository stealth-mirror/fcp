import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const steps = [
  { num: "01", title: "Understand the VC Game", desc: "Decode how VCs think, how funds work, and what they actually look for." },
  { num: "02", title: "Make Legal Easy", desc: "Become fluent in SAFE, term sheets, and corporate structures." },
  { num: "03", title: "Target Investors", desc: "Build a qualified list of investors who actually invest in your sector." },
  { num: "04", title: "Prep Materials", desc: "Build a pitch deck, data room, and financials at VC standards." },
  { num: "05", title: "Assess Valuation", desc: "The One rule + four checkpoints to nail your valuation." },
  { num: "06", title: "Plan your raise strategically", desc: "Time your raise and create FOMO like a pro." },
  { num: "07", title: "Access investors and raise", desc: "Tutorials for warm intros, cold emails, and inbound fundraising." },
];

const EbookPage = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    toast({ title: "👍 The playbook has been sent to your email.", description: "Check your inbox!" });
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 lg:items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl leading-tight">
                Fundraising shouldn't be a{" "}
                <span className="text-gradient">black box</span>.
              </h1>
              <p className="mt-4 text-muted-foreground sm:text-lg leading-relaxed">
                Navigate the complex world of startup fundraising with a purely visual guide. Stop guessing and start closing.
              </p>
              <form onSubmit={handleDownload} className="mt-8 flex flex-col gap-2 sm:flex-row">
                <Input
                  placeholder="Your email address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                  required
                />
                <Button variant="hero" type="submit" className="rounded-full px-6 shrink-0">
                  <Download className="mr-2 h-4 w-4" /> Download Playbook
                </Button>
              </form>
              {submitted && (
                <p className="mt-3 text-sm text-green-600 font-medium">👍 The playbook has been sent to your email.</p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30, rotateY: -10 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative w-64 sm:w-72">
                <div className="rounded-lg bg-gradient-to-br from-primary to-primary/80 p-8 shadow-2xl transform perspective-800 rotate-y-3">
                  <p className="font-heading text-2xl font-bold text-primary-foreground leading-tight">
                    The 2026<br />Startup<br />Fundraising<br />Playbook
                  </p>
                  <div className="mt-4 rounded bg-primary-foreground/20 px-3 py-2">
                    <p className="text-xs font-bold text-primary-foreground">How to plan, run, & close a successful raise</p>
                  </div>
                  <p className="mt-6 font-heading text-sm font-bold text-primary-foreground/80">FundBridge</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Concept */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">The Concept</p>
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
            Complexity, simplified.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground sm:text-lg leading-relaxed">
            Legal jargon, valuation math, and investor psychology are overwhelming. We turned the mechanics of Venture Capital into{" "}
            <span className="font-semibold text-primary">intuitive visuals</span> and{" "}
            <span className="font-semibold text-primary">actionable frameworks</span>.
          </p>
        </div>
      </section>

      {/* The Roadmap */}
      <section className="border-t border-border bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">The Roadmap</p>
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              What's inside the playbook?
            </h2>
            <p className="mt-2 text-muted-foreground">7 Steps to the Term Sheet</p>
          </div>

          <div className="mx-auto mt-12 max-w-2xl space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-lg font-bold text-primary">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-heading text-base font-semibold text-foreground sm:text-lg">{step.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{step.desc}</p>
                </div>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/20 font-heading text-lg font-bold text-accent-foreground">
                ★
              </div>
              <div>
                <h3 className="font-heading text-base font-semibold text-foreground sm:text-lg">Bonus: Toolkit</h3>
                <p className="mt-1 text-sm text-muted-foreground">Includes <strong>Templates & Tools</strong> to jumpstart your fundraising operations.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Ready to close your round?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Get the visual guide, the templates, and the confidence to raise capital effectively.
          </p>
          <form onSubmit={handleDownload} className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row">
            <Input placeholder="Your email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1" required />
            <Button variant="hero" type="submit" className="rounded-full px-6 shrink-0">
              <Download className="mr-2 h-4 w-4" /> Download Playbook
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EbookPage;
