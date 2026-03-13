import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  Users, Rocket, Award, Globe, CheckCircle, ArrowRight,
  Star, Zap, Crown, BookOpen, Mic, Handshake, Calendar,
  ChevronDown, Sparkles, TrendingUp, Shield, MessageCircle,
  ArrowDown, Play, Target, BarChart3,
} from "lucide-react";

/* ═══════════════════════════════════════════════
   ANIMATED COUNTER HOOK
   ═══════════════════════════════════════════════ */
const useCounter = (end: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, end, duration]);

  return { count, ref };
};

/* ═══════════════════════════════════════════════
   TEXT SPLIT REVEAL
   ═══════════════════════════════════════════════ */
const SplitText = ({ children, className = "", delay = 0 }: { children: string; className?: string; delay?: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const words = children.split(" ");

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40, rotateX: 45 }}
          animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ duration: 0.6, delay: delay + i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="inline-block mr-[0.25em]"
          style={{ perspective: 600 }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

/* ═══════════════════════════════════════════════
   SCROLL REVEAL
   ═══════════════════════════════════════════════ */
const ScrollReveal = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale" | "rotate";
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const variants = {
    up: { hidden: { opacity: 0, y: 80 }, visible: { opacity: 1, y: 0 } },
    left: { hidden: { opacity: 0, x: -80 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 80 }, visible: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } },
    rotate: { hidden: { opacity: 0, rotate: -5, y: 40 }, visible: { opacity: 1, rotate: 0, y: 0 } },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants[direction]}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ═══════════════════════════════════════════════
   STAGGERED CHILDREN
   ═══════════════════════════════════════════════ */
const StaggerContainer = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const StaggerItem = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 40, scale: 0.95 },
      visible: { opacity: 1, y: 0, scale: 1 },
    }}
    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ═══════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════ */
const stats = [
  { value: 5000, suffix: "+", label: "Active Members", icon: Users },
  { value: 1200, suffix: "+", label: "Funded Startups", icon: Rocket },
  { value: 2500, suffix: "M+", prefix: "$", label: "Capital Raised", icon: TrendingUp },
  { value: 100, suffix: "+", label: "Events Hosted", icon: Calendar },
];

const offerings = [
  { icon: Handshake, title: "Investor Networking", desc: "Direct access to 500+ VCs, angels, and family offices actively deploying capital.", color: "from-blue-500 to-blue-600" },
  { icon: BookOpen, title: "Masterclasses", desc: "Weekly sessions from YC partners, Series C founders, and domain experts.", color: "from-violet-500 to-purple-600" },
  { icon: Mic, title: "Founder Fireside Chats", desc: "Intimate AMA sessions with breakout founders sharing their real journey.", color: "from-orange-500 to-red-500" },
  { icon: Zap, title: "Startup Validator", desc: "Get your idea stress-tested by experienced founders and investors.", color: "from-green-500 to-emerald-600" },
  { icon: Crown, title: "Demo Day Access", desc: "Pitch to 50+ VCs and 100+ angels during quarterly demo days.", color: "from-amber-500 to-yellow-600" },
  { icon: Globe, title: "Global Meetups", desc: "Flagship events in SF, NYC, London, Singapore, and Bangalore.", color: "from-primary to-accent" },
];

const events = [
  { title: "Growth Hacking for B2B SaaS", date: "Mar 18, 2026", type: "Virtual", attendees: 320 },
  { title: "Pitch Perfect: Nail Your Next Demo", date: "Mar 25, 2026", type: "In-person", attendees: 180 },
  { title: "Product-Market Fit Workshop", date: "Apr 2, 2026", type: "Virtual", attendees: 410 },
  { title: "VC Office Hours — Q2 Edition", date: "Apr 10, 2026", type: "Hybrid", attendees: 550 },
  { title: "Building Remote Engineering Teams", date: "Apr 22, 2026", type: "Virtual", attendees: 290 },
  { title: "Founder Retreat — Austin 2026", date: "May 8, 2026", type: "In-person", attendees: 150 },
  { title: "AI & Automation for Startups", date: "May 15, 2026", type: "Virtual", attendees: 470 },
  { title: "Cap Table Masterclass", date: "May 28, 2026", type: "Virtual", attendees: 360 },
];

