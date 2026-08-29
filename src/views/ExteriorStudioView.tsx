import React, { useState } from 'react';
import { UserProfile, ActiveTab } from '../types';
import {
  Video,
  Paintbrush,
  Check,
  CheckCircle,
  Save,
  Info,
  ShieldCheck,
  Layers,
  Sparkles,
  TreePine,
  Sun,
  Moon,
  Sunset,
  Compass,
  Maximize2,
  Camera,
  Download,
  Fence,
  Palette,
  Eye,
  Sliders,
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Import newly generated 3D Architectural Exterior Renders
import villaExteriorFront from '../assets/images/villa_exterior_front_1787976354755.jpg';
import villaExteriorSide from '../assets/images/villa_exterior_side_1787976368997.jpg';
import villaExteriorBack from '../assets/images/villa_exterior_back_1787976384636.jpg';
import villaExteriorTop from '../assets/images/villa_exterior_top_1787976400072.jpg';
import villaExteriorNight from '../assets/images/villa_exterior_night_1787976414927.jpg';
import villaExteriorGolden from '../assets/images/villa_exterior_golden_hour_1787843796246.jpg';

interface ExteriorStudioViewProps {
  user: UserProfile;
  currentCost: number;
  onUpdateCost: (cost: number) => void;
  onNavigate: (tab: ActiveTab) => void;
}

export const ExteriorStudioView: React.FC<ExteriorStudioViewProps> = ({
  user,
  currentCost,
  onUpdateCost,
  onNavigate,
}) => {
  const [viewAngle, setViewAngle] = useState<'Front' | 'Side' | 'Back' | 'Top'>('Front');
  const [lightingMode, setLightingMode] = useState<'Daylight' | 'Golden Hour' | 'Twilight'>('Daylight');
  const [selectedPaintHex, setSelectedPaintHex] = useState<string>('#E5E0D8');
  const [cladding, setCladding] = useState<'Teak Wood Slats' | 'Natural Slate Stone' | 'Exposed Red Brick' | 'None'>('Teak Wood Slats');
  const [compoundWall, setCompoundWall] = useState<boolean>(true);
  const [slidingGate, setSlidingGate] = useState<boolean>(true);
  const [landscaping, setLandscaping] = useState<boolean>(true);
  const [exteriorLighting, setExteriorLighting] = useState<boolean>(true);
  const [roofType, setRoofType] = useState<'Terrace with Pergola' | 'Mangalore Sloped Tile' | 'Modern Flat Concrete' | 'Green Roof'>('Terrace with Pergola');
  const [elevationStyle, setElevationStyle] = useState<'Contemporary Duplex' | 'Tropical Minimal' | 'Heritage Fusion'>('Contemporary Duplex');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  // Exterior Image Maps based on view angle and lighting
  const getActiveExteriorImage = () => {
    if (lightingMode === 'Twilight') {
      return villaExteriorNight;
    }
    if (lightingMode === 'Golden Hour' && viewAngle === 'Front') {
      return villaExteriorGolden;
    }

    switch (viewAngle) {
      case 'Front':
        return villaExteriorFront;
      case 'Side':
        return villaExteriorSide;
      case 'Back':
        return villaExteriorBack;
      case 'Top':
        return villaExteriorTop;
      default:
        return villaExteriorFront;
    }
  };

  const paintColors = [
    { hex: '#E5E0D8', name: 'Alabaster Ivory', colorClass: 'bg-[#E5E0D8]' },
    { hex: '#D4C5B9', name: 'Warm Terracotta Sand', colorClass: 'bg-[#D4C5B9]' },
    { hex: '#8C9A8E', name: 'Sage Green', colorClass: 'bg-[#8C9A8E]' },
    { hex: '#4A4B4D', name: 'Modern Charcoal Slate', colorClass: 'bg-[#4A4B4D]' },
    { hex: '#F0EAE1', name: 'Heritage Chunam White', colorClass: 'bg-[#F0EAE1]' },
  ];

  // Base exterior cost + selected options
  const baseExteriorPrice = 4250000;
  const claddingPrice = cladding === 'Teak Wood Slats' ? 180000 : cladding === 'Natural Slate Stone' ? 140000 : cladding === 'Exposed Red Brick' ? 110000 : 0;
  const wallPrice = compoundWall ? 120000 : 0;
  const gatePrice = slidingGate ? 85000 : 0;
  const landscapePrice = landscaping ? 250000 : 0;
  const lightingPrice = exteriorLighting ? 45000 : 0;

  const totalExteriorCost =
    baseExteriorPrice + claddingPrice + wallPrice + gatePrice + landscapePrice + lightingPrice;

  const handleSaveConfig = () => {
    setIsSaved(true);
    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#6B4226', '#D4AF37', '#10B981'],
    });
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleDownloadRender = () => {
    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.7 },
    });
    alert(`Downloading 4K Ultra-HD Architectural Exterior Render (${viewAngle} View • ${lightingMode}) in PNG format.`);
  };

  return (
    <div className="min-h-[700px] flex flex-col lg:flex-row rounded-3xl overflow-hidden shadow-2xl border border-[#D5C3B9] bg-[#EDE0D0]">
      {/* 3D Exterior Viewport */}
      <section className="flex-1 relative flex flex-col bg-[#1A1816] overflow-hidden min-h-[460px] lg:min-h-[640px]">
        {/* Main 3D Render Canvas */}
        <div className="relative w-full h-full flex-1 overflow-hidden group">
          <img
            src={getActiveExteriorImage()}
            alt={`3D House Exterior - ${viewAngle} View (${lightingMode})`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.015]"
          />

          {/* Color wash tint overlay to preview paint nuances */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-color transition-opacity duration-500"
            style={{
              backgroundColor: selectedPaintHex,
              opacity: selectedPaintHex === '#E5E0D8' ? 0 : 0.12,
            }}
          />

          {/* Ambient Vignette & Shadow gradient for cinematic depth */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        </div>

        {/* Top Floating Controls: Camera View Angles */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md rounded-full shadow-2xl p-1.5 flex items-center gap-1 z-10 border border-white/80">
          {(['Front', 'Side', 'Back', 'Top'] as const).map((angle) => {
            const isCurrent = viewAngle === angle;
            return (
              <button
                key={angle}
                onClick={() => setViewAngle(angle)}
                className={`px-4 py-1.5 rounded-full font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                  isCurrent
                    ? 'bg-[#502C12] text-white shadow-sm ring-1 ring-[#D4AF37]/50'
                    : 'text-[#51443D] hover:bg-[#F5EFE6]'
                }`}
              >
                {angle === 'Front' && <span>Front Elevation</span>}
                {angle === 'Side' && <span>Side Angle</span>}
                {angle === 'Back' && <span>Rear Garden</span>}
                {angle === 'Top' && <span>Bird's Eye (Rooftop)</span>}
              </button>
            );
          })}
        </div>

        {/* Top Right: Render Metadata Tag */}
        <div className="absolute top-5 right-5 z-10 hidden sm:flex items-center gap-2 bg-black/65 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white text-xs border border-white/20">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[11px] font-bold tracking-wide">4K Real-time Unreal 5 Render</span>
        </div>

        {/* Bottom Floating Bar: Lighting Time-of-Day Switcher & Walkthrough Link */}
        <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-wrap items-center justify-between gap-3">
          {/* Lighting Mode Switcher */}
          <div className="bg-black/75 backdrop-blur-md rounded-2xl p-1.5 flex items-center gap-1 border border-white/20 shadow-xl">
            <span className="text-[10px] uppercase font-bold text-stone-300 px-2 hidden sm:inline">Lighting:</span>
            <button
              onClick={() => setLightingMode('Daylight')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                lightingMode === 'Daylight'
                  ? 'bg-[#D4AF37] text-[#502C12] shadow-xs'
                  : 'text-stone-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Sun size={13} />
              <span>Daylight</span>
            </button>
            <button
              onClick={() => setLightingMode('Golden Hour')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                lightingMode === 'Golden Hour'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-stone-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Sunset size={13} />
              <span>Golden Hour</span>
            </button>
            <button
              onClick={() => setLightingMode('Twilight')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                lightingMode === 'Twilight'
                  ? 'bg-indigo-900 text-indigo-100 shadow-xs border border-indigo-500/50'
                  : 'text-stone-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Moon size={13} />
              <span>Twilight Glow</span>
            </button>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadRender}
              className="flex items-center gap-1.5 bg-black/70 hover:bg-black/90 backdrop-blur-md text-white px-3.5 py-2 rounded-2xl shadow-xl transition-all text-xs font-bold border border-white/20 cursor-pointer"
              title="Download High-Res 4K Blueprint Render"
            >
              <Download size={14} className="text-[#D4AF37]" />
              <span className="hidden sm:inline">Export 4K PNG</span>
            </button>

            <button
              onClick={() => onNavigate('walkthrough')}
              className="flex items-center gap-2 bg-white/95 hover:bg-white backdrop-blur-md text-[#502C12] px-4 py-2 rounded-2xl shadow-2xl hover:scale-105 transition-all text-xs font-bold border border-white/80 cursor-pointer"
            >
              <Video size={15} className="text-[#6B4226]" />
              <span>360° Walkthrough</span>
            </button>
          </div>
        </div>
      </section>

      {/* Configuration Sidebar (Right) */}
      <section className="w-full lg:w-[410px] bg-white shadow-2xl overflow-y-auto flex-shrink-0 z-10 border-t lg:border-t-0 lg:border-l border-[#E7E2D9] flex flex-col max-h-[85vh] lg:max-h-none">
        {/* Estimate Widget Sticky Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md z-20 p-5 border-b border-[#E7E2D9]">
          <div className="flex justify-between items-start mb-1">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B5E3C]">Villa Exterior Cost</span>
              <h3 className="font-bold text-base text-[#1D1B16] font-display">Customized Build Estimate</h3>
            </div>
            <span title="Calculated with Indian CPWD rate + exterior finishes" className="text-[#83746C] cursor-help">
              <Info size={16} />
            </span>
          </div>

          <div className="flex items-baseline gap-2 mt-1">
            <div className="text-3xl font-bold text-[#502C12] tracking-tight font-display">
              ₹{(totalExteriorCost / 100000).toFixed(2)} <span className="text-lg font-semibold text-[#83746C]">Lakh</span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              ✓ NBC 2016 Compliant
            </span>
          </div>
          <p className="text-xs text-[#83746C] mt-1">Includes 3D elevation finishes, compound wall, gate & landscaping</p>

          <button
            onClick={handleSaveConfig}
            className={`w-full mt-3 py-3 rounded-2xl font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
              isSaved
                ? 'bg-emerald-700 text-white shadow-emerald-700/20'
                : 'bg-[#502C12] hover:bg-[#6B4226] text-white active:scale-98'
            }`}
          >
            {isSaved ? (
              <>
                <CheckCircle size={16} /> Configuration Saved to BOQ!
              </>
            ) : (
              <>
                <Save size={16} /> Save Exterior Specification
              </>
            )}
          </button>
        </div>

        {/* Scrollable Finish Packages & Components */}
        <div className="p-5 space-y-6 flex-1 bg-[#FAF7F2]">
          {/* Architectural Elevation Theme */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Compass size={16} className="text-[#805533]" />
                <h4 className="font-bold text-xs text-[#1D1B16] uppercase tracking-wide">Elevation Architectural Style</h4>
              </div>
              <span className="text-[10px] font-bold text-[#6B4226]">Indian Contemporary</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(['Contemporary Duplex', 'Tropical Minimal', 'Heritage Fusion'] as const).map((style) => (
                <button
                  key={style}
                  onClick={() => setElevationStyle(style)}
                  className={`p-2.5 rounded-xl border text-center text-[11px] font-bold transition-all cursor-pointer ${
                    elevationStyle === style
                      ? 'bg-[#502C12] text-white border-[#502C12] shadow-xs'
                      : 'bg-white text-[#51443D] border-[#D5C3B9] hover:bg-[#FAF7F2]'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          <hr className="border-[#D9C5B2]/60" />

          {/* Finish Packages */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Paintbrush size={16} className="text-[#805533]" />
              <h4 className="font-bold text-xs text-[#1D1B16] uppercase tracking-wide">Exterior Paint & Wall Finishes</h4>
            </div>

            {/* Paint Option */}
            <div className="p-3.5 rounded-2xl bg-white border border-[#D5C3B9] space-y-2.5 shadow-xs">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[#4A3121]">Weatherproof Exterior Paint</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#EDE0D0] text-[#735C00]">
                  Asian Paints Apex Ultima (10-Yr Warranty)
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-1 overflow-x-auto pb-1">
                {paintColors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setSelectedPaintHex(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`w-9 h-9 rounded-full shadow-inner transition-all shrink-0 cursor-pointer ${
                      selectedPaintHex === c.hex
                        ? 'ring-2 ring-[#502C12] ring-offset-2 scale-110 shadow-md'
                        : 'hover:scale-105 border border-black/15'
                    }`}
                    title={c.name}
                  />
                ))}
              </div>

              <div className="text-[11px] text-[#8B5E3C] flex items-center justify-between pt-1 border-t border-[#D9C5B2]/40">
                <span>Selected Shade:</span>
                <span className="font-bold text-[#4A3121]">
                  {paintColors.find((p) => p.hex === selectedPaintHex)?.name || 'Custom'}
                </span>
              </div>
            </div>

            {/* Cladding Swatches */}
            <div className="p-3.5 rounded-2xl bg-white border border-[#D5C3B9] space-y-2.5 shadow-xs">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[#4A3121]">Facade Feature Cladding</span>
                <span className="text-[10px] font-bold text-[#6B4226]">{cladding}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div
                  onClick={() => setCladding('Teak Wood Slats')}
                  className={`p-3 rounded-xl bg-[#FAF7F2] cursor-pointer relative border-2 transition-all flex flex-col justify-between h-20 ${
                    cladding === 'Teak Wood Slats'
                      ? 'border-[#502C12] shadow-md ring-2 ring-[#502C12]/20 bg-[#F5EFE6]'
                      : 'border-[#D9C5B2] hover:border-[#805533]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#4A3121]">Teak Wood Louvers</span>
                    {cladding === 'Teak Wood Slats' && <CheckCircle size={14} className="text-[#6B4226]" />}
                  </div>
                  <span className="text-[10px] font-bold text-[#6B4226]">+₹1.80 Lakh</span>
                </div>

                <div
                  onClick={() => setCladding('Natural Slate Stone')}
                  className={`p-3 rounded-xl bg-[#FAF7F2] cursor-pointer relative border-2 transition-all flex flex-col justify-between h-20 ${
                    cladding === 'Natural Slate Stone'
                      ? 'border-[#502C12] shadow-md ring-2 ring-[#502C12]/20 bg-[#F5EFE6]'
                      : 'border-[#D9C5B2] hover:border-[#805533]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#4A3121]">Natural Slate Stone</span>
                    {cladding === 'Natural Slate Stone' && <CheckCircle size={14} className="text-[#6B4226]" />}
                  </div>
                  <span className="text-[10px] font-bold text-[#6B4226]">+₹1.40 Lakh</span>
                </div>

                <div
                  onClick={() => setCladding('Exposed Red Brick')}
                  className={`p-3 rounded-xl bg-[#FAF7F2] cursor-pointer relative border-2 transition-all flex flex-col justify-between h-20 ${
                    cladding === 'Exposed Red Brick'
                      ? 'border-[#502C12] shadow-md ring-2 ring-[#502C12]/20 bg-[#F5EFE6]'
                      : 'border-[#D9C5B2] hover:border-[#805533]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#4A3121]">Wire-cut Red Brick</span>
                    {cladding === 'Exposed Red Brick' && <CheckCircle size={14} className="text-[#6B4226]" />}
                  </div>
                  <span className="text-[10px] font-bold text-[#6B4226]">+₹1.10 Lakh</span>
                </div>

                <div
                  onClick={() => setCladding('None')}
                  className={`p-3 rounded-xl bg-[#FAF7F2] cursor-pointer relative border-2 transition-all flex flex-col justify-between h-20 ${
                    cladding === 'None'
                      ? 'border-[#502C12] shadow-md ring-2 ring-[#502C12]/20 bg-[#F5EFE6]'
                      : 'border-[#D9C5B2] hover:border-[#805533]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#4A3121]">Smooth Plaster Only</span>
                    {cladding === 'None' && <CheckCircle size={14} className="text-[#6B4226]" />}
                  </div>
                  <span className="text-[10px] font-bold text-stone-500">₹0 (Included)</span>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-[#D9C5B2]/60" />

          {/* Exterior Components Checklist */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Fence size={16} className="text-[#805533]" />
              <h4 className="font-bold text-xs text-[#1D1B16] uppercase tracking-wide">Boundary & Landscaping Elements</h4>
            </div>

            <div className="space-y-2">
              <label
                onClick={() => setCompoundWall(!compoundWall)}
                className="flex items-center justify-between p-3 rounded-2xl bg-white border border-[#D5C3B9] hover:border-[#805533] cursor-pointer transition-all shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center text-white transition-colors ${
                      compoundWall ? 'bg-[#502C12] border-[#502C12]' : 'border-[#D5C3B9] bg-white'
                    }`}
                  >
                    {compoundWall && <Check size={14} />}
                  </div>
                  <span className="text-xs font-bold text-[#4A3121]">Compound Wall (Modern Louvered Design)</span>
                </div>
                <span className="text-xs font-bold text-[#6B4226]">+₹1.20L</span>
              </label>

              <label
                onClick={() => setSlidingGate(!slidingGate)}
                className="flex items-center justify-between p-3 rounded-2xl bg-white border border-[#D5C3B9] hover:border-[#805533] cursor-pointer transition-all shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center text-white transition-colors ${
                      slidingGate ? 'bg-[#502C12] border-[#502C12]' : 'border-[#D5C3B9] bg-white'
                    }`}
                  >
                    {slidingGate && <Check size={14} />}
                  </div>
                  <span className="text-xs font-bold text-[#4A3121]">Laser Cut Sliding Metal Gate</span>
                </div>
                <span className="text-xs font-bold text-[#6B4226]">+₹85k</span>
              </label>

              <label
                onClick={() => setLandscaping(!landscaping)}
                className="flex items-center justify-between p-3 rounded-2xl bg-white border border-[#D5C3B9] hover:border-[#805533] cursor-pointer transition-all shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center text-white transition-colors ${
                      landscaping ? 'bg-[#502C12] border-[#502C12]' : 'border-[#D5C3B9] bg-white'
                    }`}
                  >
                    {landscaping && <Check size={14} />}
                  </div>
                  <span className="text-xs font-bold text-[#4A3121]">Premium Landscaping & Front Lawn</span>
                </div>
                <span className="text-xs font-bold text-[#6B4226]">+₹2.50L</span>
              </label>

              <label
                onClick={() => setExteriorLighting(!exteriorLighting)}
                className="flex items-center justify-between p-3 rounded-2xl bg-white border border-[#D5C3B9] hover:border-[#805533] cursor-pointer transition-all shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center text-white transition-colors ${
                      exteriorLighting ? 'bg-[#502C12] border-[#502C12]' : 'border-[#D5C3B9] bg-white'
                    }`}
                  >
                    {exteriorLighting && <Check size={14} />}
                  </div>
                  <span className="text-xs font-bold text-[#4A3121]">Pathway & Facade Warm Uplighters</span>
                </div>
                <span className="text-xs font-bold text-[#6B4226]">+₹45k</span>
              </label>
            </div>
          </div>

          <hr className="border-[#D9C5B2]/60" />

          {/* Roof Architecture */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Layers size={16} className="text-[#805533]" />
              <h4 className="font-bold text-xs text-[#1D1B16] uppercase tracking-wide">Roof Architecture & Terrace</h4>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['Terrace with Pergola', 'Mangalore Sloped Tile', 'Modern Flat Concrete', 'Green Roof'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRoofType(r)}
                  className={`p-2.5 rounded-xl border text-left text-[11px] font-bold transition-all cursor-pointer ${
                    roofType === r
                      ? 'bg-[#502C12] text-white border-[#502C12] shadow-xs'
                      : 'bg-white text-[#51443D] border-[#D5C3B9] hover:bg-[#FAF7F2]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
