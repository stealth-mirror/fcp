import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Video, Calendar, Clock, Users, CheckCircle, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const upcomingWebinars = [
  { title: "How to Close Your First VC Round", date: "Mar 15, 2026", time: "11:00 AM PST", speaker: "Sarah Chen, CEO @ FundBridge", spots: 120 },
  { title: "Cap Tables Demystified: Live Workshop", date: "Mar 22, 2026", time: "10:00 AM PST", speaker: "Priya Patel, Head of Product @ FundBridge", spots: 85 },
  { title: "Pitch Deck Teardown: Live Reviews", date: "Mar 29, 2026", time: "12:00 PM PST", speaker: "Marcus Johnson, CTO @ FundBridge", spots: 95 },
];

const pastWebinars = [
  { title: "Navigating Down Rounds in 2026", date: "Feb 28, 2026", attendees: 342 },
  { title: "Building Investor Relationships Before You Fundraise", date: "Feb 21, 2026", attendees: 289 },
  { title: "From SAFE to Series A: What Changes", date: "Feb 14, 2026", attendees: 415 },
  { title: "How to Value Your Pre-Revenue Startup", date: "Feb 7, 2026", attendees: 378 },
];

const WebinarPage = () => {
  const { toast } = useToast();
  const [registering, setRegistering] = useState(false);

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRegistering(true);
    setTimeout(() => {
      setRegistering(false);
      toast({ title: "You're registered! 🎉", description: "Check your email for the webinar link and calendar invite." });
      (e.target as HTMLFormElement).reset();
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="gradient-hero py-16 sm:py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Video className="mx-auto mb-4 h-12 w-12 text-primary-foreground/80" />
            <h1 className="mb-4 font-heading text-3xl font-bold text-primary-foreground sm:text-4xl md:text-5xl">
              Free Weekly Fundraising Webinars
            </h1>
            <p className="mx-auto max-w-2xl text-primary-foreground/80 sm:text-lg">
              Join live sessions with founders who raised millions and VCs who deployed billions. Ask anything, learn everything.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">Upcoming Sessions</h2>
              <div className="space-y-4">
                {upcomingWebinars.map((w, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="rounded-2xl border border-border bg-card p-5">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Live</Badge>
                      <span className="text-xs text-muted-foreground">{w.spots} spots left</span>
                    </div>
                    <h3 className="mb-2 font-heading text-base font-semibold text-foreground">{w.title}</h3>
                    <div className="mb-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {w.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {w.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{w.speaker}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">Register Now</h2>
              <form onSubmit={handleRegister} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="w-name">Full Name</Label>
                    <Input id="w-name" required placeholder="Your full name" className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="w-email">Email Address</Label>
                    <Input id="w-email" type="email" required placeholder="you@startup.com" className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="w-company">Company Name</Label>
                    <Input id="w-company" placeholder="Your startup name" className="mt-1.5" />
                  </div>
                  <Button type="submit" variant="hero" size="lg" disabled={registering} className="w-full">
                    {registering ? "Registering..." : "Register for Free"} <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                  <div className="space-y-2 pt-2">
                    {["Calendar invite sent instantly", "Recording shared after session", "Live Q&A with speakers"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle className="h-3.5 w-3.5 text-green-500" /> {item}
                      </div>
                    ))}
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 font-heading text-2xl font-bold text-foreground">Past Webinars</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {pastWebinars.map((w, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group cursor-pointer rounded-xl border border-border bg-background p-5 transition-all hover:shadow-md">
                <h3 className="mb-2 font-heading text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{w.title}</h3>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {w.date}</span>
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {w.attendees} attended</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WebinarPage;
