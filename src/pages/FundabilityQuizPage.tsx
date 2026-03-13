import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, CheckCircle, AlertTriangle, XCircle, BarChart3, Target, Users, TrendingUp, DollarSign, Lightbulb } from "lucide-react";

type Question = {
  id: string;
  category: string;
  icon: React.ElementType;
  question: string;
  options: { label: string; score: number }[];
};

const questions: Question[] = [
  {
    id: "stage",
    category: "Stage",
    icon: Target,
    question: "What stage is your startup at?",
    options: [
      { label: "Just an idea — no product yet", score: 1 },
      { label: "MVP / prototype built", score: 2 },
      { label: "Launched with early users", score: 3 },
      { label: "Generating revenue", score: 4 },
      { label: "Scaling with proven unit economics", score: 5 },
    ],
  },
  {
    id: "team",
    category: "Team",
    icon: Users,
    question: "How strong is your founding team?",
    options: [
      { label: "Solo founder, no relevant experience", score: 1 },
      { label: "Solo founder with domain expertise", score: 2 },
      { label: "2+ co-founders, some relevant experience", score: 3 },
      { label: "2+ co-founders with strong domain expertise", score: 4 },
      { label: "Serial founders with exits or deep expertise", score: 5 },
    ],
  },
  {
    id: "market",
    category: "Market",
    icon: TrendingUp,
    question: "How large is your target market?",
    options: [
      { label: "Niche market, under $100M TAM", score: 1 },
      { label: "$100M – $500M TAM", score: 2 },
      { label: "$500M – $1B TAM", score: 3 },
      { label: "$1B – $10B TAM", score: 4 },
      { label: "$10B+ TAM with clear path to capture", score: 5 },
    ],
  },
  {
    id: "traction",
    category: "Traction",
    icon: BarChart3,
    question: "What does your traction look like?",
    options: [
      { label: "No users yet", score: 1 },
      { label: "Some sign-ups / waitlist interest", score: 2 },
      { label: "Active users with engagement but no revenue", score: 3 },
      { label: "Paying customers, early revenue", score: 4 },
      { label: "Strong MoM growth in revenue / users", score: 5 },
    ],
  },
  {
    id: "differentiation",
    category: "Moat",
    icon: Lightbulb,
    question: "What's your competitive advantage?",
    options: [
      { label: "No clear differentiation yet", score: 1 },
      { label: "Unique approach but easily replicable", score: 2 },
      { label: "Strong brand or first-mover advantage", score: 3 },
      { label: "Proprietary technology or data", score: 4 },
      { label: "Network effects, patents, or deep tech moat", score: 5 },
    ],
  },
  {
    id: "fundraising",
    category: "Fundraising",
    icon: DollarSign,
    question: "How prepared are you for fundraising?",
    options: [
      { label: "No pitch deck or financials", score: 1 },
      { label: "Basic pitch deck, no financial model", score: 2 },
      { label: "Pitch deck + financial projections", score: 3 },
      { label: "Polished deck + data room + clear ask", score: 4 },
      { label: "Investor-ready with warm intros lined up", score: 5 },
    ],
  },
];

const getScoreResult = (score: number) => {
  const pct = Math.round((score / 30) * 100);
  if (pct >= 80) return { label: "Highly Fundable", color: "text-green-600", bg: "bg-green-50", border: "border-green-200", icon: CheckCircle, description: "Your startup is in excellent shape to raise. You have strong fundamentals across the board." };
  if (pct >= 60) return { label: "Fundable", color: "text-primary", bg: "bg-blue-50", border: "border-blue-200", icon: CheckCircle, description: "You're in a solid position. A few improvements could significantly boost your chances." };
  if (pct >= 40) return { label: "Needs Work", color: "text-yellow-600", bg: "bg-yellow-50", border: "border-yellow-200", icon: AlertTriangle, description: "Some areas need strengthening before you'll be competitive with top investors." };
  return { label: "Not Ready Yet", color: "text-destructive", bg: "bg-red-50", border: "border-red-200", icon: XCircle, description: "Focus on building your product and traction before approaching investors." };
};

const getRecommendations = (answers: Record<string, number>) => {
  const recs: string[] = [];
  if ((answers.stage ?? 0) <= 2) recs.push("Focus on building your MVP and getting early users before raising.");
  if ((answers.team ?? 0) <= 2) recs.push("Consider finding a co-founder with complementary skills.");
  if ((answers.market ?? 0) <= 2) recs.push("Refine your market sizing — investors want to see a large addressable market.");
  if ((answers.traction ?? 0) <= 2) recs.push("Prioritize getting users and early traction to de-risk for investors.");
  if ((answers.differentiation ?? 0) <= 2) recs.push("Develop a clearer competitive moat — what makes you hard to copy?");
  if ((answers.fundraising ?? 0) <= 2) recs.push("Prepare a polished pitch deck and financial model before reaching out.");
  if (recs.length === 0) recs.push("You're in great shape! Focus on finding the right investor match on FundBridge.");
  return recs;
};

