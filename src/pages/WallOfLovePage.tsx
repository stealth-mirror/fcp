import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Heart, Quote, Twitter, Linkedin } from "lucide-react";

type Testimonial = {
  id: string;
  name: string;
  handle: string;
  role: string;
  quote: string;
  platform: "twitter" | "linkedin";
  date: string;
};

const testimonials: Testimonial[] = [
  { id: "1", name: "Francis Santora 🦔", handle: "@FrancisPSantora", role: "Angel Investor", quote: "Just made my 3rd investment in a FundBridge startup. This is the strongest endorsement I can give to a platform.", platform: "twitter", date: "Mar 8, 2026" },
  { id: "2", name: "Anna Sargsyan", handle: "Co-Founder, FinalBit", role: "Founder", quote: "Most helpful tool: FundBridge - it has been a lifesaver for us. The investor matching is incredibly accurate.", platform: "linkedin", date: "Mar 5, 2026" },
  { id: "3", name: "Carlos Rivera", handle: "@carlosrivera", role: "CEO, FinaLink", quote: "After 50+ cold emails with zero replies, I joined FundBridge. Within 2 weeks I had 8 investor meetings. The warm intro feature is magic.", platform: "twitter", date: "Mar 3, 2026" },
  { id: "4", name: "Priya Sharma", handle: "CEO, HealthStack", role: "Founder", quote: "The masterclass series transformed how I think about fundraising. The term sheet module alone saved us from a terrible deal.", platform: "linkedin", date: "Feb 28, 2026" },
  { id: "5", name: "Wei Lin", handle: "@weilin_sh", role: "Founder, ShopMate", quote: "We raised our $4M Series A primarily through FundBridge. The CRM kept everything organized and the follow-up reminders were a lifesaver.", platform: "twitter", date: "Feb 25, 2026" },
  { id: "6", name: "Tom Blake", handle: "Co-founder, MediaPulse", role: "Founder", quote: "Being in Australia, I worried about timezone barriers with US investors. FundBridge made it seamless. Closed $1.2M from investors across 4 countries.", platform: "linkedin", date: "Feb 20, 2026" },
  { id: "7", name: "Grace Njeri", handle: "@gracenjeri_ke", role: "CEO, PayEasy", quote: "The community is incredible. I found my co-founder, my first advisor, and my lead investor all through FundBridge events.", platform: "twitter", date: "Feb 18, 2026" },
  { id: "8", name: "Adebayo Okun", handle: "Founder, FarmLink", role: "Founder", quote: "For an agritech startup in Lagos, finding aligned investors seemed impossible. FundBridge connected us with 3 perfect-fit impact investors.", platform: "linkedin", date: "Feb 15, 2026" },
  { id: "9", name: "Ana Costa", handle: "@anacosta_br", role: "Founder, EduNova", quote: "The fundability quiz was a wake-up call — it showed me exactly where I needed to improve before approaching investors. Saved me from embarrassing meetings.", platform: "twitter", date: "Feb 12, 2026" },
  { id: "10", name: "Min-Ji Park", handle: "CEO, GameForge", role: "Founder", quote: "From Seoul to Sand Hill Road. FundBridge gave us visibility with US and Asian VCs that would have taken years to build organically.", platform: "linkedin", date: "Feb 10, 2026" },
  { id: "11", name: "Pierre Dubois", handle: "@pierredubois", role: "Co-founder, DeepBio", quote: "Raising for biotech is notoriously hard. FundBridge had a curated list of life science investors that made our Series A happen.", platform: "twitter", date: "Feb 8, 2026" },
  { id: "12", name: "Sarah Chen", handle: "CEO, NexaAI", role: "Founder", quote: "FundBridge helped me close my $2.1M seed round in just 6 weeks. The investor matching was incredibly accurate — every meeting was relevant.", platform: "linkedin", date: "Feb 5, 2026" },
  { id: "13", name: "James Wright", handle: "@jameswvc", role: "Partner, Emerald VC", quote: "As an investor, FundBridge saves me hours of deal sourcing. The quality of startups on the platform is genuinely impressive.", platform: "twitter", date: "Feb 3, 2026" },
  { id: "14", name: "Lena Müller", handle: "CEO, GreenStack", role: "Founder", quote: "The deck analytics alone saved me months. I could see exactly which slides investors cared about and iterated in real-time.", platform: "linkedin", date: "Feb 1, 2026" },
  { id: "15", name: "David Kim", handle: "@davidkim_sf", role: "Founder", quote: "Best $99 I ever spent. The perks alone saved us $50k+ in software costs. And then we raised $3M through the platform.", platform: "twitter", date: "Jan 28, 2026" },
];

const WallOfLovePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Wall of Love
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground sm:text-lg">
            Tweet your love for FundBridge. Get featured on our wall of ❤️
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container mx-auto px-4">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.04, 0.3) }}
                className="mb-4 break-inside-avoid rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-heading text-xs font-bold text-primary">
                      {t.name.split(" ").map((w) => w[0]).join("").substring(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.handle}</p>
                    </div>
                  </div>
                  {t.platform === "twitter" ? (
                    <Twitter className="h-4 w-4 text-[#1DA1F2]" />
                  ) : (
                    <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                  )}
                </div>
                <p className="mb-3 text-sm leading-relaxed text-foreground">{t.quote}</p>
                <p className="text-xs text-muted-foreground">{t.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WallOfLovePage;
