/**
 * DEV-ONLY: Mock admin panel for testing signup flows.
 * DO NOT export to GitHub / production.
 */
import { useState } from "react";
import { ChevronDown, ChevronUp, Zap } from "lucide-react";

interface MockPanelProps {
  onFillFounderStep1: () => void;
  onFillFounderStep2: () => void;
  onFillInvestorStep3: () => void;
  onJumpToRole: (role: "founder" | "investor" | "advisor") => void;
  onJumpToFounderStep: (step: 1 | 2 | 3) => void;
  onJumpToInvestorStep: (step: 1 | 2 | 3 | 4) => void;
  onReset: () => void;
  currentRole: string | null;
  currentFounderStep: number;
  currentInvestorStep: number;
}

const DevMockPanel = ({
  onFillFounderStep1,
  onFillFounderStep2,
  onFillInvestorStep3,
  onJumpToRole,
  onJumpToFounderStep,
  onJumpToInvestorStep,
  onReset,
  currentRole,
  currentFounderStep,
  currentInvestorStep,
}: MockPanelProps) => {
  const [collapsed, setCollapsed] = useState(false);

  if (!import.meta.env.DEV) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[9999] w-72 rounded-xl border-2 border-amber-500/50 bg-amber-50 dark:bg-amber-950/90 shadow-2xl text-xs">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex w-full items-center justify-between px-3 py-2 font-bold text-amber-800 dark:text-amber-200"
      >
        <span className="flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5" />
          Mock Admin Panel
        </span>
        {collapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
      </button>

      {!collapsed && (
        <div className="border-t border-amber-300 dark:border-amber-700 px-3 py-2.5 space-y-2.5">
          <div className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">
            Role: <span className="font-bold">{currentRole || "none"}</span>
            {currentRole === "founder" && <> | Step: <span className="font-bold">{currentFounderStep}</span></>}
            {currentRole === "investor" && <> | Step: <span className="font-bold">{currentInvestorStep}</span></>}
          </div>

          <div>
            <p className="font-semibold text-amber-700 dark:text-amber-300 mb-1">Jump to role:</p>
            <div className="flex gap-1">
              {(["founder", "investor", "advisor"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => onJumpToRole(r)}
                  className={`rounded px-2 py-1 font-medium transition-colors ${
                    currentRole === r
                      ? "bg-amber-500 text-white"
                      : "bg-amber-200 dark:bg-amber-800 text-amber-800 dark:text-amber-200 hover:bg-amber-300"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {currentRole === "founder" && (
            <div>
              <p className="font-semibold text-amber-700 dark:text-amber-300 mb-1">Founder steps:</p>
              <div className="flex gap-1 mb-1.5">
                {[1, 2, 3].map((s) => (
                  <button
                    key={s}
                    onClick={() => onJumpToFounderStep(s as 1 | 2 | 3)}
                    className={`rounded px-2 py-1 font-medium ${
                      currentFounderStep === s
                        ? "bg-amber-500 text-white"
                        : "bg-amber-200 dark:bg-amber-800 text-amber-800 dark:text-amber-200 hover:bg-amber-300"
                    }`}
                  >
                    Step {s}
                  </button>
                ))}
              </div>
              <div className="flex gap-1">
                <button onClick={onFillFounderStep1} className="rounded bg-green-200 dark:bg-green-800 px-2 py-1 text-green-800 dark:text-green-200 hover:bg-green-300 font-medium">
                  Fill Step 1
                </button>
                <button onClick={onFillFounderStep2} className="rounded bg-green-200 dark:bg-green-800 px-2 py-1 text-green-800 dark:text-green-200 hover:bg-green-300 font-medium">
                  Fill Step 2
                </button>
              </div>
            </div>
          )}

          {currentRole === "investor" && (
            <div>
              <p className="font-semibold text-amber-700 dark:text-amber-300 mb-1">Investor steps:</p>
              <div className="flex gap-1 mb-1.5">
                {[1, 2, 3, 4].map((s) => (
                  <button
                    key={s}
                    onClick={() => onJumpToInvestorStep(s as 1 | 2 | 3 | 4)}
                    className={`rounded px-2 py-1 font-medium ${
                      currentInvestorStep === s
                        ? "bg-amber-500 text-white"
                        : "bg-amber-200 dark:bg-amber-800 text-amber-800 dark:text-amber-200 hover:bg-amber-300"
                    }`}
                  >
                    Step {s}
                  </button>
                ))}
              </div>
              <button onClick={onFillInvestorStep3} className="rounded bg-green-200 dark:bg-green-800 px-2 py-1 text-green-800 dark:text-green-200 hover:bg-green-300 font-medium">
                Fill Profile
              </button>
            </div>
          )}

          <button
            onClick={onReset}
            className="w-full rounded bg-red-200 dark:bg-red-800 px-2 py-1 text-red-800 dark:text-red-200 hover:bg-red-300 font-medium"
          >
            Reset All
          </button>
        </div>
      )}
    </div>
  );
};

export default DevMockPanel;