const FundabilityQuizPage = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (score: number) => {
    const q = questions[currentQ];
    const updated = { ...answers, [q.id]: score };
    setAnswers(updated);

    if (currentQ < questions.length - 1) {
      setTimeout(() => setCurrentQ(currentQ + 1), 300);
    } else {
      setTimeout(() => setCompleted(true), 300);
    }
  };

  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
  const result = getScoreResult(totalScore);
  const pct = Math.round((totalScore / 30) * 100);
  const recommendations = getRecommendations(answers);

  const restart = () => {
    setCurrentQ(0);
    setAnswers({});
    setCompleted(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12 md:py-20">
        {!completed ? (
          <div className="mx-auto max-w-2xl">
            {/* Progress */}
            <div className="mb-8">
              <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
                <span>Question {currentQ + 1} of {questions.length}</span>
                <span>{Math.round(((currentQ) / questions.length) * 100)}% complete</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQ) / questions.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                {(() => {
                  const q = questions[currentQ];
                  const Icon = q.icon;
                  return (
                    <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
                      <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-primary">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium text-muted-foreground">{q.category}</span>
                      </div>

                      <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">{q.question}</h2>

                      <div className="space-y-3">
                        {q.options.map((opt, i) => (
                          <button
                            key={i}
                            onClick={() => handleAnswer(opt.score)}
                            className={`w-full rounded-xl border p-4 text-left text-sm transition-all hover:border-primary hover:bg-blue-50 ${
                              answers[q.id] === opt.score
                                ? "border-primary bg-blue-50 font-medium text-primary"
                                : "border-border text-foreground"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      {currentQ > 0 && (
                        <button
                          onClick={() => setCurrentQ(currentQ - 1)}
                          className="mt-4 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                        >
                          <ArrowLeft className="h-4 w-4" /> Previous
                        </button>
                      )}
                    </div>
                  );
                })()}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-2xl"
          >
            <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
              <div className="mb-8 text-center">
                <h1 className="mb-2 font-heading text-3xl font-bold text-foreground">Your Fundability Score</h1>
                <p className="text-muted-foreground">Based on 6 key dimensions that investors evaluate</p>
              </div>

              {/* Score circle */}
              <div className="mb-8 flex flex-col items-center">
                <div className={`relative flex h-40 w-40 items-center justify-center rounded-full border-4 ${result.border} ${result.bg}`}>
                  <div className="text-center">
                    <span className={`font-heading text-5xl font-bold ${result.color}`}>{pct}</span>
                    <span className={`block text-sm font-medium ${result.color}`}>/100</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <result.icon className={`h-5 w-5 ${result.color}`} />
                  <span className={`font-heading text-xl font-bold ${result.color}`}>{result.label}</span>
                </div>
                <p className="mt-2 max-w-md text-center text-sm text-muted-foreground">{result.description}</p>
              </div>

              {/* Category breakdown */}
              <div className="mb-8 space-y-3">
                <h3 className="font-heading text-lg font-semibold text-foreground">Score Breakdown</h3>
                {questions.map((q) => {
                  const score = answers[q.id] ?? 0;
                  const barPct = (score / 5) * 100;
                  return (
                    <div key={q.id} className="flex items-center gap-3">
                      <span className="w-28 text-sm text-muted-foreground">{q.category}</span>
                      <div className="flex-1">
                        <div className="h-3 w-full overflow-hidden rounded-full bg-secondary">
                          <motion.div
                            className={`h-full rounded-full ${barPct >= 80 ? 'bg-green-500' : barPct >= 60 ? 'bg-primary' : barPct >= 40 ? 'bg-yellow-500' : 'bg-destructive'}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${barPct}%` }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                          />
                        </div>
                      </div>
                      <span className="w-8 text-right text-sm font-semibold text-foreground">{score}/5</span>
                    </div>
                  );
                })}
              </div>

              {/* Recommendations */}
              <div className="mb-8 rounded-xl border border-border bg-secondary/30 p-6">
                <h3 className="mb-3 font-heading text-lg font-semibold text-foreground">💡 Recommendations</h3>
                <ul className="space-y-2">
                  {recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button variant="hero" className="flex-1" asChild>
                  <Link to="/investors">Find matching investors <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
                <Button variant="outline" onClick={restart} className="flex-1">
                  Retake quiz
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default FundabilityQuizPage;
