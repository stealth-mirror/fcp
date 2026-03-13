import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload, FileText, BarChart3, Eye, AlertTriangle, CheckCircle2,
  Lightbulb, TrendingUp, Target, Users, DollarSign, Presentation,
  ArrowRight, Sparkles, Star, ChevronRight, RefreshCw,
} from "lucide-react";

type SlideScore = {
  name: string;
  score: number;
  maxScore: number;
  feedback: string;
  suggestions: string[];
  icon: React.ElementType;
  color: string;
};

type DeckAnalysis = {
  overallScore: number;
  grade: string;
  slides: SlideScore[];
  strengths: string[];
  weaknesses: string[];
  topRecommendation: string;
};

const mockAnalysis: DeckAnalysis = {
  overallScore: 74,
  grade: "B+",
  slides: [
    { name: "Problem Statement", score: 9, maxScore: 10, feedback: "Clear, relatable problem with market evidence.", suggestions: ["Add a customer quote to make it more tangible"], icon: Target, color: "text-emerald-500" },
    { name: "Solution", score: 7, maxScore: 10, feedback: "Good overview but lacks visual demo.", suggestions: ["Add product screenshot or GIF", "Show before/after comparison"], icon: Lightbulb, color: "text-amber-500" },
    { name: "Market Size", score: 8, maxScore: 10, feedback: "TAM/SAM/SOM breakdown is solid.", suggestions: ["Cite more recent data sources"], icon: TrendingUp, color: "text-blue-500" },
    { name: "Business Model", score: 6, maxScore: 10, feedback: "Revenue model is clear but unit economics are missing.", suggestions: ["Add CAC, LTV, and payback period", "Show pricing tiers"], icon: DollarSign, color: "text-primary" },
    { name: "Traction", score: 8, maxScore: 10, feedback: "Strong MoM growth shown with clear metrics.", suggestions: ["Add logo wall of notable customers"], icon: BarChart3, color: "text-emerald-500" },
    { name: "Team", score: 7, maxScore: 10, feedback: "Relevant experience highlighted.", suggestions: ["Add advisors or board members", "Mention domain-specific expertise"], icon: Users, color: "text-amber-500" },
    { name: "Financials", score: 5, maxScore: 10, feedback: "Projections feel aggressive without justification.", suggestions: ["Ground projections in current run rate", "Add key assumptions slide", "Show path to profitability"], icon: DollarSign, color: "text-destructive" },
    { name: "Ask & Use of Funds", score: 6, maxScore: 10, feedback: "Clear ask amount but fund allocation is vague.", suggestions: ["Break down use of funds into percentages", "Add hiring plan timeline"], icon: Target, color: "text-amber-500" },
    { name: "Design & Readability", score: 9, maxScore: 10, feedback: "Clean, professional design with consistent branding.", suggestions: ["Reduce text density on financials slide"], icon: Presentation, color: "text-emerald-500" },
    { name: "Storytelling Flow", score: 9, maxScore: 10, feedback: "Compelling narrative arc from problem to solution.", suggestions: ["Consider adding a vision slide at the end"], icon: Sparkles, color: "text-emerald-500" },
  ],
  strengths: [
    "Compelling problem-solution narrative",
    "Strong traction metrics with clear growth",
    "Professional, clean design throughout",
    "Clear market sizing with TAM/SAM/SOM",
  ],
  weaknesses: [
    "Financial projections lack grounding assumptions",
    "Missing unit economics (CAC, LTV, payback)",
    "Use of funds breakdown needs more detail",
    "No product demo or screenshots",
  ],
  topRecommendation: "Add a dedicated slide for unit economics showing CAC, LTV, and payback period — this is the #1 thing investors will ask about.",
};

