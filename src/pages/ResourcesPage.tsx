import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, Video, FileText, Users, ArrowRight, Target, PieChart, Map, Zap } from "lucide-react";

const blogPosts = [
  {
    title: "Eight Questions Founders Ask, Answered by a VC",
    excerpt: "Discover the most common questions asked by tech founders, answered from the perspective of a venture capitalist.",
    author: "Skylar Dorosin",
    date: "February 24, 2026",
    slug: "eight-questions-founders-ask",
    featured: true,
  },
  {
    title: "How to raise Series A in Italy and Spain",
    excerpt: "Learn what it takes to raise a Series A in Italy and Spain, including investor expectations, round sizes, and funding dynamics.",
    author: "Fabio Mondini de Focatiis",
    date: "February 13, 2026",
    slug: "how-to-raise-series-a-italy-spain",
    featured: false,
  },
  {
    title: "Best Angel Investor Platforms & Websites for Startup Funding",
    excerpt: "Explore the leading angel investing tools and platforms for startups and funds.",
    author: "Devon Wood",
    date: "February 4, 2026",
    slug: "best-angel-investor-platforms",
    featured: false,
  },
  {
    title: "How to Cold Email Investors (And Actually Get Replies)",
    excerpt: "Data from 50,000 founder outreach attempts reveals exactly what works — and what doesn't.",
    author: "FundBridge Team",
    date: "January 28, 2026",
    slug: "cold-email-investors",
    featured: false,
  },
  {
    title: "How to Model a Venture Capital Fund",
    excerpt: "A comprehensive guide to understanding how VC funds work, from LPs to carry structures.",
    author: "FundBridge Team",
    date: "January 20, 2026",
    slug: "model-venture-capital-fund",
    featured: false,
  },
  {
    title: "How to value a startup: 9 best methods for 2026",
    excerpt: "A data-driven framework for pre-seed and seed valuations based on 10,000+ rounds.",
    author: "FundBridge Team",
    date: "January 15, 2026",
    slug: "startup-valuation-methods",
    featured: false,
  },
  {
    title: "Pitch deck for startups - 9 templates compared",
    excerpt: "We analyzed the most popular pitch deck templates and compared them side by side.",
    author: "FundBridge Team",
    date: "January 8, 2026",
    slug: "pitch-deck-templates-compared",
    featured: false,
  },
  {
    title: "12 Best Startup Financial Model Templates [Free & Paid]",
    excerpt: "Find the right financial model for your startup. We reviewed 12 of the best templates available.",
    author: "FundBridge Team",
    date: "January 2, 2026",
    slug: "financial-model-templates",
    featured: false,
  },
];

const popularPosts = [
  "How to Cold Email Investors (And Actually Get Replies)",
  "How to Model a Venture Capital Fund",
  "How to value a startup: 9 best methods for 2026",
  "Pitch deck for startups - 9 templates compared",
  "12 Best Startup Financial Model Templates [Free & Paid]",
  "An LP take on VC portfolio construction",
  "How to whitelist FundBridge",
];

const featuredPost = blogPosts[0];
const gridPosts = blogPosts.slice(1);

const ResourcesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-8 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            {/* Main content */}
            <div>
              {/* Featured post */}
              <Link to={`/blog/${featuredPost.slug}`} className="group block">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex h-64 items-center justify-center bg-gradient-to-br from-primary to-primary/70 p-8 sm:h-80">
                    <h2 className="font-heading text-2xl font-bold text-primary-foreground sm:text-3xl md:text-4xl text-center leading-tight">
                      {featuredPost.title}
                    </h2>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors sm:text-xl">
                      {featuredPost.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{featuredPost.excerpt}</p>
                    <p className="mt-3 text-xs text-muted-foreground">
                      Posted by <span className="font-medium text-foreground">{featuredPost.author}</span> | {featuredPost.date}
                    </p>
                  </div>
                </motion.div>
              </Link>

              {/* Post grid */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {gridPosts.map((post, i) => (
                  <motion.div key={post.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                    <Link to={`/blog/${post.slug}`} className="group block rounded-xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex h-40 items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-4">
                        <span className="text-center font-heading text-sm font-semibold text-primary/60 sm:text-base">{post.title}</span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-heading text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{post.title}</h3>
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{post.excerpt}</p>
                        <p className="mt-2 text-[10px] text-muted-foreground">
                          Posted by <span className="font-medium">{post.author}</span> | {post.date}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">About</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  FundBridge is a radically open platform that helps tech founders connect with the right investors.
                </p>
                <Link to="/" className="mt-2 inline-block text-sm font-medium text-primary hover:underline">Visit FundBridge</Link>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Popular Posts</p>
                <div className="mt-3 space-y-3">
                  {popularPosts.map((title) => (
                    <Link key={title} to="#" className="flex items-start gap-2 text-sm text-foreground hover:text-primary transition-colors">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ResourcesPage;
