import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { GraduationCap, Play, Clock, Star, CheckCircle, Lock, ArrowRight } from "lucide-react";

const modules = [
  { id: 1, title: "Fundraising Fundamentals", duration: "45 min", lessons: 6, free: true, description: "Understand the fundraising landscape, when to raise, and how much to target." },
  { id: 2, title: "Building Your Pitch Deck", duration: "1 hr", lessons: 8, free: true, description: "Craft a compelling narrative that makes investors lean forward." },
  { id: 3, title: "Finding the Right Investors", duration: "50 min", lessons: 7, free: false, description: "Target investors who match your stage, sector, and geography." },
  { id: 4, title: "Cold Outreach That Gets Replies", duration: "40 min", lessons: 5, free: false, description: "Write emails that cut through the noise and land meetings." },
  { id: 5, title: "Mastering the Pitch Meeting", duration: "55 min", lessons: 6, free: false, description: "Handle tough questions, build rapport, and create urgency." },
  { id: 6, title: "Term Sheets & Negotiation", duration: "1 hr 10 min", lessons: 9, free: false, description: "Understand valuations, dilution, liquidation preferences, and board seats." },
  { id: 7, title: "Due Diligence & Closing", duration: "45 min", lessons: 5, free: false, description: "Navigate due diligence smoothly and close your round on time." },
  { id: 8, title: "Post-Raise: What Comes Next", duration: "35 min", lessons: 4, free: false, description: "Investor updates, board management, and planning your next raise." },
];

const instructors = [
  { name: "Alex Rivera", role: "3x Founder, YC Alum", bio: "Raised $40M+ across 3 startups. Now teaches what he wished he knew on day one." },
  { name: "Sarah Kim", role: "Former VC at Sequoia", bio: "Reviewed 5,000+ pitch decks. Knows exactly what makes investors say yes." },
  { name: "Marcus Johnson", role: "Fundraising Advisor", bio: "Helped 200+ startups raise their first round. Specializes in pre-seed to Series A." },
];

const MasterclassPage = () => {
  const [expandedModule, setExpandedModule] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--accent)/0.3),transparent_60%)]" />
        <div className="container relative mx-auto px-4 text-center">
          <Badge className="mb-4 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground">
            <GraduationCap className="mr-1.5 h-3.5 w-3.5" /> Premium Masterclass
          </Badge>
          <h1 className="mx-auto max-w-3xl font-heading text-3xl font-extrabold text-primary-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            Learn to raise funding like a pro
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80 sm:text-lg">
            8 modules. 50+ lessons. Built by founders and VCs who've been on both sides of the table.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" className="rounded-full bg-primary-foreground px-8 text-primary hover:bg-primary-foreground/90 font-semibold">
              <Play className="mr-2 h-4 w-4" /> Start Learning
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8">
              Preview Free Modules
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border py-8 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
            {[
              { value: "8", label: "Modules" },
              { value: "50+", label: "Video Lessons" },
              { value: "7+ hrs", label: "Content" },
              { value: "4.9★", label: "Average Rating" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-heading text-2xl font-bold text-primary sm:text-3xl">{s.value}</p>
                <p className="text-xs text-muted-foreground sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              Full <span className="text-primary">Curriculum</span>
            </h2>
            <p className="mt-2 text-muted-foreground">From first-time founder to closing your round</p>
          </div>

          <div className="mx-auto max-w-3xl space-y-3">
            {modules.map((mod) => (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
              >
                <button
                  onClick={() => setExpandedModule(expandedModule === mod.id ? null : mod.id)}
                  className="flex w-full items-center gap-3 p-4 text-left sm:gap-4 sm:p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-heading text-sm font-bold text-primary">
                    {mod.id}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-sm font-semibold text-foreground sm:text-base">{mod.title}</h3>
                      {mod.free ? (
                        <Badge variant="secondary" className="text-[10px]">Free</Badge>
                      ) : (
                        <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                      )}
                    </div>
                    <p className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" /> {mod.duration} · {mod.lessons} lessons
                    </p>
                  </div>
                </button>
                {expandedModule === mod.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="border-t border-border px-4 py-3 sm:px-5 sm:py-4"
                  >
                    <p className="text-sm text-muted-foreground">{mod.description}</p>
                    <Button size="sm" variant={mod.free ? "default" : "outline"} className="mt-3 rounded-full text-xs">
                      {mod.free ? (
                        <><Play className="mr-1 h-3 w-3" /> Watch Now</>
                      ) : (
                        <><Lock className="mr-1 h-3 w-3" /> Unlock with Premium</>
                      )}
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="bg-secondary/30 py-12 sm:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Learn from the <span className="text-primary">best</span>
          </h2>
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
            {instructors.map((inst) => (
              <div key={inst.name} className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 font-heading text-xl font-bold text-primary">
                  {inst.name.split(" ").map((w) => w[0]).join("")}
                </div>
                <h3 className="font-heading text-base font-semibold text-foreground">{inst.name}</h3>
                <p className="text-xs text-primary">{inst.role}</p>
                <p className="mt-2 text-xs text-muted-foreground">{inst.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Ready to master fundraising?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            Get unlimited access to all modules with FundBridge Premium.
          </p>
          <Button variant="hero" size="lg" className="mt-6 rounded-full px-8" asChild>
            <a href="/pricing">Unlock Full Access <ArrowRight className="ml-1 h-4 w-4" /></a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MasterclassPage;
