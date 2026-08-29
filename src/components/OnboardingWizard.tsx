import React, { useState } from 'react';
import { PlotDetails, BHKRequirements } from '../types';
import {
  MapPin,
  ArrowRight,
  ArrowLeft,
  Ruler,
  CheckCircle,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface OnboardingWizardProps {
  isOpen: boolean;
  onComplete: (plot: PlotDetails, requirements: BHKRequirements) => void;
  onSkip: () => void;
}

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({
  isOpen,
  onComplete,
  onSkip,
}) => {
  const [step, setStep] = useState(1);

  // Form states matching Screenshot
  const [cityLocation, setCityLocation] = useState('Bangalore, India');
  const [plotWidthFt, setPlotWidthFt] = useState<number | string>(30);
  const [plotLengthFt, setPlotLengthFt] = useState<number | string>(40);
  const [facing, setFacing] = useState<'East' | 'North' | 'West' | 'South' | 'North-East'>('East');
  const [roadWidthFt, setRoadWidthFt] = useState(30);

  const [bhk, setBhk] = useState<'1 BHK' | '2 BHK' | '3 BHK' | '4 BHK' | '5 BHK Luxury Villa'>('3 BHK');
  const [floors, setFloors] = useState<'G' | 'G+1' | 'G+2' | 'G+3'>('G+1');
  const [purpose, setPurpose] = useState<'self-stay' | 'rental' | 'resale' | 'vacation-home'>('self-stay');
  const [budgetTier, setBudgetTier] = useState<'Economy' | 'Standard' | 'Premium' | 'Luxury'>('Premium');
  const [vastuPreference, setVastuPreference] = useState<'Strict Traditional' | 'Modern-Adapted' | 'Basic'>('Modern-Adapted');

  if (!isOpen) return null;

  const numericWidth = Number(plotWidthFt) || 30;
  const numericLength = Number(plotLengthFt) || 40;
  const totalArea = numericWidth * numericLength;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      handleFinish();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleFinish = () => {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#543319', '#D4AF37', '#6B4226', '#E9B08C'],
    });

    const plot: PlotDetails = {
      lengthFt: numericLength,
      breadthFt: numericWidth,
      totalAreaSqFt: totalArea,
      facing,
      roadWidthFt,
      city: cityLocation.split(',')[0] || 'Bengaluru',
      soilType: 'Red Soil',
      waterTableDepthFt: 45,
    };

    const reqs: BHKRequirements = {
      bhk,
      floors,
      purpose,
      budgetTier,
      vastuPreference,
      hasBasement: false,
    };

    onComplete(plot, reqs);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#EFE7DD] animate-in fade-in duration-200">
      {/* Centered Brand Title outside the card matching Screenshot */}
      <div className="text-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#3D2314] font-serif tracking-tight">
          BuildMyHome 3D
        </h1>
      </div>

      {/* Main Elevated White Card */}
      <div className="relative w-full max-w-[440px] bg-white rounded-[32px] p-6 sm:p-8 md:p-9 shadow-xl shadow-[#4A2E18]/10 border border-[#EDE4D9] text-[#3D2314]">
        {/* Skip / Close Button */}
        <button
          onClick={onSkip}
          className="absolute top-5 right-5 p-2 rounded-full text-[#8C7D72] hover:bg-[#EFE7DD] hover:text-[#3D2314] transition-colors"
          title="Skip setup"
        >
          <X size={18} />
        </button>

        {/* Step Indicator Header (e.g. STEP 1 OF 4 / PLOT DETAILS) */}
        <div className="mb-6">
          <div className="flex justify-between items-center text-[10px] font-extrabold tracking-[0.15em] text-[#3D2314] uppercase mb-2">
            <span>STEP {step} OF 4</span>
            <span>
              {step === 1 && 'PLOT DETAILS'}
              {step === 2 && 'BHK & FLOORS'}
              {step === 3 && 'BUDGET & TIER'}
              {step === 4 && 'VASTU PREFERENCE'}
            </span>
          </div>

          {/* Progress Bar with segmented fill */}
          <div className="w-full h-1.5 bg-[#EFE7DC] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#543319] rounded-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Tell us about your plot */}
        {step === 1 && (
          <form onSubmit={handleNext} className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-[28px] font-bold text-[#3D2314] font-serif tracking-tight leading-tight">
                Tell us about your plot
              </h2>
              <p className="text-xs sm:text-sm text-[#6B5E54] mt-2 leading-relaxed">
                This helps us understand the spatial constraints for your 3D model and floor plans.
              </p>
            </div>

            <div className="space-y-4">
              {/* City / Location */}
              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.15em] text-[#3D2314] uppercase mb-2">
                  CITY / LOCATION
                </label>
                <div className="flex items-center bg-[#FAF6F0] border border-[#E5DACD] focus-within:border-[#543319] focus-within:bg-white rounded-2xl px-4 py-3.5 transition-all shadow-xs">
                  <MapPin size={18} className="text-[#6B5E54] mr-2.5 shrink-0" />
                  <input
                    type="text"
                    required
                    value={cityLocation}
                    onChange={(e) => setCityLocation(e.target.value)}
                    placeholder="e.g., Bangalore, India"
                    className="w-full bg-transparent text-sm text-[#3D2314] placeholder-[#A89C92] outline-none font-medium"
                  />
                </div>
              </div>

              {/* Plot Width (FT) */}
              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.15em] text-[#3D2314] uppercase mb-2">
                  PLOT WIDTH (FT)
                </label>
                <div className="bg-[#FAF6F0] border border-[#E5DACD] focus-within:border-[#543319] focus-within:bg-white rounded-2xl px-4 py-3.5 transition-all shadow-xs">
                  <input
                    type="number"
                    required
                    value={plotWidthFt}
                    onChange={(e) => setPlotWidthFt(e.target.value)}
                    placeholder="e.g., 30"
                    className="w-full bg-transparent text-sm text-[#3D2314] placeholder-[#A89C92] outline-none font-medium"
                  />
                </div>
              </div>

              {/* Plot Length (FT) */}
              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.15em] text-[#3D2314] uppercase mb-2">
                  PLOT LENGTH (FT)
                </label>
                <div className="bg-[#FAF6F0] border border-[#E5DACD] focus-within:border-[#543319] focus-within:bg-white rounded-2xl px-4 py-3.5 transition-all shadow-xs">
                  <input
                    type="number"
                    required
                    value={plotLengthFt}
                    onChange={(e) => setPlotLengthFt(e.target.value)}
                    placeholder="e.g., 40"
                    className="w-full bg-transparent text-sm text-[#3D2314] placeholder-[#A89C92] outline-none font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Next Action Button aligned to bottom right */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="bg-[#543319] hover:bg-[#3D2314] text-white font-semibold px-6 py-3 rounded-2xl shadow-md flex items-center gap-2 text-sm transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Next</span>
                <span>→</span>
              </button>
            </div>
          </form>
        )}

        {/* Step 2: BHK & Structure Configuration */}
        {step === 2 && (
          <form onSubmit={handleNext} className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-[28px] font-bold text-[#3D2314] font-serif tracking-tight leading-tight">
                Select BHK & Floors
              </h2>
              <p className="text-xs sm:text-sm text-[#6B5E54] mt-2 leading-relaxed">
                Choose the required room density and vertical structure.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.15em] text-[#3D2314] uppercase mb-2">
                  BHK CONFIGURATION
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['2 BHK', '3 BHK', '4 BHK', '5 BHK Luxury Villa'] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setBhk(item)}
                      className={`p-3 rounded-2xl border text-left text-xs font-semibold transition-all ${
                        bhk === item
                          ? 'bg-[#543319] text-white border-[#543319] shadow-xs'
                          : 'bg-[#FAF6F0] border-[#E5DACD] text-[#3D2314] hover:bg-white'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.15em] text-[#3D2314] uppercase mb-2">
                  NUMBER OF FLOORS
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(['G', 'G+1', 'G+2', 'G+3'] as const).map((fl) => (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => setFloors(fl)}
                      className={`py-3 rounded-2xl border text-center text-xs font-semibold transition-all ${
                        floors === fl
                          ? 'bg-[#543319] text-white border-[#543319] shadow-xs'
                          : 'bg-[#FAF6F0] border-[#E5DACD] text-[#3D2314] hover:bg-white'
                      }`}
                    >
                      {fl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.15em] text-[#3D2314] uppercase mb-2">
                  PLOT FACING
                </label>
                <select
                  value={facing}
                  onChange={(e) => setFacing(e.target.value as any)}
                  className="w-full bg-[#FAF6F0] border border-[#E5DACD] rounded-2xl px-4 py-3 text-sm font-medium text-[#3D2314] outline-none"
                >
                  <option value="East">East (Most Auspicious / Surya)</option>
                  <option value="North">North (Kubera / Prosperity)</option>
                  <option value="North-East">North-East (Ishan Corner)</option>
                  <option value="West">West (Varuna)</option>
                  <option value="South">South (Requires Vastu Alignment)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={handleBack}
                className="text-xs font-bold text-[#6B5E54] hover:text-[#3D2314] flex items-center gap-1.5"
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                type="submit"
                className="bg-[#543319] hover:bg-[#3D2314] text-white font-semibold px-6 py-3 rounded-2xl shadow-md flex items-center gap-2 text-sm transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Next</span>
                <span>→</span>
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Budget Tier & Purpose */}
        {step === 3 && (
          <form onSubmit={handleNext} className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-[28px] font-bold text-[#3D2314] font-serif tracking-tight leading-tight">
                Budget Tier & Purpose
              </h2>
              <p className="text-xs sm:text-sm text-[#6B5E54] mt-2 leading-relaxed">
                Tune your bill of quantities (BOQ) and structural finishes.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.15em] text-[#3D2314] uppercase mb-2">
                  TARGET SPECIFICATION TIER
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { tier: 'Economy', cost: '₹1,650/sq.ft' },
                    { tier: 'Standard', cost: '₹1,950/sq.ft' },
                    { tier: 'Premium', cost: '₹2,450/sq.ft' },
                    { tier: 'Luxury', cost: '₹3,200+/sq.ft' },
                  ].map((item) => (
                    <button
                      key={item.tier}
                      type="button"
                      onClick={() => setBudgetTier(item.tier as any)}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        budgetTier === item.tier
                          ? 'bg-[#543319] text-white border-[#543319] shadow-xs'
                          : 'bg-[#FAF6F0] border-[#E5DACD] text-[#3D2314] hover:bg-white'
                      }`}
                    >
                      <div className="text-xs font-bold">{item.tier}</div>
                      <div className={`text-[10px] ${budgetTier === item.tier ? 'text-[#EFE7DC]' : 'text-[#6B5E54]'}`}>
                        {item.cost}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.15em] text-[#3D2314] uppercase mb-2">
                  INTENDED USAGE
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'self-stay', label: 'Self-Stay Family Home' },
                    { id: 'rental', label: 'Rental Income Units' },
                    { id: 'vacation-home', label: 'Weekend Villa / Farmhouse' },
                    { id: 'resale', label: 'Builder Resale Project' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPurpose(p.id as any)}
                      className={`p-3 rounded-2xl border text-left text-xs font-semibold transition-all ${
                        purpose === p.id
                          ? 'bg-[#543319] text-white border-[#543319] shadow-xs'
                          : 'bg-[#FAF6F0] border-[#E5DACD] text-[#3D2314] hover:bg-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={handleBack}
                className="text-xs font-bold text-[#6B5E54] hover:text-[#3D2314] flex items-center gap-1.5"
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                type="submit"
                className="bg-[#543319] hover:bg-[#3D2314] text-white font-semibold px-6 py-3 rounded-2xl shadow-md flex items-center gap-2 text-sm transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Next</span>
                <span>→</span>
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Vastu & Heritage Preferences */}
        {step === 4 && (
          <form onSubmit={handleNext} className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-[28px] font-bold text-[#3D2314] font-serif tracking-tight leading-tight">
                Vastu & Architecture
              </h2>
              <p className="text-xs sm:text-sm text-[#6B5E54] mt-2 leading-relaxed">
                Choose your ancient Shastra orientation rules and Vedic design alignment.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  id: 'Modern-Adapted',
                  title: 'Modern Adapted (Recommended)',
                  desc: 'Pooja in NE, Master in SW, Kitchen in SE with contemporary open plan.',
                },
                {
                  id: 'Strict Traditional',
                  title: 'Strict Vedic Traditional',
                  desc: 'Brahmasthan central open courtyard, Padavinyasa exact grid alignment.',
                },
                {
                  id: 'Basic',
                  title: 'Functional Modern Layout',
                  desc: 'Prioritizes maximum space utilization, natural sunlight and cross-ventilation.',
                },
              ].map((v) => (
                <div
                  key={v.id}
                  onClick={() => setVastuPreference(v.id as any)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    vastuPreference === v.id
                      ? 'bg-[#FAF6F0] border-[#543319] ring-1 ring-[#543319]'
                      : 'bg-white border-[#E5DACD] hover:bg-[#FAF6F0]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#3D2314]">{v.title}</span>
                    {vastuPreference === v.id && <CheckCircle size={16} className="text-[#543319]" />}
                  </div>
                  <p className="text-[11px] text-[#6B5E54] mt-1">{v.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={handleBack}
                className="text-xs font-bold text-[#6B5E54] hover:text-[#3D2314] flex items-center gap-1.5"
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                type="submit"
                className="bg-[#543319] hover:bg-[#3D2314] text-white font-semibold px-6 py-3 rounded-2xl shadow-md flex items-center gap-2 text-sm transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Generate 3D Project</span>
                <span>→</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
