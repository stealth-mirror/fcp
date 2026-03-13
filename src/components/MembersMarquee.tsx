import { motion } from "framer-motion";

const firms = [
  "Y Combinator", "Accel", "Sequoia", "a16z", "Lightspeed",
  "Tiger Global", "Blume Ventures", "Nexus VP", "Google Ventures",
  "Microsoft", "AWS", "Zoho", "Freshworks", "Stripe", "Notion",
  "Benchmark", "Greylock", "Kleiner Perkins", "Founders Fund", "Index Ventures",
];

const MembersMarquee = () => {
  return (
    <section className="overflow-hidden border-y border-border bg-secondary/20 py-10 sm:py-14">
      <div className="mb-6 text-center sm:mb-8">
        <h3 className="font-heading text-lg font-bold text-foreground sm:text-xl">
          Our Members Are From
        </h3>
      </div>
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-secondary/20 to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-secondary/20 to-transparent sm:w-24" />

        <motion.div
          animate={{ x: [0, -1600] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-4 whitespace-nowrap sm:gap-6"
        >
          {[...Array(3)].map((_, setIdx) => (
            <div key={setIdx} className="flex gap-4 sm:gap-6">
              {firms.map((name) => (
                <div
                  key={`${setIdx}-${name}`}
                  className="flex h-11 items-center rounded-xl border border-border bg-card px-5 shadow-sm sm:h-12 sm:px-6"
                >
                  <span className="text-xs font-semibold text-foreground sm:text-sm">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MembersMarquee;
