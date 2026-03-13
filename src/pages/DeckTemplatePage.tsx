import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { FileText, Download, Eye, CheckCircle, ArrowRight } from "lucide-react";

const slides = [
  { title: "Cover Slide", tip: "Company name, one-line pitch, your logo. First impressions count." },
  { title: "Problem", tip: "What pain point exists? Make the audience feel the problem." },
  { title: "Solution", tip: "Your product in one sentence. Show, don't tell." },
  { title: "Market Size", tip: "TAM → SAM → SOM. Show a massive, growing market." },
  { title: "Business Model", tip: "How do you make money? Pricing, LTV, unit economics." },
  { title: "Traction", tip: "Users, revenue, growth rate. Investors love hockey sticks." },
  { title: "Team", tip: "Why this team wins. Highlight relevant experience." },
  { title: "Competition", tip: "Matrix showing your unfair advantage. Don't say 'no competitors'." },
  { title: "Go-to-Market", tip: "How you acquire customers. CAC, channels, strategy." },
  { title: "Financials", tip: "3-year projections. Revenue, burn rate, path to profitability." },
  { title: "The Ask", tip: "How much you're raising, use of funds, and timeline." },
  { title: "Appendix", tip: "Extra data, press, patents, detailed metrics for deep dives." },
];

const DeckTemplatePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="gradient-surface py-12 sm:py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            <FileText className="mr-1.5 h-3.5 w-3.5" /> Free Template
          </Badge>
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            The Perfect <span className="text-gradient">Pitch Deck Template</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground sm:text-lg">
            Used by 10,000+ founders. Built from analyzing 500+ successful decks that raised $1B+ combined.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button variant="hero" size="lg" className="rounded-full px-8">
              <Download className="mr-2 h-4 w-4" /> Download Free Template
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8">
              <Eye className="mr-2 h-4 w-4" /> Preview Slides
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">
            12 Essential Slides
          </h2>
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {slides.map((slide, i) => (
              <motion.div
                key={slide.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-border bg-card p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 font-heading text-xs font-bold text-primary">
                    {i + 1}
                  </div>
                  <h3 className="font-heading text-sm font-semibold text-foreground">{slide.title}</h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{slide.tip}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/30 py-12 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Why founders love this template
            </h2>
            <div className="mt-8 space-y-4 text-left">
              {[
                "Designed based on what top VCs actually want to see",
                "Clean, minimal design that works for any industry",
                "Includes speaker notes with coaching for each slide",
                "Available in Google Slides, Keynote, and PowerPoint",
                "Updated quarterly with latest fundraising best practices",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm text-foreground sm:text-base">{item}</p>
                </div>
              ))}
            </div>
            <Button variant="hero" size="lg" className="mt-8 rounded-full px-8">
              <Download className="mr-2 h-4 w-4" /> Get the Template
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DeckTemplatePage;
