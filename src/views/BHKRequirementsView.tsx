import React, { useState } from 'react';
import { BHKRequirements, UserProfile, ActiveTab } from '../types';
import {
  Building,
  Layers,
  Sparkles,
  Home,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Check,
} from 'lucide-react';

interface BHKRequirementsViewProps {
  user: UserProfile;
  requirements: BHKRequirements;
  onUpdateRequirements: (reqs: BHKRequirements) => void;
  onNavigate: (tab: ActiveTab) => void;
}

export const BHKRequirementsView: React.FC<BHKRequirementsViewProps> = ({
  user,
  requirements,
  onUpdateRequirements,
  onNavigate,
}) => {
  const [bhk, setBhk] = useState(requirements.bhk);
  const [floors, setFloors] = useState(requirements.floors);
  const [purpose, setPurpose] = useState(requirements.purpose);
  const [budgetTier, setBudgetTier] = useState(requirements.budgetTier);
  const [hasBasement, setHasBasement] = useState(requirements.hasBasement || false);
  const [hasLift, setHasLift] = useState(false);
  const [hasDoubleHeightLiving, setHasDoubleHeightLiving] = useState(true);
  const [hasTerraceGarden, setHasTerraceGarden] = useState(true);

  const handleSave = () => {
    onUpdateRequirements({
      bhk,
      floors,
      purpose,
      budgetTier,
      vastuPreference: requirements.vastuPreference,
      hasBasement,
    });
    alert('BHK and Structure requirements saved!');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
          <Building size={14} />
          <span>Structural Blueprint Configuration</span>
        </div>
        <h1 className="text-2xl font-bold text-[#502C12] font-display">
          BHK & Floor Structure Requirements
        </h1>
        <p className="text-xs text-[#83746C] mt-0.5">
          Specify room numbers, multi-floor heights, purpose, and luxury architectural inclusions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#E7E2D9] shadow-xs space-y-6">
          {/* BHK Selector */}
          <div>
            <label className="block text-xs font-bold text-[#4A3121] mb-2 uppercase tracking-wider">
              Room Count Configuration (BHK)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {(['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK Luxury Villa'] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setBhk(item)}
                  className={`p-3 rounded-2xl border text-center text-xs font-bold transition-all ${
                    bhk === item
                      ? 'bg-[#502C12] text-white border-[#502C12] shadow-md scale-102'
                      : 'bg-[#F9F3EA] text-[#51443D] border-[#D5C3B9] hover:bg-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Floors Elevation */}
          <div>
            <label className="block text-xs font-bold text-[#4A3121] mb-2 uppercase tracking-wider">
              Floors Structure (Levels)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'G', label: 'Ground Floor Only', sub: 'Single Storey Villa' },
                { id: 'G+1', label: 'Ground + 1 Floor', sub: 'Duplex (Most Popular)' },
                { id: 'G+2', label: 'Ground + 2 Floors', sub: 'Triplex / Rental Units' },
                { id: 'G+3', label: 'Ground + 3 Floors', sub: 'Multi-family Builder Floor' },
              ].map((f) => (
                <div
                  key={f.id}
                  onClick={() => setFloors(f.id as any)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    floors === f.id
                      ? 'bg-[#502C12] text-white border-[#502C12] shadow-md'
                      : 'bg-[#F9F3EA] text-[#51443D] border-[#D5C3B9] hover:bg-white'
                  }`}
                >
                  <div className="font-bold text-xs">{f.label}</div>
                  <div className={`text-[10px] mt-0.5 ${floors === f.id ? 'text-[#E9B08C]' : 'text-[#83746C]'}`}>
                    {f.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Construction Purpose */}
          <div>
            <label className="block text-xs font-bold text-[#4A3121] mb-2 uppercase tracking-wider">
              Primary Construction Purpose
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'self-stay', label: '🏡 Self-Stay (Family Home)' },
                { id: 'rental', label: '🏢 Rental Income Unit' },
                { id: 'resale', label: '📈 Speculative Resale' },
                { id: 'vacation-home', label: '🌴 Weekend Farmhouse' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPurpose(p.id as any)}
                  className={`p-3 rounded-2xl border text-left text-xs font-bold transition-all ${
                    purpose === p.id
                      ? 'bg-[#6B4226] text-white border-[#6B4226] shadow-sm'
                      : 'bg-[#F9F3EA] text-[#51443D] border-[#D5C3B9] hover:bg-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Special Architectural Inclusions */}
          <div>
            <label className="block text-xs font-bold text-[#4A3121] mb-2 uppercase tracking-wider">
              Special Architectural Features
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'lift',
                  label: 'Hydraulic Home Elevator / Lift',
                  active: hasLift,
                  toggle: () => setHasLift(!hasLift),
                  cost: '+₹6.5 Lakh',
                },
                {
                  id: 'double-height',
                  label: 'Double-Height Living Room Ceiling (18ft)',
                  active: hasDoubleHeightLiving,
                  toggle: () => setHasDoubleHeightLiving(!hasDoubleHeightLiving),
                  cost: 'Included in Design',
                },
                {
                  id: 'terrace',
                  label: 'Terrace Infinity Garden with Pergola',
                  active: hasTerraceGarden,
                  toggle: () => setHasTerraceGarden(!hasTerraceGarden),
                  cost: '+₹1.8 Lakh',
                },
                {
                  id: 'basement',
                  label: 'Basement Parking / Home Theatre',
                  active: hasBasement,
                  toggle: () => setHasBasement(!hasBasement),
                  cost: '+₹8.5 Lakh',
                },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={item.toggle}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    item.active
                      ? 'bg-[#FFF9EF] border-[#6B4226] shadow-2xs'
                      : 'bg-[#F9F3EA] border-[#D5C3B9] opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center text-white ${
                        item.active ? 'bg-[#502C12]' : 'bg-[#D5C3B9]'
                      }`}
                    >
                      {item.active && <Check size={14} />}
                    </div>
                    <span className="text-xs font-bold text-[#4A3121]">{item.label}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#805533]">{item.cost}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleSave}
            className="px-6 py-3 bg-[#502C12] hover:bg-[#6B4226] text-white text-xs font-bold rounded-2xl shadow-md transition-colors"
          >
            Apply Configurations & Recalculate Plans
          </button>
        </div>

        {/* Right Summary */}
        <div className="bg-[#F9F3EA] rounded-3xl p-6 border border-[#D5C3B9] shadow-xs space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-base text-[#502C12] font-display">Structure Specs Summary</h3>

            <div className="p-4 bg-white rounded-2xl border border-[#E7E2D9] space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#83746C]">Selected BHK:</span>
                <strong className="text-[#502C12]">{bhk}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#83746C]">Floor Count:</span>
                <strong className="text-[#502C12]">{floors} Structure</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#83746C]">Purpose:</span>
                <strong className="text-[#502C12] capitalize">{purpose.replace('-', ' ')}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#83746C]">Budget Tier:</span>
                <strong className="text-[#6B4226]">{budgetTier} Grade</strong>
              </div>
              <div className="flex justify-between border-t border-[#E7E2D9] pt-2">
                <span className="text-[#83746C]">Estimated Built-up:</span>
                <strong className="text-emerald-700 font-bold">~2,400 sq.ft</strong>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('floorplans')}
            className="w-full py-3 bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2"
          >
            Explore Matching 2D & 3D Plans <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
