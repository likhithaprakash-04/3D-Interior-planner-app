import React, { useState } from 'react';
import { FloorPlan, UserProfile, ActiveTab } from '../types';
import {
  X,
  Compass,
  Maximize2,
  Layers,
  CheckCircle2,
  FileDown,
  ArrowRight,
  Sparkles,
  Eye,
  Sliders,
  Ruler,
} from 'lucide-react';
import { useI18n } from '../context/I18nContext';

interface FloorPlan2DModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: FloorPlan;
  onNavigateToFloorPlans: () => void;
}

export const FloorPlan2DModal: React.FC<FloorPlan2DModalProps> = ({
  isOpen,
  onClose,
  selectedPlan,
  onNavigateToFloorPlans,
}) => {
  const { t } = useI18n();
  const [activeFloor, setActiveFloor] = useState<'ground' | 'first' | 'terrace'>('ground');
  const [showVastuZones, setShowVastuZones] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);

  if (!isOpen) return null;

  return (
    <div
      id="modal-2d-floorplan-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-5xl bg-[#FAF8F5] text-[#3D2314] rounded-3xl sm:rounded-[36px] shadow-2xl border border-[#EDE0D0] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#EDE0D0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EDE0D0] border border-[#D9C5B2] flex items-center justify-center text-[#6B4226] shrink-0 shadow-2xs">
              <Ruler size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg sm:text-2xl font-bold text-[#3D2314]">
                  2D Architectural Floor Plan
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EDE0D0] text-[#6B4226] text-[11px] font-bold">
                  {selectedPlan.facing}
                </span>
              </div>
              <p className="text-xs text-[#8B5E3C] hidden sm:block">
                Top-down CAD blueprint with Vastu directional quadrants, room dimensions, and setback clearances.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onNavigateToFloorPlans();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6B4226] hover:bg-[#543319] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <span>Full 2D Workspace</span>
              <ArrowRight size={14} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#8B5E3C] hover:bg-[#EDE0D0] hover:text-[#3D2314] transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Controls Ribbon */}
        <div className="px-4 sm:px-6 py-3 bg-[#F5EFE6] border-b border-[#EDE0D0] flex flex-wrap items-center justify-between gap-3 shrink-0">
          {/* Level Switcher */}
          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#D9C5B2] shadow-2xs">
            <button
              onClick={() => setActiveFloor('ground')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeFloor === 'ground' ? 'bg-[#6B4226] text-white shadow-2xs' : 'text-[#6B5E54] hover:text-[#3D2314]'
              }`}
            >
              Ground Floor (1,450 sq.ft)
            </button>
            <button
              onClick={() => setActiveFloor('first')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeFloor === 'first' ? 'bg-[#6B4226] text-white shadow-2xs' : 'text-[#6B5E54] hover:text-[#3D2314]'
              }`}
            >
              First Floor (1,250 sq.ft)
            </button>
            <button
              onClick={() => setActiveFloor('terrace')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeFloor === 'terrace' ? 'bg-[#6B4226] text-white shadow-2xs' : 'text-[#6B5E54] hover:text-[#3D2314]'
              }`}
            >
              Terrace & Solar Roof
            </button>
          </div>

          {/* Layer toggles */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowVastuZones(!showVastuZones)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                showVastuZones
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : 'bg-white text-[#6B5E54] border-[#D9C5B2]'
              }`}
            >
              <Compass size={14} className={showVastuZones ? 'text-amber-700' : 'text-[#8B5E3C]'} />
              <span>Vastu Quadrants (96%)</span>
            </button>
            <button
              onClick={() => setShowDimensions(!showDimensions)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                showDimensions
                  ? 'bg-[#EDE0D0] text-[#6B4226] border-[#D9C5B2]'
                  : 'bg-white text-[#6B5E54] border-[#D9C5B2]'
              }`}
            >
              <Ruler size={14} />
              <span>Dimensions</span>
            </button>
          </div>
        </div>

        {/* Blueprint Canvas Body */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-[#FAF6F0] flex items-center justify-center min-h-[380px]">
          <div className="relative w-full max-w-3xl aspect-[4/3] bg-white rounded-2xl p-6 border-2 border-[#D9C5B2] shadow-md flex flex-col justify-between select-none">
            {/* Grid background */}
            <div
              className="absolute inset-0 opacity-15 rounded-2xl pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #6B4226 1px, transparent 1px), linear-gradient(to bottom, #6B4226 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />

            {/* Compass rose in top-right */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs p-2 rounded-xl border border-[#D9C5B2] flex flex-col items-center shadow-xs">
              <span className="text-[10px] font-black text-red-600">N (North)</span>
              <Compass size={24} className="text-[#6B4226] animate-pulse" />
              <div className="flex justify-between w-full text-[8px] font-bold text-[#8B5E3C] px-0.5">
                <span>W</span>
                <span>E</span>
              </div>
              <span className="text-[9px] font-bold text-[#6B4226]">S</span>
            </div>

            {/* 2D Architectural Layout Diagram */}
            <div className="relative z-10 w-full h-full grid grid-cols-3 grid-rows-3 gap-2 p-2">
              {/* NW: Vayu - Guest / Kids */}
              <div className="relative border-2 border-dashed border-[#8B5E3C]/40 rounded-xl p-3 bg-blue-50/40 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-[#4A3121]">Guest Room</span>
                  {showVastuZones && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-900">
                      NW (Vayu)
                    </span>
                  )}
                </div>
                {showDimensions && <span className="text-[10px] text-[#8B5E3C] font-mono">12'0" × 11'6"</span>}
                <div className="text-[9px] text-[#065F46] font-semibold">✓ Good Air Flow</div>
              </div>

              {/* N: Kubera - Living / Open Corridor */}
              <div className="relative border-2 border-[#6B4226] rounded-xl p-3 bg-amber-50/30 flex flex-col justify-between col-span-1">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-[#4A3121]">Formal Foyer</span>
                  {showVastuZones && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-900">
                      North (Kubera)
                    </span>
                  )}
                </div>
                {showDimensions && <span className="text-[10px] text-[#8B5E3C] font-mono">10'0" × 14'0"</span>}
                <div className="text-[9px] text-[#065F46] font-semibold">✓ Main Door Axis</div>
              </div>

              {/* NE: Ishan - Pooja Room */}
              <div className="relative border-2 border-emerald-500 rounded-xl p-3 bg-emerald-50/60 flex flex-col justify-between ring-2 ring-emerald-500/20 shadow-xs">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-emerald-950 flex items-center gap-1">
                    <Sparkles size={12} className="text-emerald-700" /> Pooja Room
                  </span>
                  {showVastuZones && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-200 text-emerald-900">
                      NE (Ishan)
                    </span>
                  )}
                </div>
                {showDimensions && <span className="text-[10px] text-emerald-900 font-mono">8'0" × 7'6"</span>}
                <div className="text-[9px] text-emerald-800 font-bold">★ Highest Vedic Energy</div>
              </div>

              {/* W: Varuna - Dining & Staircase */}
              <div className="relative border-2 border-[#8B5E3C]/40 rounded-xl p-3 bg-[#F5EFE6] flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-[#4A3121]">Dining & Stairs</span>
                  {showVastuZones && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#EDE0D0] text-[#6B4226]">
                      West (Varuna)
                    </span>
                  )}
                </div>
                {showDimensions && <span className="text-[10px] text-[#8B5E3C] font-mono">14'0" × 12'0"</span>}
                <div className="text-[9px] text-[#6B5E54]">RCC Duplex Flight</div>
              </div>

              {/* Center: Brahma Sthana - Open Courtyard / Living */}
              <div className="relative border-2 border-dashed border-[#D4AF37] rounded-xl p-3 bg-[#FAF8F5] flex flex-col justify-between ring-1 ring-[#D4AF37]/30">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-[#4A3121]">Living Court</span>
                  {showVastuZones && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#EDE0D0] text-[#6B4226]">
                      Brahma Sthana
                    </span>
                  )}
                </div>
                {showDimensions && <span className="text-[10px] text-[#8B5E3C] font-mono">18'0" × 16'0"</span>}
                <div className="text-[9px] text-amber-900 font-semibold">✓ Light & Open (Clutter-Free)</div>
              </div>

              {/* E: Surya - Sunlit Verandah */}
              <div className="relative border-2 border-amber-500 rounded-xl p-3 bg-amber-50/50 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-[#4A3121]">East Verandah</span>
                  {showVastuZones && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-200 text-amber-900">
                      East (Surya)
                    </span>
                  )}
                </div>
                {showDimensions && <span className="text-[10px] text-[#8B5E3C] font-mono">14'0" × 8'0"</span>}
                <div className="text-[9px] text-amber-900 font-semibold">✓ Morning Sunlight (UV Purification)</div>
              </div>

              {/* SW: Nairutya - Master Bedroom */}
              <div className="relative border-2 border-indigo-500 rounded-xl p-3 bg-indigo-50/50 flex flex-col justify-between shadow-xs">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-indigo-950">Master Bedroom</span>
                  {showVastuZones && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-200 text-indigo-900">
                      SW (Nairutya)
                    </span>
                  )}
                </div>
                {showDimensions && <span className="text-[10px] text-indigo-900 font-mono">16'0" × 14'0"</span>}
                <div className="text-[9px] text-indigo-800 font-bold">★ Maximum Stability & Head of Family</div>
              </div>

              {/* S: Yama - Attached Dressing & Bath */}
              <div className="relative border-2 border-[#8B5E3C]/40 rounded-xl p-3 bg-[#F5EFE6] flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-[#4A3121]">Walk-in Dress & Bath</span>
                  {showVastuZones && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#EDE0D0] text-[#6B4226]">
                      South
                    </span>
                  )}
                </div>
                {showDimensions && <span className="text-[10px] text-[#8B5E3C] font-mono">10'0" × 8'0"</span>}
                <div className="text-[9px] text-[#6B5E54]">Ventilated Shaft</div>
              </div>

              {/* SE: Agneya - Modular Kitchen */}
              <div className="relative border-2 border-red-500 rounded-xl p-3 bg-red-50/50 flex flex-col justify-between shadow-xs">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-xs text-red-950">Modular Kitchen</span>
                  {showVastuZones && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-200 text-red-900">
                      SE (Agni)
                    </span>
                  )}
                </div>
                {showDimensions && <span className="text-[10px] text-red-900 font-mono">12'0" × 10'0"</span>}
                <div className="text-[9px] text-red-900 font-bold">★ Fire Element Aligned</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-[#EDE0D0] bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#6B5E54]">
            <CheckCircle2 size={16} className="text-emerald-600" />
            <span>BBMP & Municipal Setbacks: 1.5m Front, 1.2m Rear & Sides Compliant</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#D9C5B2] text-xs font-bold text-[#6B5E54] hover:bg-[#EDE0D0] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onNavigateToFloorPlans();
              }}
              className="px-5 py-2.5 rounded-xl bg-[#6B4226] hover:bg-[#543319] text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Open in Full 2D Floor Plan Studio</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
