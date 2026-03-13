import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, ArrowRight, Briefcase, Heart, Zap, Users } from "lucide-react";

const openings = [
  { title: "Senior Full-Stack Engineer", department: "Engineering", location: "Remote", type: "Full-time", description: "Build and scale our platform used by thousands of founders worldwide." },
  { title: "Product Designer", department: "Design", location: "Remote", type: "Full-time", description: "Design intuitive tools that simplify the fundraising process for founders." },
  { title: "Growth Marketing Manager", department: "Marketing", location: "Remote / SF", type: "Full-time", description: "Drive acquisition and retention strategies to grow our founder community." },
  { title: "Data Analyst", department: "Data", location: "Remote", type: "Full-time", description: "Analyze fundraising data to power our investor matching algorithms." },
  { title: "Customer Success Lead", department: "Support", location: "Remote", type: "Full-time", description: "Help founders get the most out of FundBridge and close their rounds." },
];

const perks = [
  { icon: MapPin, title: "Remote-First", desc: "Work from anywhere in the world. We're distributed across 12 countries." },
  { icon: Heart, title: "Health & Wellness", desc: "Comprehensive health insurance, mental health support, and wellness stipend." },
  { icon: Zap, title: "Equity & Growth", desc: "Meaningful equity, professional development budget, and conference stipends." },
  { icon: Users, title: "Team Culture", desc: "Quarterly offsites, async-first communication, and a no-meeting-Wednesday policy." },
];

const CareersPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="gradient-surface py-16 sm:py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="mb-4 font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
              Join <span className="text-gradient">FundBridge</span>
            </h1>
            <p className="mx-auto max-w-2xl text-muted-foreground sm:text-lg">
              Help us democratize access to capital for founders everywhere. We're hiring across engineering, design, and growth.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-border bg-card py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">Why FundBridge?</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((perk, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-background p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <perk.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-heading font-semibold text-foreground">{perk.title}</h3>
                <p className="text-sm text-muted-foreground">{perk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 font-heading text-2xl font-bold text-foreground sm:text-3xl">Open Positions</h2>
          <div className="space-y-4">
            {openings.map((job, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:shadow-primary/5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h3 className="font-heading text-base font-semibold text-foreground group-hover:text-primary transition-colors">{job.title}</h3>
                    <Badge variant="secondary" className="text-xs">{job.department}</Badge>
                  </div>
                  <p className="mb-2 text-sm text-muted-foreground">{job.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {job.type}</span>
                  </div>
                </div>
                <Button variant="outline" className="shrink-0 self-start sm:self-center">
                  Apply <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Briefcase className="mx-auto mb-4 h-10 w-10 text-primary-foreground/80" />
            <h2 className="mb-4 font-heading text-2xl font-bold text-primary-foreground sm:text-3xl">Don't see your role?</h2>
            <p className="mx-auto mb-8 max-w-xl text-primary-foreground/80 sm:text-lg">We're always looking for exceptional people. Send us your resume and tell us how you'd contribute.</p>
            <Button size="lg" className="rounded-full bg-primary-foreground px-8 font-semibold text-primary hover:bg-primary-foreground/90">
              Send open application <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CareersPage;