const DeckReviewPage = () => {
  const [uploaded, setUploaded] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<DeckAnalysis | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleUpload = () => {
    setUploaded(true);
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalysis(mockAnalysis);
    }, 3000);
  };

  const resetReview = () => {
    setUploaded(false);
    setAnalyzing(false);
    setAnalysis(null);
  };

  const getScoreColor = (score: number, max: number) => {
    const pct = (score / max) * 100;
    if (pct >= 80) return "text-emerald-600";
    if (pct >= 60) return "text-amber-600";
    return "text-destructive";
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "from-emerald-500 to-emerald-600";
    if (grade.startsWith("B")) return "from-blue-500 to-blue-600";
    if (grade.startsWith("C")) return "from-amber-500 to-amber-600";
    return "from-red-500 to-red-600";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="gradient-hero py-10 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-3 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground">
            <Sparkles className="mr-1 h-3 w-3" /> AI-Powered
          </Badge>
          <h1 className="mb-3 font-heading text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
            Pitch Deck Review
          </h1>
          <p className="mx-auto max-w-2xl text-primary-foreground/80 sm:text-lg">
            Get instant, investor-grade feedback on every slide. Know exactly what to fix before you pitch.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <AnimatePresence mode="wait">
          {!uploaded ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mx-auto max-w-2xl"
            >
              <Card
                className={`border-2 border-dashed transition-colors ${dragOver ? "border-primary bg-primary/5" : "border-border"}`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); handleUpload(); }}
              >
                <CardContent className="flex flex-col items-center justify-center py-20">
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
                    <Upload className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="mb-2 font-heading text-xl font-bold text-foreground">Upload your pitch deck</h3>
                  <p className="mb-6 text-center text-sm text-muted-foreground">
                    Drag & drop your PDF or PPTX file here, or click to browse.<br />
                    We analyze 10 key dimensions that investors care about most.
                  </p>
                  <Button variant="hero" size="lg" onClick={handleUpload}>
                    <FileText className="mr-2 h-4 w-4" /> Select Deck File
                  </Button>
                  <p className="mt-4 text-xs text-muted-foreground">Supports PDF, PPTX • Max 50MB • 100% private</p>
                </CardContent>
              </Card>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: Eye, title: "Slide-by-Slide Audit", desc: "Every slide scored on clarity, data, and persuasion" },
                  { icon: BarChart3, title: "Investor Readiness Score", desc: "See how your deck stacks up vs. funded startups" },
                  { icon: Lightbulb, title: "Actionable Fixes", desc: "Specific suggestions to improve each section" },
                ].map((f, i) => (
                  <Card key={i} className="text-center">
                    <CardContent className="pt-6">
                      <f.icon className="mx-auto mb-3 h-8 w-8 text-primary" />
                      <h4 className="mb-1 font-heading text-sm font-bold">{f.title}</h4>
                      <p className="text-xs text-muted-foreground">{f.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          ) : analyzing ? (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-lg py-20 text-center"
            >
              <div className="mx-auto mb-6 h-20 w-20 animate-spin rounded-full border-4 border-primary border-t-transparent" />
              <h3 className="mb-2 font-heading text-xl font-bold">Analyzing your deck...</h3>
              <p className="text-sm text-muted-foreground">Our AI is reviewing each slide against investor expectations</p>
              <div className="mx-auto mt-6 max-w-xs space-y-2">
                {["Extracting slides...", "Scoring clarity & data...", "Generating recommendations..."].map((step, i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.8 }}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {step}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : analysis ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Score Header */}
              <div className="mb-8 flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
                <div className="flex items-center gap-6">
                  <div className={`flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${getGradeColor(analysis.grade)} text-white shadow-lg`}>
                    <div className="text-center">
                      <div className="text-3xl font-bold">{analysis.grade}</div>
                      <div className="text-xs opacity-80">{analysis.overallScore}/100</div>
                    </div>
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-foreground">Investor Readiness Score</h2>
                    <p className="text-sm text-muted-foreground">Your deck scored above 68% of submissions</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Progress value={analysis.overallScore} className="w-48" />
                      <span className="text-sm font-semibold text-primary">{analysis.overallScore}%</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" onClick={resetReview}>
                  <RefreshCw className="mr-2 h-4 w-4" /> Review Another Deck
                </Button>
              </div>

              {/* Top Recommendation */}
              <Card className="mb-8 border-primary/30 bg-primary/5">
                <CardContent className="flex items-start gap-4 py-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20">
                    <Star className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-heading text-sm font-bold text-primary">#1 Recommendation</h4>
                    <p className="text-sm text-foreground">{analysis.topRecommendation}</p>
                  </div>
                </CardContent>
              </Card>

              <Tabs defaultValue="slides" className="space-y-6">
                <TabsList>
                  <TabsTrigger value="slides">Slide-by-Slide</TabsTrigger>
                  <TabsTrigger value="summary">Summary</TabsTrigger>
                </TabsList>

                <TabsContent value="slides" className="space-y-4">
                  {analysis.slides.map((slide, i) => (
                    <motion.div
                      key={slide.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Card>
                        <CardContent className="py-5">
                          <div className="flex items-start gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary">
                              <slide.icon className={`h-5 w-5 ${slide.color}`} />
                            </div>
                            <div className="flex-1">
                              <div className="mb-2 flex items-center justify-between">
                                <h4 className="font-heading text-sm font-bold">{slide.name}</h4>
                                <span className={`text-lg font-bold ${getScoreColor(slide.score, slide.maxScore)}`}>
                                  {slide.score}/{slide.maxScore}
                                </span>
                              </div>
                              <Progress value={(slide.score / slide.maxScore) * 100} className="mb-3 h-1.5" />
                              <p className="mb-3 text-sm text-muted-foreground">{slide.feedback}</p>
                              {slide.suggestions.length > 0 && (
                                <div className="space-y-1.5">
                                  {slide.suggestions.map((s, j) => (
                                    <div key={j} className="flex items-start gap-2 text-xs text-foreground">
                                      <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                                      {s}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </TabsContent>

                <TabsContent value="summary">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                          <CheckCircle2 className="h-5 w-5 text-emerald-500" /> Strengths
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {analysis.strengths.map((s, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            {s}
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                          <AlertTriangle className="h-5 w-5 text-amber-500" /> Areas to Improve
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {analysis.weaknesses.map((w, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                            {w}
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>

              {/* CTA */}
              <div className="mt-10 rounded-2xl bg-gradient-to-r from-primary to-accent p-8 text-center text-primary-foreground">
                <h3 className="mb-2 font-heading text-xl font-bold">Ready to find your perfect investors?</h3>
                <p className="mb-4 text-sm opacity-80">Match with 2,800+ active investors based on your deck profile</p>
                <Button variant="secondary" size="lg" asChild>
                  <a href="/signup">Get Matched Free <ArrowRight className="ml-2 h-4 w-4" /></a>
                </Button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
};

export default DeckReviewPage;
