import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Radio, Play, Pause, Clock, Headphones, ExternalLink } from "lucide-react";

type Episode = {
  id: number;
  title: string;
  guest: string;
  guestRole: string;
  duration: string;
  date: string;
  description: string;
  listens: string;
};

const episodes: Episode[] = [
  { id: 1, title: "How I Raised $50M in 6 Weeks", guest: "David Park", guestRole: "CEO, CloudScale", duration: "42 min", date: "Mar 1, 2026", description: "David shares his unconventional approach to fundraising that landed him a $50M Series B in record time.", listens: "12.4K" },
  { id: 2, title: "The VC's Perspective: What We Actually Look For", guest: "Emily Zhang", guestRole: "Partner, Accel", duration: "38 min", date: "Feb 22, 2026", description: "Emily pulls back the curtain on how VCs evaluate startups and what really moves the needle.", listens: "15.8K" },
  { id: 3, title: "From Rejection to $10M ARR", guest: "Carlos Rivera", guestRole: "Founder, FinaLink", duration: "51 min", date: "Feb 15, 2026", description: "After 87 investor rejections, Carlos bootstrapped to $10M ARR. Here's his story.", listens: "9.2K" },
  { id: 4, title: "Building in Public: The Fundraising Advantage", guest: "Maya Patel", guestRole: "Co-founder, DevTools.io", duration: "35 min", date: "Feb 8, 2026", description: "How building in public led to inbound investor interest and a $5M seed round.", listens: "8.1K" },
  { id: 5, title: "Term Sheet Red Flags Every Founder Should Know", guest: "James O'Brien", guestRole: "Startup Lawyer", duration: "45 min", date: "Feb 1, 2026", description: "A veteran startup attorney breaks down the clauses that can make or break your deal.", listens: "18.3K" },
  { id: 6, title: "Africa's Startup Boom: Raising from Global Investors", guest: "Amara Osei", guestRole: "CEO, PayEasy Africa", duration: "39 min", date: "Jan 25, 2026", description: "Navigating cross-border fundraising as an African founder targeting global capital.", listens: "7.6K" },
  { id: 7, title: "The Solo Founder's Guide to Raising Capital", guest: "Yuki Tanaka", guestRole: "Founder, RoboServe", duration: "44 min", date: "Jan 18, 2026", description: "Yuki raised $6M as a solo founder. She shares how she overcame the 'team risk' objection.", listens: "11.2K" },
  { id: 8, title: "Pivot, Raise, Scale: A Non-Linear Journey", guest: "Lena Müller", guestRole: "CEO, GreenStack", duration: "48 min", date: "Jan 11, 2026", description: "How a major pivot mid-raise actually helped Lena close her seed round faster.", listens: "6.9K" },
];

const PodcastPage = () => {
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="gradient-surface py-12 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">
            <Radio className="mr-1.5 h-3.5 w-3.5" /> FundBridge Podcast
          </Badge>
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            The <span className="text-gradient">Fundraising Playbook</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground sm:text-lg">
            Weekly conversations with founders, VCs, and experts who've mastered the art of fundraising.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button variant="hero" size="lg" className="rounded-full px-6">
              <Headphones className="mr-2 h-4 w-4" /> Listen on Spotify
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-6">
              Apple Podcasts
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-6">
              YouTube
            </Button>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-4">
            {episodes.map((ep, i) => (
              <motion.div
                key={ep.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md sm:p-5"
              >
                <div className="flex gap-3 sm:gap-4">
                  <button
                    onClick={() => setPlaying(playing === ep.id ? null : ep.id)}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:h-14 sm:w-14"
                  >
                    {playing === ep.id ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-foreground sm:text-base">{ep.title}</h3>
                        <p className="text-xs text-primary">{ep.guest} — {ep.guestRole}</p>
                      </div>
                      <Badge variant="secondary" className="shrink-0 text-[10px]">Ep {ep.id}</Badge>
                    </div>
                    <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed line-clamp-2">{ep.description}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-muted-foreground sm:text-xs">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {ep.duration}</span>
                      <span>{ep.date}</span>
                      <span className="flex items-center gap-1"><Headphones className="h-3 w-3" /> {ep.listens}</span>
                    </div>
                  </div>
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

export default PodcastPage;
