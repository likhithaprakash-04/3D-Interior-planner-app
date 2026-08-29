import React, { useState } from 'react';
import { FloorPlan, ActiveTab, UserProfile } from '../types';
import { MOCK_FLOOR_PLANS } from '../data/mockData';
import { useI18n } from '../context/I18nContext';
import {
  FileText,
  Compass,
  Box,
  Download,
  Sliders,
  Check,
  Columns,
  X,
  Sparkles,
  ArrowRight,
  Edit3,
  Layers,
  Zap,
  Droplets,
  Wind,
  Eye,
  Maximize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Ruler,
  Grid,
  Palette,
  Share2,
  Printer,
  ChevronRight,
  Info,
  CheckCircle2,
  Building,
} from 'lucide-react';

interface FloorPlansViewProps {
  user: UserProfile;
  selectedPlan: FloorPlan;
  onSelectPlan: (plan: FloorPlan) => void;
  onNavigate: (tab: ActiveTab, params?: any) => void;
}

type BlueprintTheme = 'classic_blue' | 'parchment_architectural' | 'cad_dark' | 'minimal_light';
type FloorLevel = 'ground' | 'first' | 'terrace';

interface RoomData {
  id: string;
  name: string;
  category: 'Living' | 'Bedroom' | 'Kitchen' | 'Pooja' | 'Dining' | 'Verandah' | 'Courtyard' | 'Bath';
  dimensions: string;
  areaSqFt: number;
  vastuZone: string;
  vastuRating: 'Ideal' | 'Good' | 'Acceptable';
  flooringMaterial: string;
  daylightLux: number;
  notes: string;
  rect: { x: number; y: number; width: number; height: number };
}

