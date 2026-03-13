import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Kanban, Plus, Search, GripVertical, Mail, Phone,
  Calendar, MoreHorizontal, ArrowRight, Users, Target,
  CheckCircle2, Clock, XCircle, DollarSign,
} from "lucide-react";

type Contact = {
  id: string;
  name: string;
  firm: string;
  initials: string;
  email: string;
  stage: string;
  lastContact: string;
  notes: string;
  checkSize: string;
  color: string;
};

const initialContacts: Contact[] = [
  { id: "1", name: "Sarah Chen", firm: "Sequoia Capital", initials: "SC", email: "sarah@sequoia.com", stage: "contacted", lastContact: "2 days ago", notes: "Interested in AI thesis", checkSize: "$500K-$2M", color: "bg-blue-500" },
  { id: "2", name: "Marcus Johnson", firm: "a16z", initials: "MJ", email: "marcus@a16z.com", stage: "meeting", lastContact: "Yesterday", notes: "Scheduled for Tuesday", checkSize: "$1M-$5M", color: "bg-emerald-500" },
  { id: "3", name: "Lisa Park", firm: "Greylock", initials: "LP", email: "lisa@greylock.com", stage: "contacted", lastContact: "5 days ago", notes: "Follow up on market sizing", checkSize: "$250K-$1M", color: "bg-purple-500" },
  { id: "4", name: "David Kim", firm: "Founders Fund", initials: "DK", email: "david@ff.com", stage: "due_diligence", lastContact: "Today", notes: "Reviewing financials", checkSize: "$2M-$10M", color: "bg-amber-500" },
  { id: "5", name: "Emily Torres", firm: "Lightspeed", initials: "ET", email: "emily@lsvp.com", stage: "term_sheet", lastContact: "Today", notes: "Term sheet received!", checkSize: "$1M-$3M", color: "bg-pink-500" },
  { id: "6", name: "James Wright", firm: "Index Ventures", initials: "JW", email: "james@indexventures.com", stage: "meeting", lastContact: "3 days ago", notes: "Partner meeting scheduled", checkSize: "$500K-$2M", color: "bg-cyan-500" },
  { id: "7", name: "Anna Lee", firm: "Accel", initials: "AL", email: "anna@accel.com", stage: "passed", lastContact: "1 week ago", notes: "Not investing in this sector right now", checkSize: "$1M-$5M", color: "bg-red-400" },
  { id: "8", name: "Robert Chen", firm: "NEA", initials: "RC", email: "robert@nea.com", stage: "contacted", lastContact: "4 days ago", notes: "Warm intro from John", checkSize: "$500K-$3M", color: "bg-indigo-500" },
];

const stages = [
  { id: "contacted", label: "Contacted", icon: Mail, color: "border-blue-500/30 bg-blue-50" },
  { id: "meeting", label: "Meeting Set", icon: Calendar, color: "border-amber-500/30 bg-amber-50" },
  { id: "due_diligence", label: "Due Diligence", icon: Target, color: "border-purple-500/30 bg-purple-50" },
  { id: "term_sheet", label: "Term Sheet", icon: CheckCircle2, color: "border-emerald-500/30 bg-emerald-50" },
  { id: "passed", label: "Passed", icon: XCircle, color: "border-muted-foreground/20 bg-muted" },
];

const FundraisingCRMPage = () => {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [searchQuery, setSearchQuery] = useState("");
  const [draggedContact, setDraggedContact] = useState<string | null>(null);

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.firm.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getContactsByStage = (stageId: string) =>
    filteredContacts.filter((c) => c.stage === stageId);

  const handleDragStart = (contactId: string) => setDraggedContact(contactId);

  const handleDrop = (stageId: string) => {
    if (!draggedContact) return;
    setContacts((prev) =>
      prev.map((c) => (c.id === draggedContact ? { ...c, stage: stageId } : c))
    );
    const contact = contacts.find((c) => c.id === draggedContact);
    const stage = stages.find((s) => s.id === stageId);
    if (contact && stage) {
      toast.success(`Moved ${contact.name} to ${stage.label}`);
    }
    setDraggedContact(null);
  };

  const totalCommitted = contacts
    .filter((c) => c.stage === "term_sheet")
    .length;

  const stats = [
    { label: "Total Pipeline", value: contacts.length, icon: Users, color: "text-primary" },
    { label: "In Meetings", value: getContactsByStage("meeting").length, icon: Calendar, color: "text-amber-500" },
    { label: "Due Diligence", value: getContactsByStage("due_diligence").length, icon: Target, color: "text-purple-500" },
    { label: "Term Sheets", value: totalCommitted, icon: DollarSign, color: "text-emerald-500" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="gradient-hero py-10 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-3 border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground">
            <Kanban className="mr-1 h-3 w-3" /> Pipeline Tracker
          </Badge>
          <h1 className="mb-3 font-heading text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
            Fundraising CRM
          </h1>
          <p className="mx-auto max-w-2xl text-primary-foreground/80 sm:text-lg">
            Track every investor conversation from first contact to term sheet. Never drop the ball on a follow-up.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="flex items-center gap-3 py-4">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search + Add */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search investors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="hero" size="sm" onClick={() => toast.info("Sign up to add investors to your pipeline")}>
            <Plus className="mr-1.5 h-4 w-4" /> Add Investor
          </Button>
        </div>

        {/* Kanban Board */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {stages.map((stage) => {
            const stageContacts = getContactsByStage(stage.id);
            return (
              <div
                key={stage.id}
                className="min-w-[280px] flex-1"
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(stage.id)}
              >
                <div className={`mb-3 flex items-center gap-2 rounded-lg border p-3 ${stage.color}`}>
                  <stage.icon className="h-4 w-4" />
                  <span className="text-sm font-bold">{stage.label}</span>
                  <Badge variant="secondary" className="ml-auto text-xs">{stageContacts.length}</Badge>
                </div>

                <div className="space-y-3">
                  {stageContacts.map((contact, i) => (
                    <motion.div
                      key={contact.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      draggable
                      onDragStart={() => handleDragStart(contact.id)}
                    >
                      <Card className="cursor-grab transition-shadow hover:shadow-md active:cursor-grabbing">
                        <CardContent className="p-4">
                          <div className="mb-3 flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                              <AvatarFallback className={`${contact.color} text-xs text-white`}>
                                {contact.initials}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="truncate text-sm font-bold text-foreground">{contact.name}</div>
                              <div className="truncate text-xs text-muted-foreground">{contact.firm}</div>
                            </div>
                            <GripVertical className="h-4 w-4 shrink-0 text-muted-foreground/50" />
                          </div>
                          <div className="mb-2 text-xs text-muted-foreground">{contact.notes}</div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                              <Clock className="h-3 w-3" /> {contact.lastContact}
                            </div>
                            <Badge variant="outline" className="text-[10px]">{contact.checkSize}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}

                  {stageContacts.length === 0 && (
                    <div className="rounded-lg border-2 border-dashed border-border p-6 text-center text-xs text-muted-foreground">
                      Drop investors here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 rounded-2xl bg-gradient-to-r from-primary to-accent p-8 text-center text-primary-foreground">
          <h3 className="mb-2 font-heading text-xl font-bold">Manage your full raise pipeline</h3>
          <p className="mb-4 text-sm opacity-80">Email tracking, auto follow-ups, and real-time collaboration — all free</p>
          <Button variant="secondary" size="lg" asChild>
            <a href="/signup">Start Free <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FundraisingCRMPage;
