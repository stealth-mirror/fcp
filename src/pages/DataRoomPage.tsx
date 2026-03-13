import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  FolderOpen, Upload, CheckCircle2, FileText, Shield,
  Lock, ArrowRight, AlertCircle, BarChart3, Users,
  DollarSign, Scale, Eye, Clock,
} from "lucide-react";

type DocItem = {
  id: string;
  name: string;
  required: boolean;
  uploaded: boolean;
  category: string;
  description: string;
  icon: React.ElementType;
};

type DataRoomTemplate = {
  id: string;
  name: string;
  stage: string;
  docs: DocItem[];
};

const templates: DataRoomTemplate[] = [
  {
    id: "pre-seed",
    name: "Pre-Seed",
    stage: "Pre-Seed",
    docs: [
      { id: "1", name: "Pitch Deck", required: true, uploaded: false, category: "Core", description: "Your investor-facing presentation", icon: FileText },
      { id: "2", name: "Executive Summary", required: true, uploaded: false, category: "Core", description: "1-2 page company overview", icon: FileText },
      { id: "3", name: "Financial Model", required: false, uploaded: false, category: "Financials", description: "Revenue projections and assumptions", icon: BarChart3 },
      { id: "4", name: "Cap Table", required: true, uploaded: false, category: "Legal", description: "Current ownership breakdown", icon: Users },
      { id: "5", name: "Articles of Incorporation", required: true, uploaded: false, category: "Legal", description: "Certificate of incorporation", icon: Scale },
      { id: "6", name: "Founder Bios", required: false, uploaded: false, category: "Team", description: "Detailed team backgrounds", icon: Users },
      { id: "7", name: "Product Demo / Screenshots", required: false, uploaded: false, category: "Product", description: "Visual product walkthrough", icon: Eye },
    ],
  },
  {
    id: "seed",
    name: "Seed",
    stage: "Seed",
    docs: [
      { id: "s1", name: "Pitch Deck", required: true, uploaded: false, category: "Core", description: "Your investor-facing presentation", icon: FileText },
      { id: "s2", name: "Executive Summary", required: true, uploaded: false, category: "Core", description: "1-2 page company overview", icon: FileText },
      { id: "s3", name: "Financial Model", required: true, uploaded: false, category: "Financials", description: "3-year projections with assumptions", icon: BarChart3 },
      { id: "s4", name: "Bank Statements (3 months)", required: true, uploaded: false, category: "Financials", description: "Recent bank activity", icon: DollarSign },
      { id: "s5", name: "Cap Table", required: true, uploaded: false, category: "Legal", description: "Current ownership breakdown", icon: Users },
      { id: "s6", name: "Articles of Incorporation", required: true, uploaded: false, category: "Legal", description: "Certificate of incorporation", icon: Scale },
      { id: "s7", name: "IP Assignment Agreements", required: true, uploaded: false, category: "Legal", description: "IP owned by the company", icon: Shield },
      { id: "s8", name: "Customer Contracts / LOIs", required: false, uploaded: false, category: "Traction", description: "Signed customer agreements", icon: FileText },
      { id: "s9", name: "Product Demo", required: false, uploaded: false, category: "Product", description: "Video or interactive demo", icon: Eye },
      { id: "s10", name: "Founder Employment Agreements", required: false, uploaded: false, category: "Team", description: "Founder compensation & vesting", icon: Users },
      { id: "s11", name: "Prior Funding Documents", required: false, uploaded: false, category: "Legal", description: "SAFEs, convertible notes, etc.", icon: FileText },
    ],
  },
  {
    id: "series-a",
    name: "Series A",
    stage: "Series A",
    docs: [
      { id: "a1", name: "Pitch Deck", required: true, uploaded: false, category: "Core", description: "Your investor-facing presentation", icon: FileText },
      { id: "a2", name: "Financial Model (5-year)", required: true, uploaded: false, category: "Financials", description: "Detailed projections with scenarios", icon: BarChart3 },
      { id: "a3", name: "Monthly P&L (12 months)", required: true, uploaded: false, category: "Financials", description: "Historical financials", icon: DollarSign },
      { id: "a4", name: "KPI Dashboard", required: true, uploaded: false, category: "Traction", description: "Key metrics and growth data", icon: BarChart3 },
      { id: "a5", name: "Cap Table", required: true, uploaded: false, category: "Legal", description: "Full cap table with all instruments", icon: Users },
      { id: "a6", name: "Corporate Governance Docs", required: true, uploaded: false, category: "Legal", description: "Board minutes, consents, etc.", icon: Scale },
      { id: "a7", name: "IP Portfolio Summary", required: true, uploaded: false, category: "Legal", description: "Patents, trademarks, copyrights", icon: Shield },
      { id: "a8", name: "Employment Agreements", required: true, uploaded: false, category: "Team", description: "Key employee contracts", icon: Users },
      { id: "a9", name: "Customer List & Revenue Breakdown", required: true, uploaded: false, category: "Traction", description: "Top customers and cohort data", icon: FileText },
      { id: "a10", name: "Competitive Analysis", required: false, uploaded: false, category: "Core", description: "Market landscape document", icon: Eye },
      { id: "a11", name: "Tax Returns (2 years)", required: false, uploaded: false, category: "Financials", description: "Federal and state returns", icon: DollarSign },
      { id: "a12", name: "Material Contracts", required: false, uploaded: false, category: "Legal", description: "Vendor, partner agreements", icon: FileText },
      { id: "a13", name: "Insurance Policies", required: false, uploaded: false, category: "Legal", description: "D&O, E&O, general liability", icon: Shield },
    ],
  },
];

