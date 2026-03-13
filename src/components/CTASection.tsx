import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 md:py-28">
      {/* Blue gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.2),transparent_60%)]" />

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute left-[10%] top-[20%] h-24 w-24 rounded-full bg-primary-foreground/10 blur-2xl sm:h-40 sm:w-40"
      />
      <motion.div
        animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute right-[15%] bottom-[20%] h-32 w-32 rounded-full bg-primary-foreground/5 blur-3xl sm:h-48 sm:w-48"
      />

      <div className="container relative mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-extrabold leading-tight text-primary-foreground sm:text-4xl md:text-5xl">
            Join the FundBridge revolution today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-primary-foreground/80 sm:text-lg">
            Stop building alone. Join 5,000+ founders who are scaling faster together.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <Button
              size="lg"
              className="w-full rounded-full bg-primary-foreground px-8 text-base font-semibold text-primary shadow-lg hover:bg-primary-foreground/90 sm:w-auto"
              asChild
            >
              <Link to="/signup">
                Join Starter — $49/yr <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              className="w-full rounded-full border-2 border-primary-foreground/40 bg-primary-foreground/15 px-8 text-base font-semibold text-primary-foreground shadow-lg backdrop-blur-sm hover:bg-primary-foreground/25 sm:w-auto"
              asChild
            >
              <Link to="/signup">
                Join Growth — $199/yr
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
