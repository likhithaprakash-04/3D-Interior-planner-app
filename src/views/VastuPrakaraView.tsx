import React, { useState } from 'react';
import { VastuZoneInfo, UserProfile } from '../types';
import { VASTU_ZONES_DATA } from '../data/mockData';
import {
  Compass,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Flame,
  Droplets,
  Wind,
  Mountain,
  Sun,
  Crown,
  Layers,
  ArrowRight,
} from 'lucide-react';

interface VastuPrakaraViewProps {
  user: UserProfile;
}

export const VastuPrakaraView: React.FC<VastuPrakaraViewProps> = ({ user }) => {
  const [selectedZone, setSelectedZone] = useState<VastuZoneInfo>(VASTU_ZONES_DATA[0]);
  const [vastuMode, setVastuMode] = useState<'Modern-Adapted' | 'Strict Traditional'>('Modern-Adapted');

  // Overall calculations
  const compliantCount = VASTU_ZONES_DATA.filter((z) => z.status === 'compliant').length;
  const minorDoshaCount = VASTU_ZONES_DATA.filter((z) => z.status === 'minor-dosha').length;
  const criticalDoshaCount = VASTU_ZONES_DATA.filter((z) => z.status === 'critical-dosha').length;

  const vastuScore = vastuMode === 'Strict Traditional' ? 94 : 98;

  const getDirectionIcon = (dir: string) => {
    switch (dir) {
      case 'North-East (Ishan)':
        return <Droplets size={16} className="text-sky-600" />;
      case 'South-East (Agni)':
        return <Flame size={16} className="text-amber-600" />;
      case 'South-West (Nairutya)':
        return <Mountain size={16} className="text-[#6B4226]" />;
      case 'North-West (Vayu)':
        return <Wind size={16} className="text-teal-600" />;
      case 'East (Surya)':
        return <Sun size={16} className="text-amber-500" />;
      case 'North (Kubera)':
        return <Crown size={16} className="text-emerald-600" />;
      case 'Center (Brahmasthan)':
        return <Sparkles size={16} className="text-[#C5A059]" />;
      default:
        return <Compass size={16} className="text-[#805533]" />;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Vastu Header Card */}
      <div className="rounded-3xl bg-gradient-to-r from-[#502C12] via-[#6B4226] to-[#735C00] text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/20 text-[#FFE088] text-xs font-bold mb-2 border border-[#FFE088]/30">
              <Compass size={14} />
              <span>Vedic Vastu Prakara Engine • Indian Architecture</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-display text-white">
              Vastu Shastra & Directional Energy Audit
            </h1>
            <p className="text-xs sm:text-sm text-[#E9B08C] mt-1 max-w-xl">
              Authentic 8-directional chakra alignment with Vedic element distribution (Water, Fire, Earth, Air, Space) for harmony and prosperity.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/20 flex gap-1">
            <button
              onClick={() => setVastuMode('Modern-Adapted')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                vastuMode === 'Modern-Adapted'
                  ? 'bg-[#FFE088] text-[#502C12] shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Modern-Adapted (98%)
            </button>
            <button
              onClick={() => setVastuMode('Strict Traditional')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                vastuMode === 'Strict Traditional'
                  ? 'bg-[#FFE088] text-[#502C12] shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Strict Vedic (94%)
            </button>
          </div>
        </div>
      </div>

      {/* Score and Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Score Card */}
        <div className="p-5 rounded-3xl bg-white border border-[#E7E2D9] shadow-xs flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-full bg-[#EDE0D0] flex items-center justify-center border-4 border-[#C5A059]">
            <span className="text-xl font-bold text-[#502C12]">{vastuScore}%</span>
          </div>
          <div>
            <div className="text-xs text-[#83746C] font-semibold">Overall Vastu Grade</div>
            <div className="text-lg font-bold text-[#502C12]">A+ Auspicious</div>
            <div className="text-[11px] text-emerald-700 font-semibold">Highly Prosperous</div>
          </div>
        </div>

        {/* Compliant Zones */}
        <div className="p-5 rounded-3xl bg-white border border-[#E7E2D9] shadow-xs flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div className="text-xs text-[#83746C]">Compliant Zones</div>
            <div className="text-xl font-bold text-[#502C12]">{compliantCount} of {VASTU_ZONES_DATA.length}</div>
            <div className="text-[11px] text-emerald-700">Perfect Alignment</div>
          </div>
        </div>

        {/* Minor Doshas */}
        <div className="p-5 rounded-3xl bg-white border border-[#E7E2D9] shadow-xs flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
            <AlertTriangle size={24} />
          </div>
          <div>
            <div className="text-xs text-[#83746C]">Minor Doshas</div>
            <div className="text-xl font-bold text-[#502C12]">{minorDoshaCount}</div>
            <div className="text-[11px] text-amber-700">Remedies Available</div>
          </div>
        </div>

        {/* Direction Facing */}
        <div className="p-5 rounded-3xl bg-white border border-[#E7E2D9] shadow-xs flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FFE088]/40 text-[#735C00] flex items-center justify-center font-bold">
            <Sun size={24} />
          </div>
          <div>
            <div className="text-xs text-[#83746C]">Main Entrance Facing</div>
            <div className="text-xl font-bold text-[#502C12]">East (Surya)</div>
            <div className="text-[11px] text-[#805533]">Max Daylight & Energy</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Interactive 8-Directional Chakra Mandala + Selected Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left (2 cols): 8-Direction Mandala Visual Grid */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#E7E2D9] shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold text-[#502C12] font-display">
                8-Directional Vastu Purusha Mandala Grid
              </h2>
              <p className="text-xs text-[#83746C]">Click any zone to inspect room alignment and Vedic remedies</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="flex items-center gap-1 text-emerald-700">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Compliant
              </span>
              <span className="flex items-center gap-1 text-amber-700">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Minor Remedy
              </span>
            </div>
          </div>

          {/* 3x3 Vastu Mandala Grid */}
          <div className="grid grid-cols-3 gap-3 p-3 bg-[#F5EFE6] rounded-2xl border border-[#D5C3B9]">
            {/* Row 1: NW, N, NE */}
            {[
              VASTU_ZONES_DATA[3], // NW (Vayu)
              VASTU_ZONES_DATA[5], // N (Kubera)
              VASTU_ZONES_DATA[0], // NE (Ishan)
              VASTU_ZONES_DATA[7], // W (Varuna)
              VASTU_ZONES_DATA[8], // Center (Brahmasthan)
              VASTU_ZONES_DATA[4], // E (Surya)
              VASTU_ZONES_DATA[2], // SW (Nairutya)
              VASTU_ZONES_DATA[6], // S (Yama)
              VASTU_ZONES_DATA[1], // SE (Agni)
            ].map((z) => {
              const isSelected = selectedZone.id === z.id;
              return (
                <div
                  key={z.id}
                  onClick={() => setSelectedZone(z)}
                  className={`p-3.5 rounded-2xl cursor-pointer transition-all duration-200 flex flex-col justify-between border-2 min-h-[115px] ${
                    isSelected
                      ? 'bg-white border-[#502C12] shadow-lg scale-102 ring-2 ring-[#502C12]/20'
                      : z.status === 'compliant'
                      ? 'bg-white/80 border-emerald-200 hover:bg-white hover:border-emerald-400'
                      : 'bg-white/80 border-amber-200 hover:bg-white hover:border-amber-400'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-1.5">
                      {getDirectionIcon(z.direction)}
                      <span className="text-xs font-bold text-[#502C12] truncate">{z.direction.split(' ')[0]}</span>
                    </div>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm ${
                        z.status === 'compliant'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {z.score}%
                    </span>
                  </div>

                  <div className="my-1">
                    <div className="text-[11px] font-bold text-[#4A3121] leading-tight line-clamp-1">{z.room}</div>
                    <div className="text-[10px] text-[#83746C] truncate">{z.element} Element</div>
                  </div>

                  <div className="text-[9px] text-[#805533] font-semibold border-t border-[#E7E2D9] pt-1">
                    {z.status === 'compliant' ? '✓ Recommended' : '⚡ Remedy applied'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right (1 col): Selected Zone Detail & Dosha Remedies */}
        <div className="bg-[#F9F3EA] rounded-3xl p-6 border border-[#D5C3B9] shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-2xl bg-[#502C12] text-[#FFE088] flex items-center justify-center shadow-xs">
                  {getDirectionIcon(selectedZone.direction)}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#502C12]">{selectedZone.direction}</h3>
                  <p className="text-[11px] text-[#805533]">Element: {selectedZone.element}</p>
                </div>
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  selectedZone.status === 'compliant'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {selectedZone.score}% Score
              </span>
            </div>

            {/* Placed Room */}
            <div className="p-3.5 bg-white rounded-2xl border border-[#E7E2D9] shadow-2xs">
              <span className="text-[10px] font-bold text-[#83746C] uppercase tracking-wider">Current Room Placement</span>
              <p className="text-sm font-bold text-[#502C12] mt-0.5">{selectedZone.room}</p>
              <p className="text-xs text-[#83746C] mt-1">{selectedZone.description}</p>
            </div>

            {/* Dosha Remedy Advice */}
            <div className="p-3.5 bg-[#FFF9EF] rounded-2xl border border-[#C5A059]/40 shadow-2xs">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#735C00] mb-1">
                <Sparkles size={14} className="text-[#C5A059]" />
                <span>Vedic Shastra Remedy Recommendation</span>
              </div>
              <p className="text-xs text-[#4A3121] leading-relaxed">
                {selectedZone.remedy || 'No dosha identified. Placement follows natural cosmic geometry.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => alert(`Applied Vastu correction for ${selectedZone.direction}`)}
            className="w-full py-3 bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2"
          >
            <ShieldCheck size={16} className="text-[#FFE088]" />
            Apply Vastu Layout Optimization
          </button>
        </div>
      </div>
    </div>
  );
};