export const FloorPlansView: React.FC<FloorPlansViewProps> = ({
  user,
  selectedPlan,
  onSelectPlan,
  onNavigate,
}) => {
  const { t } = useI18n();

  // Studio Mode: 'cad_studio' or 'catalogue_grid'
  const [viewMode, setViewMode] = useState<'cad_studio' | 'catalogue_grid'>('cad_studio');
  const [currentPlan, setCurrentPlan] = useState<FloorPlan>(selectedPlan || MOCK_FLOOR_PLANS[0]);
  const [selectedFloor, setSelectedFloor] = useState<FloorLevel>('ground');
  const [theme, setTheme] = useState<BlueprintTheme>('parchment_architectural');
  const [isIsometric, setIsIsometric] = useState<boolean>(false);

  // Zoom & Pan state
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [selectedRoom, setSelectedRoom] = useState<RoomData | null>(null);

  // Layer Visibility
  const [layers, setLayers] = useState({
    dimensions: true,
    furniture: true,
    electrical: false,
    plumbing: false,
    vastuGrid: true,
    airflow: false,
    columnGrid: true,
  });

  // Filters for catalogue
  const [bhkFilter, setBhkFilter] = useState<string>('All');
  const [facingFilter, setFacingFilter] = useState<string>('All');
  const [comparisonList, setComparisonList] = useState<FloorPlan[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);

  // Interactive Rooms for the Active CAD Drawing
  const roomsGroundFloor: RoomData[] = [
    {
      id: 'rm-verandah',
      name: 'Poomukham / Entrance Verandah',
      category: 'Verandah',
      dimensions: '14\'0" × 7\'6"',
      areaSqFt: 105,
      vastuZone: 'East (Surya Ingress)',
      vastuRating: 'Ideal',
      flooringMaterial: 'Fired Terracotta Cotto Tiles',
      daylightLux: 850,
      notes: 'Welcoming pillared semi-outdoor transition capturing early dawn light.',
      rect: { x: 40, y: 380, width: 220, height: 100 },
    },
    {
      id: 'rm-foyer',
      name: 'Main Foyer & Threshold',
      category: 'Living',
      dimensions: '8\'6" × 10\'0"',
      areaSqFt: 85,
      vastuZone: 'East (Main Door Threshold)',
      vastuRating: 'Ideal',
      flooringMaterial: 'Honed Roman Travertine',
      daylightLux: 520,
      notes: 'Carved teakwood double door with brass bell threshold accents.',
      rect: { x: 260, y: 380, width: 140, height: 100 },
    },
    {
      id: 'rm-living',
      name: 'Double-Height Grand Living',
      category: 'Living',
      dimensions: '18\'0" × 22\'6"',
      areaSqFt: 405,
      vastuZone: 'North-East (Ishan Prana)',
      vastuRating: 'Ideal',
      flooringMaterial: 'Bookmatched Italian Statuario Marble',
      daylightLux: 680,
      notes: 'Generous volume connecting seamlessly to the central green courtyard.',
      rect: { x: 40, y: 160, width: 360, height: 220 },
    },
    {
      id: 'rm-courtyard',
      name: 'Brahma Sthana Courtyard',
      category: 'Courtyard',
      dimensions: '12\'0" × 12\'0"',
      areaSqFt: 144,
      vastuZone: 'Center (Brahma Mandala)',
      vastuRating: 'Ideal',
      flooringMaterial: 'River Pebble Inlay & Brass Water Bowl',
      daylightLux: 1200,
      notes: 'Open-to-sky passive cooling lung keeping the entire home 5°C cooler.',
      rect: { x: 400, y: 220, width: 180, height: 180 },
    },
    {
      id: 'rm-pooja',
      name: 'Pooja Mandir',
      category: 'Pooja',
      dimensions: '7\'0" × 8\'6"',
      areaSqFt: 60,
      vastuZone: 'North-East Ishan Corner',
      vastuRating: 'Ideal',
      flooringMaterial: 'Pure Makrana White Marble',
      daylightLux: 410,
      notes: 'East-facing marble altar designed for serene Vedic meditation vibrations.',
      rect: { x: 40, y: 40, width: 140, height: 120 },
    },
    {
      id: 'rm-dining',
      name: 'Formal Dining Hall',
      category: 'Dining',
      dimensions: '14\'0" × 16\'0"',
      areaSqFt: 224,
      vastuZone: 'West / North-West (Varuna)',
      vastuRating: 'Good',
      flooringMaterial: 'Honed Kota Stone with Brass Trims',
      daylightLux: 550,
      notes: '8-seater solid teakwood dining table overlooking courtyard water basin.',
      rect: { x: 180, y: 40, width: 220, height: 120 },
    },
    {
      id: 'rm-kitchen',
      name: 'Modular Island Kitchen',
      category: 'Kitchen',
      dimensions: '14\'6" × 12\'0"',
      areaSqFt: 174,
      vastuZone: 'South-East (Agneya Fire Corner)',
      vastuRating: 'Ideal',
      flooringMaterial: 'Anti-Skid Full-Body Vitrified Slate',
      daylightLux: 590,
      notes: 'East-facing cooking hob position with direct utility court access.',
      rect: { x: 580, y: 40, width: 220, height: 180 },
    },
    {
      id: 'rm-master1',
      name: 'Master Suite 1 (Parents)',
      category: 'Bedroom',
      dimensions: '16\'0" × 18\'6"',
      areaSqFt: 296,
      vastuZone: 'South-West (Nairutya Earth Stability)',
      vastuRating: 'Ideal',
      flooringMaterial: 'Engineered Teakwood Flooring',
      daylightLux: 460,
      notes: 'Heavy solid wood wardrobe on South wall and bed headrest towards South.',
      rect: { x: 580, y: 220, width: 220, height: 260 },
    },
  ];

  const currentRooms = roomsGroundFloor;

  // Blueprint Themes Configuration
  const themeStyles = {
    parchment_architectural: {
      bg: '#F5EFE6',
      grid: '#E4D7C5',
      wallFill: '#3D2314',
      wallStroke: '#25150B',
      roomFill: '#FAF7F2',
      roomHover: '#F0E5D5',
      roomActive: '#E8D5BF',
      textMain: '#2A180E',
      textMuted: '#705E51',
      dimensionColor: '#A03B1F',
      vastuStroke: 'rgba(212, 175, 55, 0.45)',
    },
    classic_blue: {
      bg: '#0F2C59',
      grid: '#1B3E75',
      wallFill: '#FFFFFF',
      wallStroke: '#C0D5FA',
      roomFill: '#14386D',
      roomHover: '#1B478A',
      roomActive: '#2358A6',
      textMain: '#FFFFFF',
      textMuted: '#93B5E8',
      dimensionColor: '#FFD700',
      vastuStroke: 'rgba(255, 215, 0, 0.35)',
    },
    cad_dark: {
      bg: '#181A20',
      grid: '#262930',
      wallFill: '#4E9F3D',
      wallStroke: '#3E8330',
      roomFill: '#22252C',
      roomHover: '#2C3039',
      roomActive: '#363C47',
      textMain: '#E2E8F0',
      textMuted: '#94A3B8',
      dimensionColor: '#38BDF8',
      vastuStroke: 'rgba(56, 189, 248, 0.35)',
    },
    minimal_light: {
      bg: '#FFFFFF',
      grid: '#F1F5F9',
      wallFill: '#0F172A',
      wallStroke: '#000000',
      roomFill: '#F8FAFC',
      roomHover: '#F1F5F9',
      roomActive: '#E2E8F0',
      textMain: '#0F172A',
      textMuted: '#64748B',
      dimensionColor: '#EF4444',
      vastuStroke: 'rgba(234, 179, 8, 0.4)',
    },
  };

  const currentTheme = themeStyles[theme];

  const handleDownloadBlueprintCAD = () => {
    const textContent = `BuildMyHome 3D - Architectural CAD Blueprint Export
=====================================================
Plan Name: ${currentPlan.title}
Configuration: ${currentPlan.bhk} • ${currentPlan.floors}
Built-up Area: ${currentPlan.builtUpAreaSqFt} sq.ft
Plot Dimension: ${currentPlan.plotDimensions}
Orientation: ${currentPlan.facing}
Vastu Compliance: ${currentPlan.vastuScore}%
Floor Level: ${selectedFloor.toUpperCase()}

ROOM SCHEDULE & DIMENSIONS:
${currentRooms.map((r, i) => `${i + 1}. ${r.name.padEnd(30)} | ${r.dimensions.padEnd(14)} | ${r.areaSqFt} sq.ft | ${r.vastuZone}`).join('\n')}

ESTIMATED STRUCTURAL COST: ₹${(currentPlan.estimatedCost / 100000).toFixed(2)} Lakhs
Exported on: ${new Date().toLocaleDateString('en-IN')}
Certified by: BuildMyHome Registered Municipal Architects
`;
    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentPlan.title.replace(/\s+/g, '_')}_CAD_Blueprint.txt`;
    a.click();
  };

  const toggleCompare = (plan: FloorPlan) => {
    if (comparisonList.some((p) => p.id === plan.id)) {
      setComparisonList(comparisonList.filter((p) => p.id !== plan.id));
    } else {
      if (comparisonList.length >= 3) {
        alert('You can compare up to 3 plans simultaneously.');
        return;
      }
      setComparisonList([...comparisonList, plan]);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header & Mode Switcher */}
      <div className="bg-gradient-to-r from-[#FAF7F2] to-[#EDE0D0] p-5 sm:p-6 rounded-3xl border border-[#D9C5B2] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B4226] text-white text-xs font-bold mb-2 shadow-2xs">
            <FileText size={13} className="text-[#D4AF37]" />
            <span>Interactive 2D CAD &amp; Spatial Blueprint Studio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#3D2314] font-serif">
            2D Architectural Floor Plans
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5E54] mt-0.5">
            Precision vector blueprint CAD with multi-layer overlays, room inspections, Vastu grids, and 3D sync.
          </p>
        </div>

        {/* View Mode Switcher (Interactive CAD Studio vs Catalogue) */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white/90 backdrop-blur-md p-1 rounded-2xl border border-[#D9C5B2] shadow-2xs">
            <button
              onClick={() => setViewMode('cad_studio')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'cad_studio'
                  ? 'bg-[#502C12] text-white shadow-2xs'
                  : 'text-[#6B5E54] hover:bg-[#F5EFE6]'
              }`}
            >
              <Grid size={14} />
              <span>Interactive CAD Studio</span>
            </button>
            <button
              onClick={() => setViewMode('catalogue_grid')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'catalogue_grid'
                  ? 'bg-[#502C12] text-white shadow-2xs'
                  : 'text-[#6B5E54] hover:bg-[#F5EFE6]'
              }`}
            >
              <Layers size={14} />
              <span>Browse All Plans ({MOCK_FLOOR_PLANS.length})</span>
            </button>
          </div>

          {comparisonList.length > 0 && (
            <button
              onClick={() => setIsCompareOpen(true)}
              className="px-4 py-2 rounded-2xl bg-[#D4AF37] text-[#241A00] font-extrabold text-xs shadow-md flex items-center gap-1.5 animate-bounce cursor-pointer"
            >
              <Columns size={14} /> Compare ({comparisonList.length})
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. INTERACTIVE CAD BLUEPRINT STUDIO */}
      {/* ========================================================================= */}
      {viewMode === 'cad_studio' && (
        <div className="space-y-6">
          {/* Top Control Bar: Floor Level + Themes + Layers + 3D Sync */}
          <div className="bg-white rounded-2xl p-3 sm:p-4 border border-[#D9C5B2] shadow-xs flex flex-wrap items-center justify-between gap-3">
            {/* Left: Floor Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#6B4226] uppercase tracking-wider hidden sm:inline">
                Floor Level:
              </span>
              <div className="flex bg-[#F5EFE6] p-1 rounded-xl border border-[#D9C5B2]">
                {[
                  { id: 'ground', label: 'Ground Floor (G)' },
                  { id: 'first', label: 'First Floor (L1)' },
                  { id: 'terrace', label: 'Terrace & Solar Roof' },
                ].map((fl) => (
                  <button
                    key={fl.id}
                    onClick={() => setSelectedFloor(fl.id as FloorLevel)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedFloor === fl.id
                        ? 'bg-[#6B4226] text-white shadow-2xs'
                        : 'text-[#6B5E54] hover:text-[#3D2314]'
                    }`}
                  >
                    {fl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Middle: Theme Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#6B4226] hidden md:inline">Theme:</span>
              <div className="flex gap-1">
                {[
                  { id: 'parchment_architectural', label: 'Parchment', color: '#F5EFE6' },
                  { id: 'classic_blue', label: 'Blueprint', color: '#0F2C59' },
                  { id: 'cad_dark', label: 'Dark CAD', color: '#181A20' },
                  { id: 'minimal_light', label: 'Minimal', color: '#FFFFFF' },
                ].map((th) => (
                  <button
                    key={th.id}
                    onClick={() => setTheme(th.id as BlueprintTheme)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                      theme === th.id
                        ? 'bg-[#502C12] text-white border-[#502C12] shadow-2xs'
                        : 'bg-white text-[#6B5E54] border-[#D9C5B2] hover:bg-[#F5EFE6]'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: th.color }}
                    />
                    <span>{th.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Isometric & Export Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsIsometric(!isIsometric)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                  isIsometric
                    ? 'bg-[#D4AF37] text-[#241A00] border-[#D4AF37] shadow-2xs'
                    : 'bg-[#F5EFE6] text-[#6B4226] border-[#D9C5B2] hover:bg-[#EDE0D0]'
                }`}
                title="Toggle 2.5D Isometric Extrusion"
              >
                <Box size={14} />
                <span>{isIsometric ? 'Isometric 2.5D ON' : '2D Orthographic'}</span>
              </button>

              <button
                onClick={handleDownloadBlueprintCAD}
                className="p-2 rounded-xl bg-[#F5EFE6] hover:bg-[#EDE0D0] text-[#6B4226] border border-[#D9C5B2] transition-colors cursor-pointer"
                title="Download Vector CAD / TXT Spec Sheet"
              >
                <Download size={16} />
              </button>

              <button
                onClick={() => onNavigate('interior')}
                className="px-3.5 py-1.5 rounded-xl bg-[#6B4226] hover:bg-[#502C12] text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Box size={14} className="text-[#D4AF37]" />
                <span>Open in 3D Studio</span>
              </button>
            </div>
          </div>

          {/* Main Blueprint Studio Workspace: Interactive Canvas + Live Room Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            {/* Left: Layer Toggles & Plot Info (1 col) */}
            <div className="space-y-4">
              {/* Layer Controls Panel */}
              <div className="bg-white rounded-3xl p-5 border border-[#D9C5B2] shadow-xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#EDE0D0]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6B4226] flex items-center gap-1.5">
                    <Layers size={14} /> CAD Layers
                  </span>
                  <span className="text-[10px] text-[#8B5E3C] font-semibold">Active: 6</span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAF7F2] cursor-pointer">
                    <span className="flex items-center gap-2 text-[#4A3121] font-medium">
                      <Ruler size={14} className="text-[#A03B1F]" /> Dimension Lines
                    </span>
                    <input
                      type="checkbox"
                      checked={layers.dimensions}
                      onChange={(e) => setLayers({ ...layers, dimensions: e.target.checked })}
                      className="accent-[#6B4226] rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAF7F2] cursor-pointer">
                    <span className="flex items-center gap-2 text-[#4A3121] font-medium">
                      <Box size={14} className="text-[#6B4226]" /> Furniture Layout
                    </span>
                    <input
                      type="checkbox"
                      checked={layers.furniture}
                      onChange={(e) => setLayers({ ...layers, furniture: e.target.checked })}
                      className="accent-[#6B4226] rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAF7F2] cursor-pointer">
                    <span className="flex items-center gap-2 text-[#4A3121] font-medium">
                      <Compass size={14} className="text-[#D4AF37]" /> Vastu Purusha Mandala
                    </span>
                    <input
                      type="checkbox"
                      checked={layers.vastuGrid}
                      onChange={(e) => setLayers({ ...layers, vastuGrid: e.target.checked })}
                      className="accent-[#6B4226] rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAF7F2] cursor-pointer">
                    <span className="flex items-center gap-2 text-[#4A3121] font-medium">
                      <Zap size={14} className="text-amber-500" /> Electrical &amp; Conduit
                    </span>
                    <input
                      type="checkbox"
                      checked={layers.electrical}
                      onChange={(e) => setLayers({ ...layers, electrical: e.target.checked })}
                      className="accent-[#6B4226] rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAF7F2] cursor-pointer">
                    <span className="flex items-center gap-2 text-[#4A3121] font-medium">
                      <Droplets size={14} className="text-sky-500" /> Plumbing &amp; Waste Stack
                    </span>
                    <input
                      type="checkbox"
                      checked={layers.plumbing}
                      onChange={(e) => setLayers({ ...layers, plumbing: e.target.checked })}
                      className="accent-[#6B4226] rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2 rounded-xl hover:bg-[#FAF7F2] cursor-pointer">
                    <span className="flex items-center gap-2 text-[#4A3121] font-medium">
                      <Wind size={14} className="text-emerald-500" /> Natural Airflow Vectors
                    </span>
                    <input
                      type="checkbox"
                      checked={layers.airflow}
                      onChange={(e) => setLayers({ ...layers, airflow: e.target.checked })}
                      className="accent-[#6B4226] rounded cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              {/* Active Plan Meta Card */}
              <div className="bg-[#FAF7F2] rounded-3xl p-5 border border-[#D9C5B2] shadow-xs space-y-3">
                <div>
                  <span className="text-[10px] font-bold text-[#8B5E3C] uppercase tracking-wider">
                    Current Active Blueprint
                  </span>
                  <h3 className="font-serif text-base font-bold text-[#3D2314] mt-0.5">
                    {currentPlan.title}
                  </h3>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#6B5E54]">Carpet Area:</span>
                    <strong className="text-[#3D2314]">{currentPlan.builtUpAreaSqFt} sq.ft</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B5E54]">Plot Fit:</span>
                    <strong className="text-[#3D2314]">{currentPlan.plotDimensions}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B5E54]">Facing:</span>
                    <strong className="text-[#6B4226]">{currentPlan.facing}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B5E54]">Vastu Score:</span>
                    <strong className="text-emerald-800 font-extrabold">{currentPlan.vastuScore}% Aligned</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B5E54]">Est. Construction:</span>
                    <strong className="text-[#3D2314]">₹{(currentPlan.estimatedCost / 100000).toFixed(1)} Lakhs</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle: Interactive SVG Blueprint Canvas (2 cols) */}
            <div className="lg:col-span-2 space-y-3">
              <div
                className="relative rounded-3xl overflow-hidden border-2 shadow-2xl transition-all min-h-[540px] flex items-center justify-center select-none"
                style={{
                  backgroundColor: currentTheme.bg,
                  borderColor: theme === 'classic_blue' ? '#255496' : '#D9C5B2',
                }}
              >
                {/* Canvas Zoom Toolbar */}
                <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-white/90 backdrop-blur-md p-1 rounded-xl border border-[#D9C5B2] shadow-md">
                  <button
                    onClick={() => setZoomLevel((prev) => Math.min(prev + 0.15, 1.8))}
                    className="p-1.5 rounded-lg hover:bg-[#F5EFE6] text-[#3D2314] transition-colors cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn size={15} />
                  </button>
                  <span className="text-[10.5px] font-mono font-bold text-[#6B4226] px-1">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    onClick={() => setZoomLevel((prev) => Math.max(prev - 0.15, 0.7))}
                    className="p-1.5 rounded-lg hover:bg-[#F5EFE6] text-[#3D2314] transition-colors cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut size={15} />
                  </button>
                  <button
                    onClick={() => {
                      setZoomLevel(1);
                      setSelectedRoom(null);
                    }}
                    className="p-1.5 rounded-lg hover:bg-[#F5EFE6] text-[#3D2314] transition-colors cursor-pointer"
                    title="Reset View"
                  >
                    <RotateCcw size={15} />
                  </button>
                </div>

                {/* Compass Marker */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#D9C5B2] shadow-md">
                  <Compass size={16} className="text-[#A03B1F] animate-spin-slow" />
                  <div className="text-[11px] font-bold text-[#3D2314]">
                    Facing: <span className="text-[#A03B1F]">{currentPlan.facing}</span>
                  </div>
                </div>

                {/* SVG Blueprint Canvas */}
                <div
                  className="transition-transform duration-200 ease-out origin-center p-6 w-full flex items-center justify-center"
                  style={{
                    transform: `scale(${zoomLevel}) ${isIsometric ? 'rotateX(35deg) rotateZ(-25deg) scale(0.95)' : ''}`,
                  }}
                >
                  <svg
                    viewBox="0 0 840 520"
                    className="w-full max-w-[760px] h-auto drop-shadow-xl"
                    style={{ fontFeatureSettings: '"tnum"' }}
                  >
                    {/* Background Grid Pattern */}
                    <defs>
                      <pattern id="grid-pat" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke={currentTheme.grid}
                          strokeWidth="0.8"
                        />
                      </pattern>
                      {/* Linear Gradient for Courtyard */}
                      <linearGradient id="courtyard-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10B981" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>

                    <rect width="840" height="520" fill="url(#grid-pat)" />

                    {/* Vastu 9-Zone Energetic Overlay (if enabled) */}
                    {layers.vastuGrid && (
                      <g stroke={currentTheme.vastuStroke} strokeWidth="1" strokeDasharray="4 4" fill="none">
                        <line x1="280" y1="20" x2="280" y2="500" />
                        <line x1="560" y1="20" x2="560" y2="500" />
                        <line x1="20" y1="180" x2="820" y2="180" />
                        <line x1="20" y1="340" x2="820" y2="340" />

                        <text x="50" y="35" fill="#D4AF37" fontSize="10" fontWeight="bold">ISHAN (NE)</text>
                        <text x="680" y="35" fill="#D4AF37" fontSize="10" fontWeight="bold">AGNI (SE)</text>
                        <text x="680" y="495" fill="#D4AF37" fontSize="10" fontWeight="bold">NAIRUTYA (SW)</text>
                        <text x="50" y="495" fill="#D4AF37" fontSize="10" fontWeight="bold">VAYAVYA (NW)</text>
                        <text x="440" y="270" fill="#D4AF37" fontSize="11" fontWeight="bold" textAnchor="middle">BRAHMA STHANA</text>
                      </g>
                    )}

                    {/* Outer Wall Boundary */}
                    <rect
                      x="30"
                      y="30"
                      width="780"
                      height="460"
                      fill="none"
                      stroke={currentTheme.wallStroke}
                      strokeWidth="8"
                      rx="6"
                    />

                    {/* Interactive Rooms */}
                    {currentRooms.map((room) => {
                      const isSelected = selectedRoom?.id === room.id;
                      return (
                        <g
                          key={room.id}
                          onClick={() => setSelectedRoom(room)}
                          className="cursor-pointer transition-all duration-150 group"
                        >
                          {/* Room Base Floor Plate */}
                          <rect
                            x={room.rect.x}
                            y={room.rect.y}
                            width={room.rect.width}
                            height={room.rect.height}
                            fill={
                              room.category === 'Courtyard'
                                ? 'url(#courtyard-grad)'
                                : isSelected
                                ? currentTheme.roomActive
                                : currentTheme.roomFill
                            }
                            stroke={isSelected ? '#A03B1F' : currentTheme.wallStroke}
                            strokeWidth={isSelected ? 3.5 : 2}
                            className="hover:opacity-90 transition-all"
                          />

                          {/* Room Name & Dimensions */}
                          <text
                            x={room.rect.x + room.rect.width / 2}
                            y={room.rect.y + room.rect.height / 2 - 8}
                            textAnchor="middle"
                            fill={currentTheme.textMain}
                            fontSize="11.5"
                            fontWeight="bold"
                            className="pointer-events-none select-none font-serif"
                          >
                            {room.name}
                          </text>

                          <text
                            x={room.rect.x + room.rect.width / 2}
                            y={room.rect.y + room.rect.height / 2 + 10}
                            textAnchor="middle"
                            fill={currentTheme.textMuted}
                            fontSize="10"
                            fontWeight="600"
                            className="pointer-events-none select-none font-mono"
                          >
                            {room.dimensions} ({room.areaSqFt} sq.ft)
                          </text>

                          {/* Vastu Badge Pin inside room */}
                          <circle
                            cx={room.rect.x + 18}
                            cy={room.rect.y + 18}
                            r="8"
                            fill={isSelected ? '#A03B1F' : '#D4AF37'}
                          />
                          <text
                            x={room.rect.x + 18}
                            y={room.rect.y + 21.5}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="8"
                            fontWeight="bold"
                            className="pointer-events-none"
                          >
                            ✓
                          </text>
                        </g>
                      );
                    })}

                    {/* Furniture Layer (Iconic SVG Sketches) */}
                    {layers.furniture && (
                      <g stroke={currentTheme.textMuted} strokeWidth="1.2" fill="none" opacity="0.85">
                        {/* Master Bed in Master Bedroom */}
                        <rect x="640" y="270" width="100" height="110" rx="4" strokeDasharray="3 3" fill="#D9C5B2" fillOpacity="0.2" />
                        <rect x="655" y="275" width="70" height="25" rx="3" stroke="#8B5E3C" />
                        <text x="690" y="340" textAnchor="middle" fontSize="9" fill={currentTheme.textMuted}>King Bed</text>

                        {/* Living L-Sofa */}
                        <path d="M 60 200 L 180 200 L 180 240 L 100 240 L 100 320 L 60 320 Z" fill="#D9C5B2" fillOpacity="0.3" stroke="#8B5E3C" />
                        <circle cx="140" cy="270" r="16" stroke="#8B5E3C" />

                        {/* Dining Table with Chairs */}
                        <rect x="220" y="70" width="140" height="60" rx="6" stroke="#8B5E3C" fill="#D9C5B2" fillOpacity="0.2" />
                        <circle cx="250" cy="60" r="6" stroke="#8B5E3C" />
                        <circle cx="290" cy="60" r="6" stroke="#8B5E3C" />
                        <circle cx="330" cy="60" r="6" stroke="#8B5E3C" />
                        <circle cx="250" cy="140" r="6" stroke="#8B5E3C" />
                        <circle cx="290" cy="140" r="6" stroke="#8B5E3C" />
                        <circle cx="330" cy="140" r="6" stroke="#8B5E3C" />

                        {/* Kitchen Hob & Island Counter */}
                        <rect x="610" y="60" width="160" height="35" stroke="#8B5E3C" fill="#D9C5B2" fillOpacity="0.2" />
                        <circle cx="650" cy="77" r="8" stroke="#A03B1F" />
                        <circle cx="680" cy="77" r="8" stroke="#A03B1F" />
                      </g>
                    )}

                    {/* Dimension Lines Layer */}
                    {layers.dimensions && (
                      <g stroke={currentTheme.dimensionColor} strokeWidth="1.2" fill={currentTheme.dimensionColor}>
                        {/* Top Total Dimension */}
                        <line x1="30" y1="14" x2="810" y2="14" markerStart="url(#arrow)" markerEnd="url(#arrow)" />
                        <line x1="30" y1="8" x2="30" y2="22" />
                        <line x1="810" y1="8" x2="810" y2="22" />
                        <text x="420" y="10" textAnchor="middle" fontSize="9.5" fontWeight="bold">
                          TOTAL WIDTH: 40&apos; 0&quot; (12.19m)
                        </text>

                        {/* Left Total Dimension */}
                        <line x1="14" y1="30" x2="14" y2="490" />
                        <line x1="8" y1="30" x2="22" y2="30" />
                        <line x1="8" y1="490" x2="22" y2="490" />
                        <text x="10" y="260" textAnchor="middle" fontSize="9.5" fontWeight="bold" transform="rotate(-90 10 260)">
                          TOTAL LENGTH: 60&apos; 0&quot; (18.28m)
                        </text>
                      </g>
                    )}

                    {/* Airflow / Cross Ventilation Streamlines Layer */}
                    {layers.airflow && (
                      <g stroke="#10B981" strokeWidth="2" strokeDasharray="6 4" fill="none" opacity="0.9">
                        <path d="M 40 430 Q 200 400 490 310 T 780 130" />
                        <path d="M 120 480 Q 300 350 490 280 T 700 40" />
                        <text x="380" y="360" fill="#047857" fontSize="10" fontWeight="bold">
                          Breeze Draft ➔ 2.4 m/s
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>

              {/* Quick Helper Bar */}
              <div className="flex justify-between items-center text-xs text-[#8B5E3C] px-2">
                <span>💡 Click any room to inspect dimensions, Vastu alignment &amp; material schedule.</span>
                <span className="font-mono text-[#6B4226] font-bold">Scale 1:100 Metric</span>
              </div>
            </div>

            {/* Right: Live Room Inspector & Specification Sheet (1 col) */}
            <div className="space-y-4">
              {selectedRoom ? (
                <div className="bg-white rounded-3xl p-5 border-2 border-[#6B4226] shadow-xl space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-[#EDE0D0]">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#A03B1F]">
                        Room Inspector
                      </span>
                      <h3 className="font-serif text-base font-bold text-[#3D2314]">
                        {selectedRoom.name}
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[10.5px] font-bold">
                      {selectedRoom.vastuRating}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-[#FAF7F2]">
                      <span className="text-[#6B5E54]">Clear Dimensions:</span>
                      <strong className="text-[#3D2314] font-mono">{selectedRoom.dimensions}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#FAF7F2]">
                      <span className="text-[#6B5E54]">Carpet Area:</span>
                      <strong className="text-[#3D2314] font-mono">{selectedRoom.areaSqFt} sq.ft ({Math.round(selectedRoom.areaSqFt * 0.0929)} m²)</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#FAF7F2]">
                      <span className="text-[#6B5E54]">Vastu Zone:</span>
                      <strong className="text-[#6B4226]">{selectedRoom.vastuZone}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#FAF7F2]">
                      <span className="text-[#6B5E54]">Flooring Spec:</span>
                      <strong className="text-[#3D2314]">{selectedRoom.flooringMaterial}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#FAF7F2]">
                      <span className="text-[#6B5E54]">Natural Daylight:</span>
                      <strong className="text-amber-800 font-mono">{selectedRoom.daylightLux} Lux (Adequate)</strong>
                    </div>
                  </div>

                  <p className="text-xs text-[#6B5E54] bg-[#FAF7F2] p-3 rounded-2xl border border-[#D9C5B2] leading-relaxed">
                    {selectedRoom.notes}
                  </p>

                  <button
                    onClick={() => onNavigate('interior', { room: selectedRoom.category === 'Bedroom' ? 'Master Bedroom' : selectedRoom.category === 'Kitchen' ? 'Modular Kitchen' : selectedRoom.category === 'Pooja' ? 'Pooja Room' : 'Living Room' })}
                    className="w-full py-2.5 bg-[#6B4226] hover:bg-[#502C12] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Box size={14} className="text-[#D4AF37]" />
                    <span>Customize in 3D Interior Studio</span>
                  </button>
                </div>
              ) : (
                <div className="bg-[#FAF7F2] rounded-3xl p-6 border border-[#D9C5B2] text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#EDE0D0] flex items-center justify-center mx-auto text-[#6B4226]">
                    <Sliders size={22} />
                  </div>
                  <h4 className="font-serif text-sm font-bold text-[#3D2314]">
                    Select Any Room on Canvas
                  </h4>
                  <p className="text-xs text-[#8B5E3C] leading-relaxed">
                    Click on the Grand Living, Master Bedroom, Pooja Mandir, or Courtyard on the 2D layout to view specifications and live 3D options.
                  </p>
                </div>
              )}

              {/* Quick Architectural Customization Action */}
              <div className="bg-white rounded-3xl p-5 border border-[#D9C5B2] shadow-xs space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#6B4226]">
                  Need Custom Changes?
                </h4>
                <p className="text-xs text-[#6B5E54]">
                  Request room enlargement, wall repositioning, or bespoke staircase addition.
                </p>
                <button
                  onClick={() => onNavigate('customisation')}
                  className="w-full py-2 bg-[#F5EFE6] hover:bg-[#EDE0D0] text-[#6B4226] text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Edit3 size={13} />
                  <span>Request Custom Redesign</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. CATALOGUE PLANS VIEW (PRESERVED & ENHANCED) */}
      {/* ========================================================================= */}
      {viewMode === 'catalogue_grid' && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#D9C5B2] flex flex-wrap gap-4 items-center justify-between">
            {/* BHK Filter */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-xs font-bold text-[#502C12] shrink-0">BHK:</span>
              {['All', '2 BHK', '3 BHK', '4 BHK', '5 BHK Luxury Villa'].map((b) => (
                <button
                  key={b}
                  onClick={() => setBhkFilter(b)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    bhkFilter === b
                      ? 'bg-[#502C12] text-white shadow-xs'
                      : 'bg-white text-[#51443D] border border-[#D9C5B2] hover:bg-[#EDE0D0]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>

            {/* Facing Filter */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-xs font-bold text-[#502C12] shrink-0">Facing:</span>
              {['All', 'East', 'North', 'West', 'South'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFacingFilter(f)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    facingFilter === f
                      ? 'bg-[#6B4226] text-white shadow-xs'
                      : 'bg-white text-[#51443D] border border-[#D9C5B2] hover:bg-[#EDE0D0]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Plans Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_FLOOR_PLANS.filter((p) => {
              if (bhkFilter !== 'All' && p.bhk !== bhkFilter) return false;
              if (facingFilter !== 'All' && !p.facing.includes(facingFilter)) return false;
              return true;
            }).map((plan) => {
              const isSelected = currentPlan.id === plan.id;
              const isCompared = comparisonList.some((p) => p.id === plan.id);

              return (
                <div
                  key={plan.id}
                  className={`bg-white rounded-3xl overflow-hidden border-2 transition-all flex flex-col justify-between shadow-xs hover:shadow-xl group ${
                    isSelected
                      ? 'border-[#502C12] ring-2 ring-[#502C12]/20'
                      : 'border-[#E7E2D9] hover:border-[#805533]'
                  }`}
                >
                  <div className="relative h-48 bg-[#EDE0D0] overflow-hidden">
                    <img
                      src={plan.imageThumbnail}
                      alt={plan.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />

                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#502C12]/90 backdrop-blur-xs text-white text-[11px] font-bold">
                        {plan.bhk} • {plan.floors}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#D4AF37] text-[#241A00] text-[11px] font-extrabold shadow-xs">
                        ★ {plan.vastuScore}% Vastu
                      </span>
                    </div>

                    <button
                      onClick={() => toggleCompare(plan)}
                      className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all shadow-md flex items-center gap-1 cursor-pointer ${
                        isCompared
                          ? 'bg-[#502C12] text-[#FFE088]'
                          : 'bg-white/90 text-[#4A3121] hover:bg-white'
                      }`}
                    >
                      <Columns size={12} /> {isCompared ? 'Comparing' : '+ Compare'}
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-bold text-base text-[#502C12] font-serif">{plan.title}</h3>
                      <p className="text-xs text-[#83746C] mt-0.5">{plan.description}</p>

                      <div className="grid grid-cols-3 gap-2 py-3 my-3 border-y border-[#E7E2D9] text-center">
                        <div>
                          <span className="text-[10px] text-[#83746C] block">Built-up Area</span>
                          <span className="text-xs font-bold text-[#4A3121]">{plan.builtUpAreaSqFt} sq.ft</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#83746C] block">Plot Fit</span>
                          <span className="text-xs font-bold text-[#4A3121]">{plan.plotDimensions}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#83746C] block">Est. Cost</span>
                          <span className="text-xs font-bold text-[#6B4226]">
                            ₹{(plan.estimatedCost / 100000).toFixed(1)}L
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setCurrentPlan(plan);
                            onSelectPlan(plan);
                            setViewMode('cad_studio');
                          }}
                          className="flex-1 py-2.5 rounded-xl bg-[#502C12] hover:bg-[#6B4226] text-white text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Grid size={14} /> Open in CAD Studio
                        </button>
                        <button
                          onClick={() => {
                            onSelectPlan(plan);
                            onNavigate('interior');
                          }}
                          className="p-2.5 rounded-xl border border-[#D5C3B9] hover:bg-[#F5EFE6] text-[#502C12] transition-colors cursor-pointer"
                          title="Launch in 3D Studio"
                        >
                          <Box size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Comparison Modal */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FFF9EF] border border-[#D5C3B9] w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 bg-[#EDE0D0] border-b border-[#E7E2D9] flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Columns size={20} className="text-[#502C12]" />
                <h3 className="font-bold text-lg text-[#502C12] font-serif">Floor Plans Side-by-Side Comparison</h3>
              </div>
              <button
                onClick={() => setIsCompareOpen(false)}
                className="p-2 rounded-full hover:bg-white/60 text-[#83746C] hover:text-[#502C12] cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-x-auto">
              <div className="grid grid-cols-3 gap-4 min-w-[650px]">
                {comparisonList.map((p) => (
                  <div key={p.id} className="p-4 bg-white rounded-2xl border border-[#E7E2D9] space-y-4">
                    <img src={p.imageThumbnail} alt={p.title} className="w-full h-32 object-cover rounded-xl" />
                    <div>
                      <h4 className="font-bold text-sm text-[#502C12]">{p.title}</h4>
                      <p className="text-xs text-[#805533] font-semibold">₹{(p.estimatedCost / 100000).toFixed(2)} Lakh</p>
                    </div>

                    <div className="space-y-2 text-xs border-t border-[#E7E2D9] pt-3">
                      <div className="flex justify-between"><span className="text-[#83746C]">BHK:</span> <strong>{p.bhk}</strong></div>
                      <div className="flex justify-between"><span className="text-[#83746C]">Floors:</span> <strong>{p.floors}</strong></div>
                      <div className="flex justify-between"><span className="text-[#83746C]">Built-up Area:</span> <strong>{p.builtUpAreaSqFt} sq.ft</strong></div>
                      <div className="flex justify-between"><span className="text-[#83746C]">Vastu Score:</span> <strong className="text-emerald-700">{p.vastuScore}%</strong></div>
                      <div className="flex justify-between"><span className="text-[#83746C]">Facing:</span> <strong>{p.facing}</strong></div>
                    </div>

                    <button
                      onClick={() => {
                        setCurrentPlan(p);
                        onSelectPlan(p);
                        setIsCompareOpen(false);
                        setViewMode('cad_studio');
                      }}
                      className="w-full py-2 bg-[#502C12] hover:bg-[#6B4226] text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      Inspect in CAD Studio
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