const testimonials = [
  { quote: "FundBridge connected me with the exact investors I needed. Within 3 months of joining, I closed my seed round at $2.4M.", name: "Sarah Chen", role: "Founder & CEO, DataFlow" },
  { quote: "The masterclasses alone are worth 100x the membership. I rebuilt my entire go-to-market strategy after one session.", name: "Marcus Johnson", role: "Co-founder, BuildStack" },
  { quote: "I found my co-founder, my first 3 angel investors, and my head of engineering through this community.", name: "Priya Sharma", role: "CEO, CleanGrid Technologies" },
  { quote: "As an African founder, FundBridge leveled the playing field. Access to global VCs that would have taken years to build.", name: "Adebayo Okun", role: "Founder, FarmLink" },
  { quote: "The deal room feature helped me understand real-time market dynamics. Closed my round 40% faster than expected.", name: "Wei Lin", role: "CEO, ShopMate" },
  { quote: "From Bangalore to Sand Hill Road. FundBridge gave us visibility with US investors we never could have reached.", name: "Priya Sharma", role: "CEO, HealthStack" },
];

const faqs = [
  { q: "What if I want to cancel my membership?", a: "You can cancel anytime from your dashboard. No lock-ins, no questions asked." },
  { q: "Is my membership transferable?", a: "No, memberships are individual-use only." },
  { q: "How long is the membership valid?", a: "Annual memberships are valid for 12 months. Monthly plans auto-renew." },
  { q: "Are there student discounts?", a: "Yes! Students get 50% off with a valid .edu email." },
  { q: "Can I upgrade from Starter to Growth mid-term?", a: "Absolutely. You'll only pay the prorated difference." },
  { q: "What's included in Demo Day access?", a: "Growth members get guaranteed pitch slots at quarterly demo days with 50+ VCs." },
];

const marqueeItems = [
  "5,000+ Active Members",
  "1,200+ Funded Startups",
  "$2.5B+ Capital Raised",
  "100+ Events Hosted",
  "50+ Countries Represented",
  "500+ Investor Partners",
];

const networkLogos = ["Y Combinator", "Accel", "Sequoia", "a16z", "Lightspeed", "Tiger Global", "Blume Ventures", "Google", "Microsoft", "AWS", "Stripe", "Notion", "Freshworks", "Zoho", "Benchmark", "Greylock"];

