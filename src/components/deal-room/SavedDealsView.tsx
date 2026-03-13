import { Deal } from "@/data/deals";
import DealCard from "./DealCard";
import { Bookmark } from "lucide-react";

interface Props {
  deals: Deal[];
  onDealClick: (deal: Deal) => void;
  onToggleSave: (id: string) => void;
  onExpressInterest: (deal: Deal) => void;
  onViewDeck: (deal: Deal) => void;
}

const SavedDealsView = ({ deals, onDealClick, onToggleSave, onExpressInterest, onViewDeck }: Props) => {
  const saved = deals.filter((d) => d.saved);

  if (saved.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
          <Bookmark className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">No saved deals yet</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Click the bookmark icon on any deal to save it for quick access later.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {saved.map((deal, i) => (
        <DealCard key={deal.id} deal={deal} index={i} onDealClick={onDealClick} onToggleSave={onToggleSave} onExpressInterest={onExpressInterest} onViewDeck={onViewDeck} />
      ))}
    </div>
  );
};

export default SavedDealsView;
