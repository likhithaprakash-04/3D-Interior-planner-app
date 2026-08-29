import React from 'react';
import {
  ShieldAlert,
  Wallet,
  ArrowRight,
  Check,
  Sparkles,
  TrendingDown,
  X,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SwapItem {
  id: string;
  category: string;
  currentName: string;
  currentCost: number;
  suggestedName: string;
  suggestedCost: number;
  savings: number;
  visualImpact: string;
  brand: string;
}

interface AIBudgetGuardianModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCost: number;
  budgetLimit: number;
  onApplySwap: (swap: SwapItem) => void;
  onApplyAllSwaps?: (swaps: SwapItem[]) => void;
}

export const AIBudgetGuardianModal: React.FC<AIBudgetGuardianModalProps> = ({
  isOpen,
  onClose,
  currentCost,
  budgetLimit,
  onApplySwap,
  onApplyAllSwaps,
}) => {
  if (!isOpen) return null;

  const excess = currentCost - budgetLimit;
  const isOverBudget = excess > 0;

  const suggestedSwaps: SwapItem[] = [
    {
      id: 'swap-1',
      category: 'Living & Foyer Flooring',
      currentName: 'Imported Botticino Italian Marble (18mm)',
      currentCost: 285000,
      suggestedName: '800×1600mm High-Gloss Glazed Vitrified Tiles (Kajaria Eterno)',
      suggestedCost: 195000,
      savings: 90000,
      visualImpact: '99% visual match to Italian marble with zero porosity, zero staining & pre-polished mirror luster.',
      brand: 'Kajaria Vitrified (BIS IS 15622)',
    },
    {
      id: 'swap-2',
      category: 'Master Bedroom Wall Finish',
      currentName: 'High-Gloss PU Polish with Fluted Louvers',
      currentCost: 85000,
      suggestedName: 'Asian Paints Royale Luxury Matte Emulsion with MDF Louver Accent',
      suggestedCost: 48000,
      savings: 37000,
      visualImpact: 'Maintains identical architectural flute texture while reducing labor cost by 45%.',
      brand: 'Asian Paints Royale Luxury (Teflon Coated)',
    },
    {
      id: 'swap-3',
      category: 'Sanitaryware & Fixtures',
      currentName: 'Hansgrohe Thermostatic Concealed Diverters',
      currentCost: 95000,
      suggestedName: 'Jaquar Artize Fluted Concealed Mixer Series (Rose Gold / Chrome)',
      suggestedCost: 58000,
      savings: 37000,
      visualImpact: '10-Year Indian on-site warranty, identical ceramic cartridge smoothness and water-saving aerator.',
      brand: 'Jaquar Luxury CP (IS 8931 Certified)',
    },
  ];

  const totalPotentialSavings = suggestedSwaps.reduce((acc, s) => acc + s.savings, 0);

  const handleApplySingle = (swap: SwapItem) => {
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#059669', '#D4AF37', '#6B4226'],
    });
    onApplySwap(swap);
  };

  const handleApplyAll = () => {
    confetti({
      particleCount: 60,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#059669', '#D4AF37', '#6B4226'],
    });
    if (onApplyAllSwaps) {
      onApplyAllSwaps(suggestedSwaps);
    } else {
      suggestedSwaps.forEach((s) => onApplySwap(s));
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#FAF8F5] text-[#3D2314] rounded-3xl sm:rounded-[36px] shadow-2xl border border-[#EDE0D0] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#EDE0D0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-900 shrink-0 shadow-2xs">
              <ShieldAlert size={20} className="text-amber-800" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg sm:text-2xl font-bold text-[#3D2314]">
                  AI Budget Guardian
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-bold">
                  Smart Cost Optimization
                </span>
              </div>
              <p className="text-xs text-[#8B5E3C] hidden sm:block">
                Value-engineering recommendations: Keep the exact same designer aesthetic while reducing procurement bills.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#8B5E3C] hover:bg-[#EDE0D0] hover:text-[#3D2314] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Status Bar */}
        <div className="p-4 sm:p-5 bg-[#F5EFE6] border-b border-[#EDE0D0] grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white p-3 rounded-2xl border border-[#D9C5B2] shadow-2xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B5E3C]">Current Est. Cost</span>
            <div className="text-base sm:text-lg font-serif font-bold text-[#3D2314]">
              ₹{(currentCost / 100000).toFixed(2)} Lakhs
            </div>
          </div>

          <div className="bg-white p-3 rounded-2xl border border-[#D9C5B2] shadow-2xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B5E3C]">Wallet Target</span>
            <div className="text-base sm:text-lg font-serif font-bold text-[#6B4226]">
              ₹{(budgetLimit / 100000).toFixed(2)} Lakhs
            </div>
          </div>

          <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 shadow-2xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
              Potential Savings
            </span>
            <div className="text-base sm:text-lg font-serif font-bold text-emerald-800 flex items-center gap-1">
              <TrendingDown size={18} />
              <span>₹{(totalPotentialSavings / 100000).toFixed(2)} Lakhs</span>
            </div>
          </div>
        </div>

        {/* Swaps List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C]">
            Recommended 1-to-1 Material & Fixture Swaps
          </div>

          {suggestedSwaps.map((swap) => (
            <div
              key={swap.id}
              className="p-4 rounded-2xl bg-white border border-[#D9C5B2] shadow-xs space-y-3 hover:border-[#6B4226] transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE0D0] pb-2.5">
                <span className="font-bold text-xs text-[#8B5E3C] uppercase tracking-wider">
                  {swap.category}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                  Save ₹{(swap.savings / 1000).toFixed(0)}k
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Current */}
                <div className="p-2.5 rounded-xl bg-red-50/50 border border-red-200/60 space-y-1">
                  <div className="text-[10px] font-bold uppercase text-red-800">Current Premium Selection</div>
                  <div className="font-semibold text-[#3D2314]">{swap.currentName}</div>
                  <div className="font-mono text-xs font-bold text-red-900">₹{(swap.currentCost / 1000).toFixed(0)},000</div>
                </div>

                {/* Suggested */}
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                  <div className="text-[10px] font-bold uppercase text-emerald-900 flex items-center gap-1">
                    <Sparkles size={11} className="text-emerald-700" /> AI Value-Engineered Swap
                  </div>
                  <div className="font-semibold text-emerald-950">{swap.suggestedName}</div>
                  <div className="font-mono text-xs font-bold text-emerald-800">
                    ₹{(swap.suggestedCost / 1000).toFixed(0)},000
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-[#6B5E54] bg-[#FAF8F5] p-2.5 rounded-xl border border-[#EDE0D0]">
                💡 <span className="font-semibold text-[#3D2314]">Architect's Note:</span> {swap.visualImpact} ({swap.brand})
              </p>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleApplySingle(swap)}
                  className="px-4 py-1.5 rounded-xl bg-[#6B4226] hover:bg-[#543319] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Check size={13} />
                  <span>Apply This Swap (-₹{(swap.savings / 1000).toFixed(0)}k)</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-[#EDE0D0] bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-[#6B5E54]">
            Swaps auto-update the 3D interior materials and the project procurement bill.
          </span>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#D9C5B2] text-xs font-bold text-[#6B5E54] hover:bg-[#EDE0D0] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={handleApplyAll}
              className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles size={15} />
              <span>Apply All 3 Swaps (Save ₹{(totalPotentialSavings / 100000).toFixed(2)}L)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