const DataRoomPage = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>("seed");
  const [docs, setDocs] = useState<DocItem[]>(templates[1].docs);

  const handleTemplateChange = (templateId: string) => {
    setSelectedTemplate(templateId);
    const template = templates.find((t) => t.id === templateId);
    if (template) setDocs(template.docs);
  };

  const toggleUploaded = (docId: string) => {
    setDocs((prev) => prev.map((d) => (d.id === docId ? { ...d, uploaded: !d.uploaded } : d)));
  };

  const uploadedCount = docs.filter((d) => d.uploaded).length;
  const requiredCount = docs.filter((d) => d.required).length;
  const requiredUploaded = docs.filter((d) => d.required && d.uploaded).length;
  const completionPct = Math.round((uploadedCount / docs.length) * 100);
  const requiredPct = Math.round((requiredUploaded / requiredCount) * 100);

  const categories = [...new Set(docs.map((d) => d.category))];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="gradient-hero py-10 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-3 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground">
            <FolderOpen className="mr-1 h-3 w-3" /> Investor Ready
          </Badge>
          <h1 className="mb-3 font-heading text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
            Data Room Builder
          </h1>
          <p className="mx-auto max-w-2xl text-primary-foreground/80 sm:text-lg">
            Build a professional, investor-ready data room in minutes. Know exactly what documents you need at every stage.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 py-10">
        {/* Template Selector */}
        <Tabs value={selectedTemplate} onValueChange={handleTemplateChange} className="mb-8">
          <TabsList className="grid w-full grid-cols-3">
            {templates.map((t) => (
              <TabsTrigger key={t.id} value={t.id}>{t.name}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Progress Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="py-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Overall Progress</span>
                <span className="text-sm font-bold text-primary">{completionPct}%</span>
              </div>
              <Progress value={completionPct} className="h-2" />
              <div className="mt-1.5 text-[10px] text-muted-foreground">{uploadedCount} of {docs.length} documents</div>
            </CardContent>
          </Card>
          <Card className={requiredPct === 100 ? "border-emerald-500/50" : ""}>
            <CardContent className="py-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Required Docs</span>
                <span className={`text-sm font-bold ${requiredPct === 100 ? "text-emerald-500" : "text-amber-500"}`}>{requiredPct}%</span>
              </div>
              <Progress value={requiredPct} className="h-2" />
              <div className="mt-1.5 text-[10px] text-muted-foreground">{requiredUploaded} of {requiredCount} required</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-3 py-4">
              <Lock className="h-8 w-8 text-primary" />
              <div>
                <div className="text-sm font-bold">Secure & Private</div>
                <div className="text-[10px] text-muted-foreground">End-to-end encryption, access controls, audit logs</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Document Checklist */}
        <div className="space-y-8">
          {categories.map((cat) => {
            const catDocs = docs.filter((d) => d.category === cat);
            const catUploaded = catDocs.filter((d) => d.uploaded).length;
            return (
              <div key={cat}>
                <div className="mb-3 flex items-center gap-2">
                  <h3 className="font-heading text-sm font-bold text-foreground">{cat}</h3>
                  <Badge variant="secondary" className="text-[10px]">{catUploaded}/{catDocs.length}</Badge>
                </div>
                <div className="space-y-2">
                  {catDocs.map((doc, i) => (
                    <motion.div
                      key={doc.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <Card className={`transition-colors ${doc.uploaded ? "border-emerald-500/30 bg-emerald-50/50" : ""}`}>
                        <CardContent className="flex items-center gap-4 py-3">
                          <Checkbox
                            checked={doc.uploaded}
                            onCheckedChange={() => toggleUploaded(doc.id)}
                            className="h-5 w-5"
                          />
                          <doc.icon className={`h-5 w-5 shrink-0 ${doc.uploaded ? "text-emerald-500" : "text-muted-foreground"}`} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className={`text-sm font-medium ${doc.uploaded ? "text-emerald-700 line-through" : "text-foreground"}`}>
                                {doc.name}
                              </span>
                              {doc.required && !doc.uploaded && (
                                <Badge variant="destructive" className="text-[9px] px-1.5 py-0">Required</Badge>
                              )}
                              {doc.uploaded && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                            </div>
                            <p className="text-xs text-muted-foreground">{doc.description}</p>
                          </div>
                          <Button
                            variant={doc.uploaded ? "ghost" : "outline"}
                            size="sm"
                            className="shrink-0 text-xs"
                            onClick={() => {
                              toggleUploaded(doc.id);
                              if (!doc.uploaded) toast.success(`${doc.name} marked as uploaded`);
                            }}
                          >
                            {doc.uploaded ? "Remove" : <><Upload className="mr-1 h-3 w-3" /> Upload</>}
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-primary to-accent p-8 text-center text-primary-foreground">
          <FolderOpen className="mx-auto mb-3 h-10 w-10" />
          <h3 className="mb-2 font-heading text-xl font-bold">Create your secure data room</h3>
          <p className="mb-4 text-sm opacity-80">Share with investors via secure links, track who views what, and get real-time analytics — all free</p>
          <Button variant="secondary" size="lg" asChild>
            <a href="/signup">Create Data Room <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DataRoomPage;
