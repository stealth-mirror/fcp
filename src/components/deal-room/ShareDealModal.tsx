import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Share2, Copy, CheckCircle, Mail, Users, Link2,
} from "lucide-react";
import { Deal } from "@/data/deals";
import { toast } from "sonner";

interface Props {
  deal: Deal | null;
  open: boolean;
  onClose: () => void;
}

const teamMembers = [
  { name: "Alex Patterson", role: "Partner", avatar: "AP" },
  { name: "Maria Kim", role: "Principal", avatar: "MK" },
  { name: "David Liu", role: "Associate", avatar: "DL" },
  { name: "Sarah Chen", role: "Analyst", avatar: "SC" },
];

const ShareDealModal = ({ deal, open, onClose }: Props) => {
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [emailInput, setEmailInput] = useState("");
  const [shared, setShared] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleReset = () => {
    setSelectedMembers([]);
    setEmailInput("");
    setShared(false);
    setLinkCopied(false);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const toggleMember = (name: string) => {
    setSelectedMembers((prev) =>
      prev.includes(name) ? prev.filter((m) => m !== name) : [...prev, name]
    );
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://fundbridge.com/deal/${deal?.id}`);
    setLinkCopied(true);
    toast.success("Link copied to clipboard");
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const handleShare = () => {
    setShared(true);
    toast.success(`Shared with ${selectedMembers.length} team member(s)`);
  };

  if (!deal) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg flex items-center gap-2">
            <Share2 className="h-5 w-5 text-primary" />
            Share {deal.startup}
          </DialogTitle>
        </DialogHeader>

        {!shared ? (
          <div className="space-y-5">
            {/* Copy link */}
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">Share link</p>
              <div className="flex gap-2">
                <Input
                  readOnly
                  value={`https://fundbridge.com/deal/${deal.id}`}
                  className="text-xs bg-secondary/50"
                />
                <Button variant="outline" size="sm" onClick={handleCopyLink}>
                  {linkCopied ? <CheckCircle className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
                </Button>
              </div>
            </div>

            {/* Team members */}
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" /> Share with team
              </p>
              <div className="space-y-1.5">
                {teamMembers.map((member) => (
                  <button
                    key={member.name}
                    onClick={() => toggleMember(member.name)}
                    className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-all ${
                      selectedMembers.includes(member.name)
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold ${
                      selectedMembers.includes(member.name)
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}>
                      {member.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{member.name}</p>
                      <p className="text-[10px] text-muted-foreground">{member.role}</p>
                    </div>
                    {selectedMembers.includes(member.name) && (
                      <CheckCircle className="h-4 w-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Email invite */}
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" /> Share via email
              </p>
              <Input
                placeholder="colleague@fund.com"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="text-sm"
              />
            </div>

            <Button
              className="w-full"
              disabled={selectedMembers.length === 0 && !emailInput}
              onClick={handleShare}
            >
              <Share2 className="mr-1.5 h-3.5 w-3.5" />
              Share{selectedMembers.length > 0 ? ` with ${selectedMembers.length} people` : ""}
            </Button>
          </div>
        ) : (
          <div className="py-4 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 dark:bg-green-950">
              <CheckCircle className="h-7 w-7 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Deal shared successfully!</p>
              <p className="text-xs text-muted-foreground mt-1">
                Your team members will receive a notification with the deal summary.
              </p>
            </div>
            <Button onClick={handleClose}>Done</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ShareDealModal;
