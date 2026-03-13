import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, ArrowRight, Users } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden gradient-surface pb-6 pt-10 sm:pb-8 sm:pt-16 md:pt-24">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/5" />
      <div className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 rounded-full bg-accent/5" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 shadow-sm sm:mb-6 sm:px-4 sm:py-2"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-5 w-5 rounded-full border-2 border-card sm:h-7 sm:w-7"
                  style={{ background: `hsl(${200 + i * 15}, 70%, ${65 + i * 5}%)` }}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-muted-foreground sm:text-sm">
              <strong className="text-foreground">12,000+</strong> founders raising with FundBridge
            </span>
          </motion.div>

          <h1 className="mb-4 font-heading text-3xl font-bold leading-tight tracking-tight text-foreground sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
            Find your perfect investor{" "}
            <span className="text-gradient">before they're gone</span>
          </h1>

          <p className="mx-auto mb-6 max-w-2xl text-sm text-muted-foreground sm:mb-8 sm:text-base md:text-lg lg:text-xl">
            Connect founders with 15,000+ active investors. Search, reach out, and close deals — while investors discover hot startups before competitors do.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Button variant="hero" size="lg" className="w-full px-6 text-sm sm:w-auto sm:px-8 sm:text-base" asChild>
              <Link to="/signup">Join for free <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button variant="hero-outline" size="lg" className="w-full px-6 text-sm sm:w-auto sm:px-8 sm:text-base" asChild>
              <Link to="/for-investors"><Users className="mr-1 h-4 w-4" /> I'm an investor</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mx-auto mt-8 max-w-4xl sm:mt-12"
        >
          <div className="rounded-xl border border-border bg-card p-2 shadow-lg sm:rounded-2xl">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex flex-1 items-center gap-2 rounded-lg bg-secondary px-3 py-2.5 sm:rounded-xl sm:px-4 sm:py-3">
                <Search className="h-4 w-4 shrink-0 text-muted-foreground sm:h-5 sm:w-5" />
                <span className="truncate text-xs text-muted-foreground sm:text-sm">Search by industry, stage, geography...</span>
              </div>
              <div className="hidden items-center gap-2 md:flex">
                <span className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">Stage</span>
                <span className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">Geography</span>
                <span className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">Check size</span>
              </div>
              <Button variant="default" className="rounded-lg text-xs sm:rounded-xl sm:text-sm">Search</Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
