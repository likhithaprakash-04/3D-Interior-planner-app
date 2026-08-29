import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Layers,
  ArrowRight,
  Download,
  Eye,
  CheckCircle2,
  Sliders,
  Compass,
  Palette,
  FileText,
  Clock,
  Flame,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SMALL_DESIGN_OPTIONS } from '../data/subscriptionData';
import { SmallDesignOption, UserSubscriptionState, ActiveTab } from '../types';

interface SmallDesignTrialHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  subscription: UserSubscriptionState;
  onUpdateSubscription: (sub: UserSubscriptionState) => void;
  onNavigateTab: (tab: ActiveTab) => void;
  onSelectDesign?: (design: SmallDesignOption) => void;
}

export const SmallDesignTrialHubModal: React.FC<SmallDesignTrialHubModalProps> = ({
  isOpen,
  onClose,
  subscription,
  onUpdateSubscription,
  onNavigateTab,
  onSelectDesign,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeDesign, setActiveDesign] = useState<SmallDesignOption>(SMALL_DESIGN_OPTIONS[0]);
  const [appliedNotification, setAppliedNotification] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'All Small Designs' },
    { id: 'floorplan', label: '1 & 2 BHK Layouts' },
    { id: 'interior', label: 'Living & Kitchen' },
    { id: 'vastu', label: 'Mandir & Vastu' },
    { id: 'balcony', label: 'Balcony & Utility' },
  ];

  const filteredDesigns =
    selectedCategory === 'all'
      ? SMALL_DESIGN_OPTIONS
      : SMALL_DESIGN_OPTIONS.filter((d) => d.category === selectedCategory);

  const handleApplyDesign = (design: SmallDesignOption) => {
    setActiveDesign(design);

    // Increment used trial count if in free trial
    if (
      subscription.tier === 'free_trial' &&
      subscription.trialSmallDesignsUsed < subscription.trialSmallDesignsQuota
    ) {
      onUpdateSubscription({
        ...subscription,
        trialSmallDesignsUsed: subscription.trialSmallDesignsUsed + 1,
      });
    }

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#D4AF37', '#6B4226', '#10B981'],
    });

    setAppliedNotification(`Applied "${design.title}" to your active 3D Studio!`);
    setTimeout(() => setAppliedNotification(null), 3000);

    if (onSelectDesign) {
      onSelectDesign(design);
    }

    // Redirect to corresponding tab
    if (design.category === 'floorplan') {
      setTimeout(() => {
        onNavigateTab('floorplans');
        onClose();
      }, 700);
    } else if (design.category === 'interior' || design.category === 'balcony') {
      setTimeout(() => {
        onNavigateTab('interior');
        onClose();
      }, 700);
    } else if (design.category === 'vastu') {
      setTimeout(() => {
        onNavigateTab('vastu');
        onClose();
      }, 700);
    }
  };

  const handleDownloadBlueprint = (design: SmallDesignOption) => {
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.6 },
    });
    alert(`Downloading Free Trial Blueprint PDF for ${design.title} with complete dimensions and material schedule.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="bg-[#FAF7F2] w-full max-w-5xl rounded-3xl border border-[#D9C5B2] shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]">
        {/* Header */}
        <div className="bg-[#502C12] p-5 sm:p-6 text-white flex items-center justify-between relative border-b border-[#6B4226]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/30 text-[#F5EFE6] text-xs font-bold mb-1.5">
              <Sparkles size={13} className="text-[#D4AF37]" />
              <span>Small Design Options • 14-Day Free Trial Hub</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
              Free Trial Small Design Library
            </h2>
            <p className="text-xs text-stone-200 mt-0.5">
              Tested compact architectural presets for 1 BHK, 2 BHK, modular kitchens, and Vastu niches.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Applied banner */}
        {appliedNotification && (
          <div className="bg-emerald-700 text-white px-6 py-2.5 flex items-center gap-2 text-xs font-bold animate-fade-in">
            <CheckCircle2 size={16} />
            <span>{appliedNotification}</span>
          </div>
        )}

        {/* Quota & Category Filter Bar */}
        <div className="p-4 bg-white border-b border-[#D9C5B2] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === c.id
                    ? 'bg-[#6B4226] text-white shadow-xs'
                    : 'bg-[#EDE0D0] text-[#4A3121] hover:bg-[#D9C5B2]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-[#4A3121] bg-[#FAF7F2] px-3 py-1.5 rounded-xl border border-[#D9C5B2]">
            <Flame size={14} className="text-[#D4AF37]" />
            <span>
              {subscription.tier === 'free_trial'
                ? `Free Credits: ${subscription.trialSmallDesignsQuota - subscription.trialSmallDesignsUsed} / ${subscription.trialSmallDesignsQuota} Left`
                : 'Unlimited Pro Credits Active'}
            </span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 bg-[#FAF7F2] space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Design Selection Grid */}
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C]">
                Select Small Design Concept ({filteredDesigns.length} available in Free Trial)
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {filteredDesigns.map((design) => {
                  const isSelected = activeDesign.id === design.id;
                  return (
                    <div
                      key={design.id}
                      onClick={() => setActiveDesign(design)}
                      className={`rounded-2xl border overflow-hidden cursor-pointer transition-all bg-white flex flex-col justify-between ${
                        isSelected
                          ? 'border-2 border-[#6B4226] shadow-md ring-2 ring-[#6B4226]/15'
                          : 'border-[#D9C5B2] hover:border-[#8B5E3C] shadow-xs'
                      }`}
                    >
                      <div className="relative h-32 overflow-hidden bg-stone-100">
                        <img
                          src={design.renderImageUrl}
                          alt={design.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2">
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-[#6B4226] text-white">
                            {design.tag}
                          </span>
                        </div>
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                            <Check size={12} />
                          </div>
                        )}
                      </div>

                      <div className="p-3">
                        <div className="text-[9.5px] uppercase font-bold text-[#8B5E3C]">{design.roomType}</div>
                        <h4 className="font-bold text-xs text-[#4A3121] mt-0.5 line-clamp-1">{design.title}</h4>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#D9C5B2]/60">
                          <span className="text-[10px] text-[#8B5E3C]">{design.sqFtRange}</span>
                          <span className="text-xs font-extrabold text-[#6B4226]">{design.estimatedCostINR}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Design Deep Dive & 1-Click Apply */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#D9C5B2] p-5 shadow-sm flex flex-col justify-between space-y-4">
              <div>
                <div className="relative h-48 rounded-2xl overflow-hidden mb-3 bg-stone-100">
                  <img
                    src={activeDesign.renderImageUrl}
                    alt={activeDesign.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-xs text-white text-xs font-bold flex items-center gap-1.5">
                    <Sparkles size={12} className="text-[#D4AF37]" />
                    <span>{activeDesign.tag}</span>
                  </div>
                </div>

                <div className="text-[10px] uppercase font-bold text-[#8B5E3C]">{activeDesign.roomType}</div>
                <h3 className="font-serif text-base font-bold text-[#4A3121] mt-0.5">{activeDesign.title}</h3>
                <p className="text-xs text-[#8B5E3C] mt-1.5 leading-relaxed">{activeDesign.description}</p>

                <div className="my-3 py-3 border-y border-[#D9C5B2]/60 space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#8B5E3C]">
                    Included Small Specifications
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {activeDesign.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-[#4A3121]">
                        <CheckCircle2 size={12} className="text-emerald-700 shrink-0" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#D9C5B2] flex items-center justify-between">
                  <div>
                    <div className="text-[9.5px] uppercase font-bold text-[#8B5E3C]">Estimated Construction / Setup</div>
                    <div className="text-sm font-extrabold text-[#6B4226]">{activeDesign.estimatedCostINR}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[9.5px] uppercase font-bold text-[#8B5E3C]">Plot / Area</div>
                    <div className="text-xs font-bold text-[#4A3121]">{activeDesign.sqFtRange}</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => handleApplyDesign(activeDesign)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#6B4226] hover:bg-[#502C12] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-all"
                >
                  <Sparkles size={14} className="text-[#D4AF37]" />
                  <span>Apply to 3D Design Studio (Free Trial)</span>
                  <ArrowRight size={14} />
                </button>

                <button
                  onClick={() => handleDownloadBlueprint(activeDesign)}
                  className="w-full py-2 px-4 rounded-xl bg-white hover:bg-[#FAF7F2] text-[#4A3121] border border-[#D9C5B2] font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Download size={14} className="text-[#8B5E3C]" />
                  <span>Download Free Blueprint Sheet (PDF)</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-[#D9C5B2] flex items-center justify-between text-xs">
          <span className="text-[#8B5E3C]">
            Small design options in the free trial are fully compliant with Indian National Building Code (NBC 2016).
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#EDE0D0] hover:bg-[#D9C5B2] text-[#4A3121] font-bold cursor-pointer"
          >
            Close Library
          </button>
        </div>
      </div>
    </div>
  );
};