/* ═══════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════ */
const MembershipPage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef(null);
  const { scrollYProgress: globalProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });

  const heroOpacity = useTransform(heroProgress, [0, 0.6], [1, 0]);
  const heroScale = useTransform(heroProgress, [0, 0.6], [1, 0.88]);
  const heroY = useTransform(heroProgress, [0, 0.6], [0, 120]);
  const heroBlur = useTransform(heroProgress, [0.3, 0.6], [0, 10]);

  // Scroll progress bar width
  const progressWidth = useSpring(useTransform(globalProgress, [0, 1], [0, 100]), { stiffness: 100, damping: 30 });

  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <div ref={containerRef} className="min-h-screen bg-background overflow-x-hidden">
      {/* ── Scroll progress bar ── */}
      <motion.div
        className="fixed top-0 left-0 z-[100] h-1 bg-gradient-to-r from-primary to-accent"
        style={{ width: progressWidth.get() !== undefined ? `${progressWidth.get()}%` : "0%" }}
      />
      <motion.div
        className="fixed top-0 left-0 z-[100] h-1 bg-gradient-to-r from-primary to-accent"
        style={{ scaleX: globalProgress, transformOrigin: "left" }}
      />

      <Navbar />

      {/* ═══════════════════════════════════════════════
          HERO — CINEMATIC FULL-SCREEN
         ═══════════════════════════════════════════════ */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        className="relative flex min-h-[100vh] items-center justify-center overflow-hidden bg-foreground"
      >
        {/* Dark mesh gradient background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.35),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_80%,hsl(var(--accent)/0.2),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_10%_60%,hsl(var(--primary)/0.15),transparent)]" />

        {/* Animated grain texture */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Animated floating rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute right-[5%] top-[10%] h-64 w-64 rounded-full border border-primary/10 sm:h-[500px] sm:w-[500px]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute left-[10%] bottom-[10%] h-48 w-48 rounded-full border border-accent/10 sm:h-[400px] sm:w-[400px]"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-primary/10 blur-[100px] sm:h-[600px] sm:w-[600px]"
        />

        {/* Floating glow dots */}
        {[
          { x: "20%", y: "25%", size: 6, delay: 0 },
          { x: "75%", y: "20%", size: 4, delay: 1 },
          { x: "85%", y: "65%", size: 5, delay: 2 },
          { x: "10%", y: "70%", size: 4, delay: 0.5 },
          { x: "50%", y: "85%", size: 3, delay: 1.5 },
          { x: "60%", y: "15%", size: 5, delay: 0.8 },
        ].map((dot, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: dot.delay }}
            className="absolute rounded-full bg-primary"
            style={{ left: dot.x, top: dot.y, width: dot.size, height: dot.size, filter: "blur(1px)" }}
          />
        ))}

        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-5 py-2 backdrop-blur-md"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-accent"
              />
              <span className="text-xs font-medium text-background/80 sm:text-sm">
                Join <strong className="text-background">5,000+</strong> founders building the future
              </span>
            </motion.div>

            {/* Main headline with staggered word reveal */}
            <div className="mx-auto max-w-5xl">
              <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                <motion.span
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="block text-background"
                >
                  Where founders
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="block"
                >
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    become unstoppable
                  </span>
                </motion.span>
              </h1>
            </div>

            {/* Subline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="mx-auto mt-8 max-w-2xl text-base text-background/55 sm:text-lg md:text-xl leading-relaxed"
            >
              Learn, build, scale & network with the right people.
              <br className="hidden sm:block" />
              <strong className="text-background/80">FundBridge Community</strong> — the largest startup network for ambitious founders.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.3 }}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            >
              <Button size="lg" className="group rounded-full bg-primary px-10 py-6 text-base font-bold text-primary-foreground shadow-2xl shadow-primary/30 hover:bg-primary/90 hover:shadow-primary/50 hover:scale-105 transition-all duration-300" asChild>
                <a href="#plans">
                  Explore Plans
                  <motion.span
                    className="ml-2 inline-block"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="h-5 w-5" />
                  </motion.span>
                </a>
              </Button>
              <Button size="lg" className="rounded-full border-2 border-background/20 bg-background/5 px-10 py-6 text-base font-semibold text-background backdrop-blur-sm hover:bg-background/15 hover:border-background/40 hover:text-background transition-all duration-300" asChild>
                <a href="#faq">
                  <Play className="mr-2 h-4 w-4" /> Watch Community Story
                </a>
              </Button>
            </motion.div>

            {/* Floating trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8 }}
              className="mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
            >
              {[
                { value: "$2.5B+", label: "Capital Raised" },
                { value: "1,200+", label: "Funded Startups" },
                { value: "50+", label: "Countries" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2 + i * 0.15 }}
                  className="text-center"
                >
                  <p className="font-heading text-2xl font-extrabold text-background sm:text-3xl">{item.value}</p>
                  <p className="text-[10px] font-medium uppercase tracking-widest text-background/40 sm:text-xs">{item.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-background/20 p-1"
            >
              <motion.div
                animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="h-2 w-1.5 rounded-full bg-background/50"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════════
          SCROLLING MARQUEE BANNER
         ═══════════════════════════════════════════════ */}
      <div className="overflow-hidden bg-foreground py-4">
        <motion.div
          animate={{ x: [0, -1500] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 whitespace-nowrap"
        >
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-8">
              {marqueeItems.map((text) => (
                <span key={`${i}-${text}`} className="text-base font-bold text-background/80 sm:text-lg">
                  {text} <span className="mx-3 text-primary">✦</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════════════
          ANIMATED STATS — WITH COUNTERS
         ═══════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4">
          <StaggerContainer className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
            {stats.map((stat) => {
              const { count, ref } = useCounter(stat.value, 2500);
              return (
                <StaggerItem key={stat.label}>
                  <motion.div
                    ref={ref}
                    whileHover={{ y: -8, boxShadow: "0 25px 50px hsl(var(--primary) / 0.2)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="rounded-3xl border border-border bg-card p-5 text-center shadow-lg sm:p-8"
                  >
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.4 }}
                    >
                      <stat.icon className="mx-auto mb-3 h-8 w-8 text-primary sm:h-10 sm:w-10" />
                    </motion.div>
                    <p className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl md:text-4xl">
                      {stat.prefix || ""}{count.toLocaleString()}{stat.suffix}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          WHAT WE OFFER — WITH STAGGERED CARDS
         ═══════════════════════════════════════════════ */}
      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="mb-16 text-center">
              <Badge variant="secondary" className="mb-5 px-4 py-1.5">What We Offer</Badge>
              <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
                <SplitText>Everything you need to</SplitText>
                <br />
                <span className="text-primary">
                  <SplitText delay={0.4}>build & scale</SplitText>
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-muted-foreground sm:text-lg">
                From idea validation to Series A — we've got the resources, connections, and community.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((item) => (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:shadow-2xl hover:shadow-primary/15 sm:p-9"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br opacity-[0.06] group-hover:opacity-[0.12] transition-opacity" style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }} />

                  <div className="relative">
                    <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-primary-foreground shadow-lg transition-transform group-hover:scale-110`}>
                      <item.icon className="h-7 w-7" />
                    </div>
                    <h3 className="mb-2 font-heading text-xl font-bold text-foreground">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{item.desc}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          HORIZONTAL SCROLL EVENTS
         ═══════════════════════════════════════════════ */}
      <section className="bg-foreground py-20 sm:py-28">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="mb-12 text-center">
              <Badge className="mb-4 bg-primary/20 text-primary border-primary/30 px-4 py-1.5">Events</Badge>
              <h2 className="font-heading text-3xl font-bold text-background sm:text-4xl md:text-5xl">
                <SplitText>Upcoming events</SplitText>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-background/60 sm:text-lg">
                Learn, connect, and grow with the community.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {events.map((event, i) => (
              <StaggerItem key={event.title}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="rounded-2xl border border-border/10 bg-card/5 p-5 backdrop-blur-sm sm:rounded-3xl sm:p-6"
                >
                  <Badge variant="outline" className="mb-3 border-primary/30 text-primary text-[10px]">
                    {event.type}
                  </Badge>
                  <h3 className="mb-2 font-heading text-base font-bold text-background sm:text-lg">{event.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-background/50 sm:text-sm">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {event.date}</span>
                    <span>{event.attendees} attendees</span>
                  </div>
                  <Button size="sm" variant="outline" className="mt-4 w-full rounded-full border-background/30 text-background hover:bg-background hover:text-foreground text-xs transition-colors">
                    Register <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TESTIMONIALS — 3×2 GRID
         ═══════════════════════════════════════════════ */}
      <section className="py-20 sm:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="mb-16 text-center">
              <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
                <SplitText>Hear from our community</SplitText>
              </h2>
            </div>
          </ScrollReveal>

          <StaggerContainer className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <StaggerItem key={`${t.name}-${i}`}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
                >

                  {/* Quote */}
                  <p className="mb-6 flex-1 text-sm italic leading-relaxed text-muted-foreground sm:text-base">
                    "{t.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-primary-foreground">
                      {t.name.split(" ").map(w => w[0]).join("")}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="mt-4 flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          PRICING — STICKY SCROLL EFFECT
         ═══════════════════════════════════════════════ */}
      <section id="plans" className="py-20 sm:py-32">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="mb-16 text-center">
              <Badge variant="secondary" className="mb-4 px-4 py-1.5">Membership Plans</Badge>
              <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
                <SplitText>Choose your growth path</SplitText>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground sm:text-lg">
                Join thousands of founders building the future together.
              </p>
            </div>
          </ScrollReveal>

          <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:gap-8">
            <ScrollReveal delay={0} direction="left">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-lg sm:p-9"
              >
                <div className="mb-6">
                  <h3 className="font-heading text-2xl font-bold text-foreground">Starter</h3>
                  <p className="mt-1 text-sm text-muted-foreground">For Early-Stage Entrepreneurs</p>
                </div>
                <div className="mb-6">
                  <span className="text-sm text-muted-foreground line-through">$199/yr</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading text-5xl font-extrabold text-foreground sm:text-6xl">$49</span>
                    <span className="text-sm text-muted-foreground">/year</span>
                  </div>
                </div>
                <ul className="mb-8 space-y-3">
                  {["Access member-only community", "Network with 5,000+ entrepreneurs", "Meet co-founders & collaborators", "Startup Masterclass library", "50+ recorded sessions", "50% off all events", "Community feedback", "Event updates & alerts"].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="lg" className="w-full rounded-full text-sm font-semibold" asChild>
                  <Link to="/signup">Join Starter <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal delay={0.15} direction="right">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative overflow-hidden rounded-3xl border-2 border-primary bg-card p-7 shadow-2xl shadow-primary/15 sm:p-9"
              >
                <div className="absolute -right-8 top-7 rotate-45 bg-primary px-10 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-lg">
                  Popular
                </div>
                <div className="mb-6">
                  <h3 className="font-heading text-2xl font-bold text-foreground">Growth</h3>
                  <p className="mt-1 text-sm text-muted-foreground">For Growth-Stage Entrepreneurs</p>
                </div>
                <div className="mb-6">
                  <span className="text-sm text-muted-foreground line-through">$599/yr</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading text-5xl font-extrabold text-foreground sm:text-6xl">$199</span>
                    <span className="text-sm text-muted-foreground">/year</span>
                  </div>
                </div>
                <ul className="mb-8 space-y-3">
                  {["All Starter benefits", "High-power founder network", "Founders-only private group", "AWS credits worth $10,000", "Google Cloud up to $100,000", "Verified service partners", "Priority response < 5 min", "Demo Day pitch slot", "1-on-1 mentorship"].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}
                    </li>
                  ))}
                </ul>
                <Button variant="hero" size="lg" className="w-full rounded-full text-sm font-semibold" asChild>
                  <Link to="/signup">Join Growth <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          NETWORK LOGOS MARQUEE
         ═══════════════════════════════════════════════ */}
      <section className="overflow-hidden border-y border-border bg-secondary/20 py-14 sm:py-18">
        <ScrollReveal>
          <div className="mb-8 text-center">
            <h3 className="font-heading text-xl font-bold text-foreground sm:text-2xl">Our Members Are From</h3>
          </div>
        </ScrollReveal>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-secondary/20 to-transparent sm:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-secondary/20 to-transparent sm:w-32" />
          <motion.div
            animate={{ x: [0, -1600] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-5 whitespace-nowrap sm:gap-8"
          >
            {[...Array(3)].map((_, setIdx) => (
              <div key={setIdx} className="flex gap-5 sm:gap-8">
                {networkLogos.map((name) => (
                  <motion.div
                    key={`${setIdx}-${name}`}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="flex h-12 items-center rounded-xl border border-border bg-card px-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <span className="text-sm font-semibold text-foreground">{name}</span>
                  </motion.div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FAQ — ACCORDION
         ═══════════════════════════════════════════════ */}
      <section id="faq" className="py-20 sm:py-32">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="mb-16 text-center">
              <Badge variant="secondary" className="mb-4 px-4 py-1.5">FAQ</Badge>
              <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
                <SplitText>Frequently Asked Questions</SplitText>
              </h2>
            </div>
          </ScrollReveal>

          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={faq.q} delay={i * 0.06}>
                <motion.div
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
                  whileHover={{ scale: 1.01 }}
                >
                  <button
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                    className="flex w-full items-center justify-between px-6 py-5"
                  >
                    <span className="pr-4 text-left text-sm font-semibold text-foreground sm:text-base">{faq.q}</span>
                    <motion.div animate={{ rotate: faqOpen === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {faqOpen === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FINAL CTA
         ═══════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.25),transparent_60%)]" />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute left-[10%] top-[20%] h-32 w-32 rounded-full bg-primary-foreground/10 blur-3xl sm:h-48 sm:w-48"
        />
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute right-[15%] bottom-[20%] h-40 w-40 rounded-full bg-accent/20 blur-3xl sm:h-56 sm:w-56"
        />

        <div className="container relative mx-auto px-4 text-center">
          <ScrollReveal direction="scale">
            <h2 className="mx-auto max-w-3xl font-heading text-3xl font-extrabold text-primary-foreground sm:text-4xl md:text-5xl lg:text-6xl">
              <SplitText>Join the FundBridge revolution today</SplitText>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-primary-foreground/80 sm:text-lg">
              Stop building alone. Join 5,000+ founders who are scaling faster together.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="rounded-full bg-primary-foreground px-10 py-6 text-base font-bold text-foreground shadow-2xl hover:bg-primary-foreground/90 hover:scale-105 transition-all" asChild>
                <Link to="/signup">Join Starter — $49/yr <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" className="rounded-full border-2 border-primary-foreground/40 bg-primary-foreground/15 px-10 py-6 text-base font-semibold text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground hover:text-foreground transition-all" asChild>
                <Link to="/signup">Join Growth — $199/yr</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SCROLLING TEXT BANNER
         ═══════════════════════════════════════════════ */}
      <div className="overflow-hidden bg-foreground py-4">
        <motion.div
          animate={{ x: [0, -1200] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 whitespace-nowrap"
        >
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-8">
              {["Learn Ideation", "Build Your MVP", "Master Fundraising", "Scale Your Startup", "Find Co-founders", "Network with VCs"].map((text) => (
                <span key={`${i}-${text}`} className="text-lg font-bold text-background/80 sm:text-xl">
                  {text} <span className="mx-2 text-primary">•</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default MembershipPage;
