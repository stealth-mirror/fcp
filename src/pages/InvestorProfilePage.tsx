import { useParams, Link } from "react-router-dom";
import { investors } from "@/data/investors";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Globe, Calendar, Briefcase, ArrowLeft, Send, ExternalLink, Users, Cpu, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { computeMatchScore, defaultFounderProfile } from "@/lib/matching";

const InvestorProfilePage = () => {
  const { id } = useParams();
  const investor = investors.find((inv) => inv.id === id);

  if (!investor) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto flex flex-col items-center justify-center px-4 py-32">
          <h1 className="mb-4 font-heading text-xl font-bold text-foreground sm:text-2xl">Investor not found</h1>
          <Button variant="hero-outline" asChild>
            <Link to="/investors">← Back to investors</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const score = computeMatchScore(
    { industries: investor.industries, stages: investor.stages, geography: investor.geography, checksMin: investor.checksMin, checksMax: investor.checksMax },
    defaultFounderProfile
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="gradient-surface pb-8 pt-6 sm:pb-12 sm:pt-8">
        <div className="container mx-auto px-4">
          <Link to="/investors" className="mb-4 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground sm:mb-6 sm:text-sm">
            <ArrowLeft className="h-4 w-4" /> Back to all investors
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 flex flex-col gap-4 sm:mt-4 sm:gap-6 md:flex-row md:items-start md:justify-between"
          >
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100 font-heading text-xl font-bold text-primary sm:h-20 sm:w-20 sm:rounded-2xl sm:text-3xl">
                {investor.name.charAt(0)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-heading text-xl font-bold text-foreground sm:text-2xl md:text-3xl">{investor.name}</h1>
                  {investor.verified && <CheckCircle className="h-5 w-5 text-primary sm:h-6 sm:w-6" />}
                  <div className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    score >= 80 ? "bg-green-100 text-green-700" : score >= 50 ? "bg-blue-100 text-primary" : "bg-secondary text-muted-foreground"
                  }`}>
                    <Heart className="h-3 w-3" /> {score}% match
                  </div>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground sm:mt-1 sm:text-sm">{investor.type} · {investor.flag} {investor.geography}</p>
                <p className="mt-2 max-w-lg text-xs leading-relaxed text-muted-foreground sm:mt-3 sm:text-sm">{investor.description}</p>
                {investor.thesis && (
                  <p className="mt-2 text-xs italic text-muted-foreground sm:text-sm">"{investor.thesis}"</p>
                )}
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2 sm:gap-3">
              <Button variant="hero" size="lg" className="text-sm sm:text-base">
                <Send className="mr-2 h-4 w-4" /> Submit your deck
              </Button>
              {investor.website && (
                <Button variant="outline" size="lg" className="text-sm sm:text-base" asChild>
                  <a href={investor.website} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> Website
                  </a>
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Key Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="rounded-xl border border-border bg-card p-4 shadow-sm sm:rounded-2xl sm:p-6">
            <h3 className="mb-3 font-heading text-base font-semibold text-foreground sm:mb-4 sm:text-lg">Key Details</h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-[10px] text-muted-foreground sm:text-xs">Location</p>
                  <p className="text-sm font-medium text-foreground">{investor.flag} {investor.geography}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Briefcase className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-[10px] text-muted-foreground sm:text-xs">Check Size</p>
                  <p className="text-sm font-medium text-foreground">{investor.checksLabel}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-[10px] text-muted-foreground sm:text-xs">Lead / Follow</p>
                  <p className="text-sm font-medium text-foreground">{investor.leadFollow}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Cpu className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-[10px] text-muted-foreground sm:text-xs">Hardware / Software</p>
                  <p className="text-sm font-medium text-foreground">{investor.hardwareSoftware}</p>
                </div>
              </div>
              {investor.founded && (
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-[10px] text-muted-foreground sm:text-xs">Founded</p>
                    <p className="text-sm font-medium text-foreground">{investor.founded}</p>
                  </div>
                </div>
              )}
              {investor.portfolioSize && (
                <div className="flex items-center gap-3">
                  <Briefcase className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-[10px] text-muted-foreground sm:text-xs">Portfolio Companies</p>
                    <p className="text-sm font-medium text-foreground">{investor.portfolioSize}</p>
                  </div>
                </div>
              )}
              {investor.teamSize && (
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-[10px] text-muted-foreground sm:text-xs">Team Size</p>
                    <p className="text-sm font-medium text-foreground">{investor.teamSize}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Stages & Industries */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="rounded-xl border border-border bg-card p-4 shadow-sm sm:rounded-2xl sm:p-6">
            <h3 className="mb-3 font-heading text-base font-semibold text-foreground sm:mb-4 sm:text-lg">Primary Stage Focus</h3>
            <div className="mb-4 flex flex-wrap gap-2">
              {investor.stages.map((s) => (
                <Badge key={s} className="bg-blue-100 text-primary hover:bg-blue-200">{s}</Badge>
              ))}
            </div>

            {investor.canAlsoEnter && investor.canAlsoEnter.length > 0 && (
              <>
                <h3 className="mb-3 font-heading text-base font-semibold text-foreground sm:text-lg">Can Also Enter At</h3>
                <div className="mb-4 flex flex-wrap gap-2">
                  {investor.canAlsoEnter.map((s) => (
                    <Badge key={s} variant="outline">{s}</Badge>
                  ))}
                </div>
              </>
            )}

            <h3 className="mb-3 font-heading text-base font-semibold text-foreground sm:text-lg">Investment Focus</h3>
            <div className="flex flex-wrap gap-2">
              {investor.industries.map((ind) => (
                <Badge key={ind} variant="outline">{ind}</Badge>
              ))}
            </div>

            {investor.notablePortfolio && investor.notablePortfolio.length > 0 && (
              <>
                <h3 className="mb-3 mt-6 font-heading text-base font-semibold text-foreground sm:text-lg">Notable Portfolio</h3>
                <div className="flex flex-wrap gap-2">
                  {investor.notablePortfolio.map((co) => (
                    <Badge key={co} variant="secondary">{co}</Badge>
                  ))}
                </div>
              </>
            )}
          </motion.div>

          {/* Open Rate & CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="rounded-xl border border-border bg-card p-4 shadow-sm sm:rounded-2xl sm:p-6 md:col-span-2 lg:col-span-1">
            <h3 className="mb-3 font-heading text-base font-semibold text-foreground sm:mb-4 sm:text-lg">Response Rate</h3>
            <div className="mb-4 flex items-end gap-2 sm:mb-6">
              <span className="font-heading text-4xl font-bold text-foreground sm:text-5xl">{investor.openRate}%</span>
              <span className="mb-1 text-xs text-muted-foreground sm:text-sm">open rate</span>
            </div>
            <div className="mb-2 h-2.5 w-full overflow-hidden rounded-full bg-secondary sm:h-3">
              <motion.div
                className="h-full rounded-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${investor.openRate}%` }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </div>
            <p className="mb-6 text-[10px] text-muted-foreground sm:text-xs">
              {investor.openRate >= 90
                ? "Excellent — this investor actively reviews submissions"
                : investor.openRate >= 80
                ? "Great — high chance of getting a review"
                : "Good — worth submitting your deck"}
            </p>

            <div className="rounded-xl border border-primary/20 bg-blue-50 p-4">
              <p className="mb-2 text-sm font-medium text-foreground">Ready to connect?</p>
              <p className="mb-4 text-xs text-muted-foreground">
                Submit your pitch deck and get a response within 7 days on average.
              </p>
              <Button variant="hero" className="w-full text-sm sm:text-base">
                <Send className="mr-2 h-4 w-4" /> Submit deck now
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default InvestorProfilePage;
