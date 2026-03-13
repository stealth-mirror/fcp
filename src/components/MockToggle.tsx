import { useMockAuth } from "@/contexts/MockAuthContext";
import { FlaskConical } from "lucide-react";

const MockToggle = () => {
  const { isMockMode, toggleMockMode, mockUser } = useMockAuth();

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex items-center gap-2">
      {isMockMode && (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/90 px-3 py-1.5 text-xs font-medium text-emerald-300 shadow-lg backdrop-blur-sm">
          Mock: <span className="font-bold">{mockUser?.name}</span> ({mockUser?.email})
        </div>
      )}
      <button
        onClick={toggleMockMode}
        className={`flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-all hover:scale-110 ${
          isMockMode
            ? "bg-emerald-500 text-white ring-2 ring-emerald-400/50 ring-offset-2 ring-offset-background"
            : "bg-muted text-muted-foreground hover:bg-accent"
        }`}
        title={isMockMode ? "Disable mock mode" : "Enable mock mode"}
      >
        <FlaskConical className="h-5 w-5" />
      </button>
    </div>
  );
};

export default MockToggle;
