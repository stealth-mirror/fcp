import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Clock, User } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const blogPostsData: Record<string, { title: string; tag: string; date: string; author: string; readTime: string; content: string[] }> = {
  "why-cold-emails-fail": {
    title: "Why 90% of Cold Emails to VCs Fail (And How to Fix Yours)",
    tag: "Outreach",
    date: "Mar 5, 2026",
    author: "Sarah Chen",
    readTime: "8 min read",
    content: [
      "We analyzed 50,000 founder outreach attempts to VCs over the past two years. The results were eye-opening: only 4.7% of cold emails received a response, and less than 1% led to an actual meeting.",
      "The number one mistake? Leading with your product instead of leading with the problem. VCs are pattern-matchers — they want to understand the market opportunity before they care about your solution.",
      "Here's the framework that top-performing founders use: Start with a one-sentence hook about the market size or trend. Follow with your unique insight — what do you know that others don't? Then, and only then, introduce your traction metrics.",
      "Subject lines matter more than you think. Our data shows that personalized subject lines (mentioning a portfolio company or recent tweet) increase open rates by 3.2x compared to generic ones like 'Exciting startup opportunity.'",
      "Timing also plays a crucial role. Emails sent Tuesday through Thursday between 8-10am in the VC's timezone have a 40% higher response rate. Avoid Mondays (inbox overload) and Fridays (weekend mode).",
      "The ideal cold email is 150 words or fewer. Every sentence should earn the next sentence. End with a specific, low-commitment ask — not 'Can we schedule a call?' but 'Would you be open to a 15-minute intro next week?'",
      "Finally, follow up. 60% of positive responses came after the second or third follow-up email. Space them 5-7 days apart, and add new information each time (a new metric, a press mention, a customer win).",
    ],
  },
  "rise-of-solo-angels": {
    title: "The Rise of Solo Angels: A New Era for Seed Funding",
    tag: "Trends",
    date: "Mar 1, 2026",
    author: "Marcus Johnson",
    readTime: "6 min read",
    content: [
      "The landscape of seed-stage investing is undergoing a fundamental shift. Individual angel investors — many of them successful founders and operators — are deploying more capital than ever before.",
      "In 2025, solo angels participated in 43% of all seed rounds, up from 28% in 2022. These aren't passive check-writers; they're active advisors who bring operational expertise, customer introductions, and hiring networks.",
      "What's driving this trend? Three factors: the democratization of deal flow through platforms like FundBridge, the wealth creation from recent tech IPOs and acquisitions, and a growing desire among successful operators to give back.",
      "For founders, this means more options and faster decisions. While traditional VC funds may take weeks to make a decision, solo angels often commit within days. They also tend to be more flexible on terms and more founder-friendly.",
      "The key to accessing this network? Build in public. Solo angels are disproportionately active on Twitter/X and LinkedIn. They invest in founders they've been following, whose thinking they respect, and whose progress they've witnessed.",
      "Our recommendation: identify 20-30 solo angels whose expertise aligns with your domain. Engage with their content genuinely for 2-3 months before reaching out. When you do, the conversation will feel like a warm intro, not a cold pitch.",
    ],
  },
  "startup-valuation-framework": {
    title: "How to Set Your Startup Valuation (Without Guessing)",
    tag: "Valuation",
    date: "Feb 25, 2026",
    author: "Priya Patel",
    readTime: "10 min read",
    content: [
      "Valuation is one of the most anxiety-inducing topics for first-time founders. Set it too high, and you'll struggle to close. Set it too low, and you'll give away too much equity. Here's a data-driven framework based on 10,000+ rounds.",
      "Pre-seed valuations (raising $250K–$1M) typically range from $3M–$8M. The median is $5M. Factors that push you higher: previous exits, deep domain expertise, early revenue, or a competitive round.",
      "Seed valuations (raising $1M–$4M) range from $8M–$20M, with a median of $12M. At this stage, investors care about team quality, market size, and early traction (users, revenue, or LOIs).",
      "Series A valuations ($5M–$15M raised) typically range from $25M–$80M. The most important metric is growth rate. Companies growing 3x+ year-over-year command premium valuations.",
      "A practical approach: look at comparable deals in your sector and geography. Use FundBridge's VC Sheet to filter by stage, sector, and check size. Then adjust based on your unique strengths and weaknesses.",
      "Remember: valuation is just one term in a complex negotiation. Sometimes accepting a slightly lower valuation from the right investor (who brings strategic value, follow-on capability, and network) is the smarter move.",
      "Pro tip: never anchor on a specific number in your first conversation. Instead, share your target range and let the investor propose. You'll learn a lot about how they value your company, and you can negotiate from there.",
    ],
  },
  "rejection-to-5m": {
    title: "From Rejection to $5M: One Founder's Fundraising Journey",
    tag: "Story",
    date: "Feb 20, 2026",
    author: "David Kim",
    readTime: "12 min read",
    content: [
      "When Maya started fundraising for her climate-tech startup in January 2025, she had no idea what she was in for. Over the next 8 months, she would face 147 rejections before closing a $5M seed round led by a top-tier firm.",
      "The first 50 emails went unanswered. Her pitch deck was 32 slides long, her financial model was overly complex, and she was targeting the wrong investors. 'I was spraying and praying,' she recalls.",
      "The turning point came when she joined a FundBridge cohort and rebuilt her approach from scratch. She cut her deck to 12 slides, focused on three killer metrics, and narrowed her investor list to 40 climate-focused funds.",
      "She also changed her narrative. Instead of leading with technology, she led with the $4 trillion market opportunity and her team's unfair advantage: 15 years of combined experience in carbon markets.",
      "By month 4, she was getting meetings — but no term sheets. The feedback was consistent: 'Love the team, love the market, but we need to see more traction.' So she paused fundraising for 6 weeks and focused entirely on landing three pilot customers.",
      "When she returned to fundraising with $120K in contracted ARR and a waitlist of 50 companies, the dynamic shifted completely. She received three term sheets within two weeks and closed the round at a $22M valuation.",
      "Maya's advice to founders: 'Don't fundraise until you have something to show. And when you do, make sure every investor on your list is the right fit. Quality over quantity, always.'",
    ],
  },
};

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogPostsData[slug] : null;

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="mb-4 font-heading text-2xl font-bold text-foreground">Post not found</h1>
          <Button asChild><Link to="/resources">Back to Resources</Link></Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="gradient-surface py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl">
            <Link to="/resources" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to Resources
            </Link>
            <div className="mb-4 flex items-center gap-3">
              <Badge variant="outline">{post.tag}</Badge>
              <span className="text-sm text-muted-foreground">{post.date}</span>
            </div>
            <h1 className="mb-4 font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">{post.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><User className="h-4 w-4" /> {post.author}</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {post.readTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mx-auto max-w-3xl space-y-6">
            {post.content.map((p, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed sm:text-lg">{p}</p>
            ))}
          </motion.article>
        </div>
      </section>

      <section className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="mb-4 font-heading text-xl font-bold text-foreground">Want more insights like this?</h3>
          <p className="mb-6 text-muted-foreground">Join thousands of founders getting weekly fundraising tips.</p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/signup">Join FundBridge free <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPostPage;
