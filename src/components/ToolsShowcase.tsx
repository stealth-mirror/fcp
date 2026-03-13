import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Target, PieChart, Zap, Map, ArrowRight } from "lucide-react";

const tools = [
  { icon: Target, title: "Fundability Quiz", description: "Score your startup's investor-readiness in 2 minutes. Get personalized recommendations.", href: "/fundability-quiz", gradient: "from-green-500 to-emerald-600" },
  { icon: Zap, title: "Live Deal Room", description: "Real-time view of active rounds with urgency indicators. See what's hot right now.", href: "/deal-room", gradient: "from-orange-500 to-red-500" },
  { icon: PieChart, title: "Cap Table Simulator", description: "Model dilution across multiple rounds. Visualize ownership with interactive charts.", href: "/cap-table", gradient: "from-violet-500 to-purple-600" },
  { icon: Map, title: "Success Map", description: "Explore FundBridge-facilitated deals worldwide on an interactive global map.", href: "/success-map", gradient: "from-primary to-blue-600" },
];

const ToolsShowcase = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-8 max-w-2xl text-center sm:mb-14"
        >
          <h2 className="mb-3 font-heading text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl">
            Powerful <span className="text-gradient">free tools</span> for founders
          </h2>
          <p className="text-sm text-muted-foreground sm:text-lg">
            Everything you need to prepare, pitch, and close your round — beyond just finding investors.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={tool.href}
                className="group flex gap-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-lg hover:shadow-primary/5 sm:gap-5 sm:rounded-2xl sm:p-6"
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tool.gradient} sm:h-14 sm:w-14 sm:rounded-2xl`}>
                  <tool.icon className="h-5 w-5 text-primary-foreground sm:h-7 sm:w-7" />
                </div>
                <div className="min-w-0">
                  <h3 className="mb-1 font-heading text-sm font-semibold text-foreground group-hover:text-primary transition-colors sm:text-lg">
                    {tool.title}
                  </h3>
                  <p className="mb-1.5 text-xs text-muted-foreground sm:mb-2 sm:text-sm">{tool.description}</p>
                  <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100 sm:text-sm">
                    Try it now <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsShowcase;
