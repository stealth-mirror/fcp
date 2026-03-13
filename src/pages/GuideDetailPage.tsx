import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Clock, BookOpen } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const guidesData: Record<string, { title: string; tag: string; readTime: string; sections: { heading: string; content: string }[] }> = {
  "fundraising-playbook": {
    title: "The Complete Fundraising Playbook",
    tag: "Guide",
    readTime: "25 min read",
    sections: [
      { heading: "Getting Started", content: "Before you raise a single dollar, you need to answer three questions: Why are you raising? How much do you need? What will you do with the money? Investors can smell uncertainty. Have crystal-clear answers before your first meeting." },
      { heading: "Building Your Pitch", content: "Your pitch is not your deck — it's your story. The best founders can explain their company in one sentence, one minute, or one hour. Practice all three. Start with the problem, paint the vision, then prove you're the team to make it happen." },
      { heading: "Finding the Right Investors", content: "Not all money is equal. Research investors who have funded companies in your space, at your stage, with your check size. Use FundBridge's VC Sheet to filter and find the best matches. Aim for 50-80 targeted investors, not 500 random ones." },
      { heading: "The Outreach Playbook", content: "Warm intros convert at 10x the rate of cold emails. Map your network: who knows who? Ask advisors, fellow founders, and even customers for introductions. When cold emailing, personalize every message and lead with insight, not an ask." },
      { heading: "Running the Process", content: "Create urgency by running a tight process. Set a timeline (4-6 weeks is ideal), batch your meetings, and keep investors updated on progress. Use a CRM or spreadsheet to track every conversation, follow-up, and next step." },
      { heading: "Closing the Round", content: "When you get a term sheet, don't sign immediately. Understand every clause: valuation, liquidation preference, board seats, pro-rata rights, anti-dilution. Negotiate respectfully but firmly. And always have a lawyer review before signing." },
    ],
  },
  "pitch-deck-guide": {
    title: "How to Build a Pitch Deck That Converts",
    tag: "Template",
    readTime: "15 min read",
    sections: [
      { heading: "The 12-Slide Framework", content: "The most effective pitch decks follow a proven structure: Cover, Problem, Solution, Market Size, Business Model, Traction, Team, Competition, Go-to-Market, Financials, The Ask, and Appendix. Each slide should convey one key idea." },
      { heading: "Design Principles", content: "Less is more. Use large fonts (24pt minimum), minimal text (6 words per bullet max), and high-quality visuals. Maintain consistent branding. Dark backgrounds with light text often feel more premium. Include your logo on every slide." },
      { heading: "The Problem Slide", content: "This is your most important slide. Make the problem feel visceral and urgent. Use data, quotes, or a compelling anecdote. The investor should be nodding before you get to your solution." },
      { heading: "Traction That Matters", content: "Show growth, not just numbers. A chart going up and to the right is worth a thousand words. Highlight your best metrics: MRR growth, user growth, retention, or NPS. If you're pre-revenue, show LOIs, waitlist size, or pilot results." },
      { heading: "Common Mistakes", content: "Don't include a slide about your competition matrix with you winning every category — it looks naive. Don't put paragraphs of text. Don't use clip art. Don't skip the team slide. And never, ever say 'we have no competition.'" },
    ],
  },
  "fundraising-masterclass": {
    title: "Fundraising Masterclass",
    tag: "Video",
    readTime: "4 hours",
    sections: [
      { heading: "Module 1: Fundraising Fundamentals", content: "Understanding the venture ecosystem, types of investors (angels, VCs, family offices), funding stages, and how to determine if venture capital is right for your startup. Includes 4 video lessons totaling 45 minutes." },
      { heading: "Module 2: Valuation & Cap Tables", content: "How to value your startup at different stages, understanding pre-money and post-money valuation, cap table management, dilution modeling, and option pool creation. Includes interactive exercises with our Cap Table Simulator." },
      { heading: "Module 3: Term Sheets Deep Dive", content: "Line-by-line walkthrough of a real term sheet. Understand liquidation preferences, anti-dilution provisions, drag-along rights, board composition, and protective provisions. Know what to negotiate and what to accept." },
      { heading: "Module 4: Pitch Mastery", content: "Craft and deliver a compelling pitch. Includes deck templates, live pitch reviews, and Q&A handling techniques. Learn how to tell your story in a way that resonates with investors." },
      { heading: "Module 5: Closing & Post-Raise", content: "Due diligence preparation, legal documentation, wire transfers, post-close investor relations, and setting up for your next round. Plus: how to send effective investor updates." },
    ],
  },
  "term-sheets": {
    title: "Understanding Term Sheets",
    tag: "Guide",
    readTime: "20 min read",
    sections: [
      { heading: "What Is a Term Sheet?", content: "A term sheet is a non-binding document outlining the key terms of an investment. It serves as the foundation for the final legal agreements. While non-binding, most terms are rarely renegotiated after signing." },
      { heading: "Valuation Terms", content: "Pre-money valuation determines your company's worth before investment. Post-money = pre-money + investment amount. Your ownership percentage = pre-money / post-money. Always negotiate pre-money, as it directly impacts your dilution." },
      { heading: "Liquidation Preference", content: "This determines who gets paid first (and how much) when the company is sold. A 1x non-participating preference is founder-friendly. Avoid participating preferences — they can significantly reduce founder payouts in moderate exits." },
      { heading: "Anti-Dilution Protection", content: "Protects investors if you raise a future round at a lower valuation (a 'down round'). Broad-based weighted average is standard and fair. Full ratchet is aggressive and should be avoided — it can devastate founder ownership." },
      { heading: "Board & Control", content: "Early-stage boards are typically 3 seats: 2 founders, 1 investor. Resist giving up board control before Series B. Protective provisions (veto rights) are normal but should be limited to major decisions like selling the company." },
    ],
  },
  "warm-intros": {
    title: "How to Get Warm Intros to VCs",
    tag: "Guide",
    readTime: "12 min read",
    sections: [
      { heading: "Why Warm Intros Matter", content: "VCs receive 1,000+ cold pitches per month but take meetings from warm intros at 10x the rate. A warm intro signals social proof and pre-vetting. It's not about who you know — it's about building the right connections strategically." },
      { heading: "Map Your Network", content: "Create a spreadsheet: list every VC you want to meet, then work backward. Who in your network knows them? Check LinkedIn connections, mutual Twitter followers, co-investors in portfolio companies. You're usually 2 degrees away." },
      { heading: "The Best Intro Sources", content: "In order of effectiveness: portfolio company founders (10x), other VCs who passed but liked you (8x), accelerator mentors (6x), mutual friends (4x), LinkedIn connections (2x). Always ask portfolio founders first — their word carries the most weight." },
      { heading: "How to Ask for an Intro", content: "Make it easy for the connector. Send them a forwardable email: 2-3 sentences about your company, one strong traction metric, and why this specific investor is a fit. Never ask someone to 'intro you to investors' generally — be specific." },
      { heading: "Building Relationships Before You Need Them", content: "The best time to build investor relationships is 6-12 months before you fundraise. Share your progress, ask for advice (not money), and engage with their content. When you're ready to raise, the intro will feel natural, not transactional." },
    ],
  },
  "cap-table-basics": {
    title: "Cap Table Basics for Founders",
    tag: "Template",
    readTime: "18 min read",
    sections: [
      { heading: "What Is a Cap Table?", content: "A capitalization table tracks ownership of your company: who owns what percentage, what type of equity they hold, and how ownership changes with each funding round. It's a living document that evolves as you grow." },
      { heading: "Types of Equity", content: "Common stock (founders, employees), preferred stock (investors), stock options (employee incentive), SAFEs and convertible notes (bridge instruments). Each has different rights, preferences, and conversion mechanics." },
      { heading: "Understanding Dilution", content: "Every time you issue new shares, existing shareholders get diluted. If you own 50% and raise a round that creates 25% new shares, you now own 37.5%. Dilution is normal — the goal is to grow the pie, not protect your slice." },
      { heading: "Option Pool Strategy", content: "VCs typically require a 10-20% option pool created before their investment (from your pre-money valuation). This dilutes founders, not investors. Negotiate the pool size based on your actual hiring plan for the next 18 months." },
      { heading: "Common Mistakes", content: "Avoid: not tracking your cap table from day one, splitting equity 50/50 without vesting, creating too large an option pool, forgetting about 409A valuations for options, and not modeling future dilution before accepting a term sheet." },
      { heading: "Tools & Next Steps", content: "Use FundBridge's Cap Table Simulator to model different scenarios. Enter your current cap table, simulate future rounds, and see exactly how dilution affects all shareholders. It's free and takes 5 minutes to set up." },
    ],
  },
};

const GuideDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? guidesData[slug] : null;

  if (!guide) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="mb-4 font-heading text-2xl font-bold text-foreground">Guide not found</h1>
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
              <Badge variant="secondary">{guide.tag}</Badge>
              <span className="flex items-center gap-1 text-sm text-muted-foreground"><Clock className="h-4 w-4" /> {guide.readTime}</span>
            </div>
            <h1 className="font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">{guide.title}</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-10">
            {guide.sections.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <h2 className="mb-3 font-heading text-xl font-bold text-foreground sm:text-2xl">{s.heading}</h2>
                <p className="text-muted-foreground leading-relaxed sm:text-lg">{s.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4 text-center">
          <BookOpen className="mx-auto mb-4 h-8 w-8 text-primary" />
          <h3 className="mb-4 font-heading text-xl font-bold text-foreground">Ready to put this into practice?</h3>
          <p className="mb-6 text-muted-foreground">Use FundBridge's tools to find investors, model your cap table, and track your fundraise.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="hero" asChild><Link to="/signup">Get started free <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
            <Button variant="outline" asChild><Link to="/resources">More resources</Link></Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GuideDetailPage;
