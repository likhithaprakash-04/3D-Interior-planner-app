import React, { useState } from 'react';
import {
  EarthStructure3DScene,
  ViewMode,
  TimeOfDay,
  TIME_OF_DAY_PRESETS,
  FLOOR_MATERIALS,
  WALL_MATERIALS,
  MaterialOption,
} from '../components/EarthStructure3DScene';
import {
  Sparkles,
  Layers,
  FileText,
  Clock,
  Palette,
  ChevronDown,
  Building2,
  Download,
  Share2,
  X,
  Send,
  CheckCircle2,
  AlertCircle,
  Maximize2,
  RefreshCw,
  Compass,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  Box,
  Sliders,
  Check,
  Zap,
  Activity,
  ShieldCheck,
  HardHat,
  Ruler,
  Scale,
  FileCheck,
  ChevronRight,
  Info,
  Wind,
  Thermometer,
  Droplets,
  Leaf,
  SunMedium,
} from 'lucide-react';
import { UserProfile } from '../types';

interface EarthStructureVisualizerViewProps {
  user?: UserProfile;
}

type StudioTab = 'visualizer' | 'bioclimatic' | 'soil_geotech' | 'structural_twin' | 'digest' | 'timeline' | 'materials';

export const EarthStructureVisualizerView: React.FC<EarthStructureVisualizerViewProps> = ({
  user,
}) => {
  const [activeStudioTab, setActiveStudioTab] = useState<StudioTab>('visualizer');
  const [selectedProject, setSelectedProject] = useState<string>('Villa Terra');
  const [isProjectDropdownOpen, setIsProjectDropdownOpen] = useState<boolean>(false);

  // 3D Visualizer State
  const [viewMode, setViewMode] = useState<ViewMode>('perspective');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('noon');
  const [activeMaterialCategory, setActiveMaterialCategory] = useState<'floor' | 'wall'>('floor');
  const [selectedFloor, setSelectedFloor] = useState<MaterialOption>(FLOOR_MATERIALS[0]); // Burnt Cotto
  const [selectedWall, setSelectedWall] = useState<MaterialOption>(WALL_MATERIALS[0]); // River Sand Plaster
  const [isWireframeCutaway, setIsWireframeCutaway] = useState<boolean>(false);

  // Layer Visibility
  const [isLayersOpen, setIsLayersOpen] = useState<boolean>(false);
  const [layers, setLayers] = useState({
    structure: true,
    lighting: true,
    furniture: true,
    glass: true,
  });

  // Modals & Drawers
  const [isCostSheetOpen, setIsCostSheetOpen] = useState<boolean>(false);
  const [isAiArchitectOpen, setIsAiArchitectOpen] = useState<boolean>(false);
  const [isSoilReportModalOpen, setIsSoilReportModalOpen] = useState<boolean>(false);

  // Geotechnical Lab State
  const [soilDepth, setSoilDepth] = useState<number>(6.5); // Depth in feet
  const [selectedSoilZone, setSelectedSoilZone] = useState<'zone2' | 'zone3' | 'zone4'>('zone3');
  const [selectedWaterTable, setSelectedWaterTable] = useState<number>(18.5);

  // Structural Twin State
  const [selectedSteelGrade, setSelectedSteelGrade] = useState<'Fe550D' | 'Fe500D'>('Fe550D');
  const [selectedConcreteGrade, setSelectedConcreteGrade] = useState<'M25' | 'M30' | 'M35'>('M25');
  const [columnRebarDia, setColumnRebarDia] = useState<number>(16); // 16mm main rebar
  const [isSeismicSimRunning, setIsSeismicSimRunning] = useState<boolean>(false);
  const [simulatedDeflection, setSimulatedDeflection] = useState<number>(3.2); // mm

  // Bioclimatic Simulation Studio State
  const [bioclimaticSeason, setBioclimaticSeason] = useState<'summer' | 'monsoon' | 'winter'>('summer');
  const [courtyardHeightFt, setCourtyardHeightFt] = useState<number>(16.0);
  const [csebWallThicknessMm, setCsebWallThicknessMm] = useState<number>(230);
  const [selectedCityClimate, setSelectedCityClimate] = useState<string>('Bengaluru');
  const [activeBioOverlay, setActiveBioOverlay] = useState<'solar' | 'wind' | 'thermal' | 'rain' | 'daylight'>('solar');

  // AI Architect chat state
  const [aiChatMessages, setAiChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Namaste! I am your Studio AI Structural Engineer & Architect for ' + selectedProject + '. I have analyzed the subsurface soil profile, 3D structural model, time-of-day solar path, and material selections (Floor: ' + FLOOR_MATERIALS[0].name + ', Wall: ' + WALL_MATERIALS[0].name + '). How can I assist your engineering and design today?',
    },
  ]);
  const [aiInput, setAiInput] = useState('');

  const projectsList = [
    { name: 'Villa Terra', location: 'Bengaluru (Kanakapura Road)', area: '4,200 sq.ft', status: 'Active Structural Phase' },
    { name: 'Malabar Courtyard', location: 'Kozhikode', area: '3,800 sq.ft', status: 'Finishes & Joinery' },
    { name: 'Deccan Stone Retreat', location: 'Hyderabad (Gandipet)', area: '5,500 sq.ft', status: 'Design Development' },
    { name: 'Palm Breeze Verandah', location: 'Chennai (ECR)', area: '4,000 sq.ft', status: 'Plinth Foundation' },
  ];

  // Geotech calculation helpers based on depth
  const getSoilLayerAtDepth = (depth: number) => {
    if (depth <= 3.0) {
      return {
        name: 'Layer 1: Organic Topsoil & Sandy Loam',
        sbc: 110,
        color: '#8D6E63',
        description: 'Loose organic alluvial loam. Unsuitable for structural bearing without deep excavation.',
        recommendedFooting: 'Excavate deeper to Layer 2 / 3',
        sptNValue: '8 - 12 blows',
      };
    } else if (depth <= 8.0) {
      return {
        name: 'Layer 2: Dense Red Clay Loam with Gravel',
        sbc: 195,
        color: '#A15536',
        description: 'Cohesive red earth with quartz pebbles. Excellent lateral friction and stable bearing.',
        recommendedFooting: 'Isolated Trapezoidal RCC Footing (1.8m x 1.8m base, 600mm depth)',
        sptNValue: '22 - 28 blows',
      };
    } else if (depth <= 15.0) {
      return {
        name: 'Layer 3: Weathered Hard Murrum / Disintegrated Granite',
        sbc: 310,
        color: '#D4A373',
        description: 'Dense weathered rock matrix. High shear strength with near-zero differential settlement.',
        recommendedFooting: 'Stepped Strip Footing or Heavy Column Pad Footing (1.5m x 1.5m)',
        sptNValue: '35 - 45 blows',
      };
    } else {
      return {
        name: 'Layer 4: Solid Crystalline Granite Bedrock',
        sbc: 480,
        color: '#5C5552',
        description: 'Unyielding Archean granite formation. Virtually infinite bearing for multi-story loads.',
        recommendedFooting: 'Direct Rock Anchor Footing or Short Micropiles',
        sptNValue: '> 60 blows (Refusal)',
      };
    }
  };

  const currentSoilLayer = getSoilLayerAtDepth(soilDepth);

  const handleRunSeismicSim = () => {
    setIsSeismicSimRunning(true);
    setTimeout(() => {
      const randomDeflection = +(2.8 + Math.random() * 1.6).toFixed(1);
      setSimulatedDeflection(randomDeflection);
      setIsSeismicSimRunning(false);
    }, 1200);
  };

  const handleSendAiPrompt = (promptText?: string) => {
    const query = promptText || aiInput;
    if (!query.trim()) return;

    const userMsg = { sender: 'user' as const, text: query };
    setAiChatMessages((prev) => [...prev, userMsg]);
    if (!promptText) setAiInput('');

    setTimeout(() => {
      let response = '';
      if (query.toLowerCase().includes('soil') || query.toLowerCase().includes('sbc') || query.toLowerCase().includes('bearing') || query.toLowerCase().includes('foundation')) {
        response = `At ${soilDepth} ft depth, the soil layer is "${currentSoilLayer.name}" with a Safe Bearing Capacity (SBC) of ${currentSoilLayer.sbc} kN/m². Recommended foundation: ${currentSoilLayer.recommendedFooting}. Water table is safely detected at ${selectedWaterTable} ft depth.`;
      } else if (query.toLowerCase().includes('time') || query.toLowerCase().includes('light') || query.toLowerCase().includes('sun') || query.toLowerCase().includes('golden')) {
        response = `At ${TIME_OF_DAY_PRESETS[timeOfDay].label} (${TIME_OF_DAY_PRESETS[timeOfDay].sublabel.split('•')[0].trim()}), the solar angle casts grazing shadows across the slanted teak rafters and louvers, emphasizing the tactile relief of ${selectedWall.name} on the rear wall while illuminating the ${selectedFloor.name} floor.`;
      } else if (query.toLowerCase().includes('timber') || query.toLowerCase().includes('roof') || query.toLowerCase().includes('wood')) {
        response = 'For Villa Terra’s 7.2m clear-span roof, Grade A Burmese or FSC-certified Teak rafters (200x300mm) provide optimal flexural stiffness (MOR > 95 MPa). Estimated timber requirement: 142 cubic feet with an estimated cost of ₹6,88,700 including anti-termite treatment.';
      } else if (query.toLowerCase().includes('steel') || query.toLowerCase().includes('rebar') || query.toLowerCase().includes('tiscon')) {
        response = `Utilizing Tata Tiscon ${selectedSteelGrade} TMT bars with ${columnRebarDia}mm main longitudinal rebar and 8mm stirrups spaced at 150mm c/c ensures 100% ductility compliance under IS 13920 seismic detailing standards.`;
      } else if (query.toLowerCase().includes('cost') || query.toLowerCase().includes('budget')) {
        response = `Total estimated structural shell + interior joinery for ${selectedProject} stands at ₹84.5 Lakhs (inclusive of heavy timber trusses, basalt hearth, double-glazed envelope, ${selectedFloor.name} flooring, and ${selectedWall.name} wall finishes).`;
      } else {
        response = 'Based on bioclimatic principles, Villa Terra’s high-pitched roof and staggered timber louvers facilitate the stack effect—exhausting warm air through upper clerestories while drawing in filtered garden breezes through the verandah.';
      }
      setAiChatMessages((prev) => [...prev, { sender: 'ai', text: response }]);
    }, 700);
  };

  const currentMaterialsList = activeMaterialCategory === 'floor' ? FLOOR_MATERIALS : WALL_MATERIALS;
  const currentSelectedMaterial = activeMaterialCategory === 'floor' ? selectedFloor : selectedWall;

  return (
    <div className="w-full bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl border border-[#D5C8B8] flex flex-col min-h-[820px] relative font-sans text-[#3D2314]">
      {/* ========================================================================= */}
      {/* 1. STUDIO HEADER */}
      {/* ========================================================================= */}
      <header className="bg-[#FAF7F2] border-b border-[#E8DFC8] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 select-none">
        {/* Left: Studio Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#9B3828] text-white flex items-center justify-center shadow-md">
            <Building2 size={22} className="stroke-[2.2]" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-black tracking-wider uppercase font-serif text-[#3D2314]">
              EARTH &amp; STRUCTURE
            </h1>
            <p className="text-[10px] sm:text-[11px] font-bold tracking-widest text-[#7C6655] uppercase">
              GEOTECHNICAL, RCC FRAME &amp; BIOCLIMATIC STUDIO
            </p>
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          {/* Project Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProjectDropdownOpen(!isProjectDropdownOpen)}
              className="flex items-center gap-2 px-3.5 py-2 bg-white rounded-2xl border border-[#D5C8B8] shadow-xs text-xs font-bold text-[#3D2314] hover:bg-[#F5EFE6] transition-colors cursor-pointer"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#BA1A1A] animate-pulse" />
              <span>{selectedProject}</span>
              <ChevronDown size={14} className="text-[#8C7D72]" />
            </button>

            {isProjectDropdownOpen && (
              <div className="absolute top-full right-0 mt-1.5 w-64 bg-white rounded-2xl shadow-2xl border border-[#D5C8B8] py-1.5 z-50 animate-in fade-in zoom-in-95">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase text-[#8C7D72] border-b border-[#EDE4D9]">
                  Select Active Studio Project
                </div>
                {projectsList.map((proj) => (
                  <button
                    key={proj.name}
                    onClick={() => {
                      setSelectedProject(proj.name);
                      setIsProjectDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 hover:bg-[#FAF6F0] transition-colors flex flex-col cursor-pointer ${
                      selectedProject === proj.name ? 'bg-[#FAF6F0] border-l-4 border-[#9B3828]' : ''
                    }`}
                  >
                    <span className="text-xs font-bold text-[#3D2314]">{proj.name}</span>
                    <span className="text-[10px] text-[#8C7D72]">{proj.location} • {proj.area}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Teal Studio AI Architect Pill Button */}
          <button
            onClick={() => setIsAiArchitectOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#0B685F] hover:bg-[#004D40] text-white rounded-2xl text-xs font-bold shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <Sparkles size={15} className="text-[#A2F4EB]" />
            <span>Studio AI Engineer</span>
          </button>

          {/* Terracotta Spec & Cost Sheet Button */}
          <button
            onClick={() => setIsCostSheetOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#9B3828] hover:bg-[#802D1F] text-white rounded-2xl text-xs font-bold shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <FileText size={15} />
            <span>Spec &amp; BoQ Sheet</span>
          </button>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. STUDIO NAVIGATION TABS */}
      {/* ========================================================================= */}
      <nav className="bg-[#FAF7F2] border-b border-[#E8DFC8] px-4 sm:px-6 py-2 flex items-center gap-2 sm:gap-4 overflow-x-auto no-scrollbar select-none">
        <button
          onClick={() => setActiveStudioTab('visualizer')}
          className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeStudioTab === 'visualizer'
              ? 'bg-[#9B3828] text-white shadow-xs'
              : 'text-[#6B5E54] hover:text-[#3D2314] hover:bg-white/60'
          }`}
        >
          <Box size={15} />
          <span>3D Bioclimatic Pavilion</span>
        </button>

        <button
          onClick={() => setActiveStudioTab('bioclimatic')}
          className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeStudioTab === 'bioclimatic'
              ? 'bg-[#9B3828] text-white shadow-xs'
              : 'text-[#6B5E54] hover:text-[#3D2314] hover:bg-white/60'
          }`}
        >
          <SunMedium size={15} />
          <span>Bioclimatic &amp; Passive Solar Lab</span>
        </button>

        <button
          onClick={() => setActiveStudioTab('soil_geotech')}
          className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeStudioTab === 'soil_geotech'
              ? 'bg-[#9B3828] text-white shadow-xs'
              : 'text-[#6B5E54] hover:text-[#3D2314] hover:bg-white/60'
          }`}
        >
          <Activity size={15} />
          <span>Soil &amp; Geotech Lab</span>
        </button>

        <button
          onClick={() => setActiveStudioTab('structural_twin')}
          className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeStudioTab === 'structural_twin'
              ? 'bg-[#9B3828] text-white shadow-xs'
              : 'text-[#6B5E54] hover:text-[#3D2314] hover:bg-white/60'
          }`}
        >
          <ShieldCheck size={15} />
          <span>RCC Structural Frame</span>
        </button>

        <button
          onClick={() => setActiveStudioTab('digest')}
          className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeStudioTab === 'digest'
              ? 'bg-[#9B3828] text-white shadow-xs'
              : 'text-[#6B5E54] hover:text-[#3D2314] hover:bg-white/60'
          }`}
        >
          <FileText size={15} />
          <span>Digest &amp; Specs</span>
        </button>

        <button
          onClick={() => setActiveStudioTab('timeline')}
          className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeStudioTab === 'timeline'
              ? 'bg-[#9B3828] text-white shadow-xs'
              : 'text-[#6B5E54] hover:text-[#3D2314] hover:bg-white/60'
          }`}
        >
          <Clock size={15} />
          <span>Site Timeline</span>
        </button>

        <button
          onClick={() => setActiveStudioTab('materials')}
          className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
            activeStudioTab === 'materials'
              ? 'bg-[#9B3828] text-white shadow-xs'
              : 'text-[#6B5E54] hover:text-[#3D2314] hover:bg-white/60'
          }`}
        >
          <Palette size={15} />
          <span>Material Board</span>
        </button>
      </nav>

      {/* ========================================================================= */}
      {/* 3. TAB 1: 3D SPACE VISUALIZER */}
      {/* ========================================================================= */}
      {activeStudioTab === 'visualizer' && (
        <div className="relative flex-1 w-full min-h-[620px] h-[calc(100vh-220px)] overflow-hidden bg-[#D8C3AC]">
          {/* Top Left Toolbar: Perspective / Structure / Plan / Plinth / Cutaway + Wireframe + Layers */}
          <div className="absolute top-4 left-4 sm:top-5 sm:left-6 z-30 flex flex-wrap items-center gap-1.5 bg-white/90 backdrop-blur-md p-1.5 rounded-2xl border border-[#D5C8B8] shadow-lg pointer-events-auto max-w-[calc(100vw-3rem)]">
            <button
              onClick={() => setViewMode('perspective')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'perspective'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-[#5C4A3E] hover:bg-[#F2EAE0]'
              }`}
            >
              Perspective
            </button>

            <button
              onClick={() => setViewMode('structure')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'structure'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-[#5C4A3E] hover:bg-[#F2EAE0]'
              }`}
            >
              Structure
            </button>

            <button
              onClick={() => setViewMode('plan')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'plan'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-[#5C4A3E] hover:bg-[#F2EAE0]'
              }`}
            >
              Plan
            </button>

            <button
              onClick={() => setViewMode('plinth')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'plinth'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-[#5C4A3E] hover:bg-[#F2EAE0]'
              }`}
            >
              Plinth
            </button>

            <button
              onClick={() => setViewMode('cutaway')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'cutaway'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-[#5C4A3E] hover:bg-[#F2EAE0]'
              }`}
            >
              Cutaway
            </button>

            <div className="w-px h-5 bg-[#D5C8B8] mx-0.5" />

            {/* Wireframe Mode Toggle */}
            <button
              onClick={() => setIsWireframeCutaway(!isWireframeCutaway)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isWireframeCutaway
                  ? 'bg-[#9B3828] text-white shadow-xs'
                  : 'bg-[#F2EAE0] text-[#5C4A3E] hover:bg-[#E8DFC8]'
              }`}
              title="Toggle Structural Wireframe Cutaway Mode"
            >
              <Box size={14} />
              <span>Wireframe</span>
            </button>

            <div className="w-px h-5 bg-[#D5C8B8] mx-0.5" />

            {/* Layers Toggle Button */}
            <div className="relative">
              <button
                onClick={() => setIsLayersOpen(!isLayersOpen)}
                className={`p-1.5 rounded-xl text-[#5C4A3E] hover:bg-[#F2EAE0] transition-colors cursor-pointer ${
                  isLayersOpen ? 'bg-[#5C4A3E] text-white' : ''
                }`}
                title="Toggle Architectural Layers"
              >
                <Layers size={17} />
              </button>

              {isLayersOpen && (
                <div className="absolute top-full left-0 mt-2 w-60 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-[#D5C8B8] p-3 z-50 text-xs font-semibold animate-in fade-in">
                  <div className="text-[10px] font-bold text-[#8C7D72] uppercase tracking-wider mb-2">
                    Architectural Layers
                  </div>
                  <label className="flex items-center justify-between py-1.5 cursor-pointer hover:text-[#0B685F]">
                    <span>Timber Rafters &amp; Structure</span>
                    <input
                      type="checkbox"
                      checked={layers.structure}
                      onChange={(e) => setLayers({ ...layers, structure: e.target.checked })}
                      className="accent-[#0B685F] rounded"
                    />
                  </label>
                  <label className="flex items-center justify-between py-1.5 cursor-pointer hover:text-[#0B685F]">
                    <span>Pendant &amp; Accent Lighting</span>
                    <input
                      type="checkbox"
                      checked={layers.lighting}
                      onChange={(e) => setLayers({ ...layers, lighting: e.target.checked })}
                      className="accent-[#0B685F] rounded"
                    />
                  </label>
                  <label className="flex items-center justify-between py-1.5 cursor-pointer hover:text-[#0B685F]">
                    <span>Modular Furniture &amp; Hearth</span>
                    <input
                      type="checkbox"
                      checked={layers.furniture}
                      onChange={(e) => setLayers({ ...layers, furniture: e.target.checked })}
                      className="accent-[#0B685F] rounded"
                    />
                  </label>
                  <label className="flex items-center justify-between py-1.5 cursor-pointer hover:text-[#0B685F]">
                    <span>Glass Envelope &amp; Garden Tree</span>
                    <input
                      type="checkbox"
                      checked={layers.glass}
                      onChange={(e) => setLayers({ ...layers, glass: e.target.checked })}
                      className="accent-[#0B685F] rounded"
                    />
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Top Right Toolbar: Time-of-Day Daylight Simulator */}
          <div className="absolute top-4 right-4 sm:top-5 sm:right-6 z-30 pointer-events-auto">
            <div className="bg-white/90 backdrop-blur-md p-1.5 rounded-2xl border border-[#D5C8B8] shadow-lg flex items-center gap-1">
              {(Object.keys(TIME_OF_DAY_PRESETS) as TimeOfDay[]).map((todKey) => {
                const tod = TIME_OF_DAY_PRESETS[todKey];
                const isActive = timeOfDay === todKey;
                return (
                  <button
                    key={tod.id}
                    onClick={() => setTimeOfDay(tod.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#543319] text-white shadow-xs'
                        : 'text-[#5C4A3E] hover:bg-[#F2EAE0]'
                    }`}
                    title={tod.sublabel}
                  >
                    {tod.icon}
                    <span className="hidden md:inline">{tod.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 3D Three.js Scene */}
          <EarthStructure3DScene
            viewMode={viewMode}
            timeOfDay={timeOfDay}
            selectedFloor={selectedFloor}
            selectedWall={selectedWall}
            isWireframeCutaway={isWireframeCutaway}
            onSelectFloor={setSelectedFloor}
            onSelectWall={setSelectedWall}
            layers={layers}
          />

          {/* Bottom Left Material Swapper */}
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-30 pointer-events-auto max-w-[92vw] sm:max-w-2xl">
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-3 sm:p-4 shadow-2xl border border-[#D5C8B8]">
              {/* Category Toggle Tabs (Floor vs Wall) */}
              <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-[#EDE4D9]">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#543319]">
                    MATERIAL SWAPPER:
                  </span>
                  <div className="flex items-center bg-[#F2EAE0] p-0.5 rounded-xl border border-[#D5C8B8]">
                    <button
                      onClick={() => setActiveMaterialCategory('floor')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeMaterialCategory === 'floor'
                          ? 'bg-[#543319] text-white shadow-xs'
                          : 'text-[#5C4A3E] hover:text-[#3D2314]'
                      }`}
                    >
                      Floor Surface
                    </button>
                    <button
                      onClick={() => setActiveMaterialCategory('wall')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeMaterialCategory === 'wall'
                          ? 'bg-[#543319] text-white shadow-xs'
                          : 'text-[#5C4A3E] hover:text-[#3D2314]'
                      }`}
                    >
                      Wall Plaster
                    </button>
                  </div>
                </div>

                <span className="text-[11px] font-bold text-[#0B685F] bg-[#0B685F]/10 px-2.5 py-0.5 rounded-full hidden sm:inline-block">
                  {currentSelectedMaterial.name} ({currentSelectedMaterial.pricePerSqFt})
                </span>
              </div>

              {/* Swatch Pill Buttons */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                {currentMaterialsList.map((finish) => {
                  const isSelected = currentSelectedMaterial.id === finish.id;
                  return (
                    <button
                      key={finish.id}
                      onClick={() => {
                        if (activeMaterialCategory === 'floor') setSelectedFloor(finish);
                        else setSelectedWall(finish);
                      }}
                      className={`flex items-center gap-2.5 px-3 py-1.5 rounded-2xl border transition-all cursor-pointer shrink-0 ${
                        isSelected
                          ? 'bg-[#543319] text-white border-[#543319] shadow-md scale-102'
                          : 'bg-[#F9F6F0] text-[#3D2314] border-[#E2D6C6] hover:bg-[#EFE7DC]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/20 shrink-0 shadow-inner"
                        style={{ backgroundColor: finish.color }}
                      />
                      <div className="text-left">
                        <div className="text-xs font-bold leading-tight whitespace-nowrap">
                          {finish.name}
                        </div>
                        <div className="text-[9px] opacity-80 leading-tight whitespace-nowrap">
                          {finish.pricePerSqFt} • {finish.tag}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Floating Bottom Right Button: Studio AI Architect */}
          <div className="absolute bottom-6 right-6 z-30 pointer-events-auto">
            <button
              onClick={() => setIsAiArchitectOpen(true)}
              className="flex items-center gap-2.5 px-5 py-3 bg-[#0B685F] hover:bg-[#004D40] text-white rounded-3xl text-xs sm:text-sm font-bold shadow-2xl border-2 border-white/40 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-[#0B685F]/30"
            >
              <Sparkles size={18} className="text-[#A2F4EB]" />
              <span>Studio AI Architect</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TAB 2: BIOCLIMATIC & PASSIVE SOLAR ENGINEERING STUDIO */}
      {/* ========================================================================= */}
      {activeStudioTab === 'bioclimatic' && (
        <div className="p-6 sm:p-8 space-y-6 max-w-6xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-[#E8DFC8] gap-3">
            <div>
              <span className="text-xs font-bold text-[#9B3828] uppercase tracking-wider">
                Zero-Energy Passive Architecture Lab
              </span>
              <h2 className="text-2xl font-bold font-serif text-[#3D2314] mt-0.5">
                3D Bioclimatic, Microclimate &amp; Solar Studio
              </h2>
              <p className="text-xs text-[#6B5E54]">
                Simulate solar shading angles, stack-effect courtyard ventilation, thermal mass lag, and rainwater percolation.
              </p>
            </div>

            {/* Season Selector */}
            <div className="flex items-center gap-1.5 bg-[#FAF7F2] p-1.5 rounded-2xl border border-[#D5C8B8]">
              {[
                { id: 'summer', label: 'Summer Solstice (Jun 21)', icon: <Sun size={14} className="text-amber-500" /> },
                { id: 'monsoon', label: 'SW Monsoon (Aug 15)', icon: <Droplets size={14} className="text-sky-500" /> },
                { id: 'winter', label: 'Winter Solstice (Dec 21)', icon: <SunMedium size={14} className="text-orange-400" /> },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setBioclimaticSeason(s.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    bioclimaticSeason === s.id
                      ? 'bg-[#543319] text-white shadow-xs'
                      : 'text-[#6B5E54] hover:bg-white/80'
                  }`}
                >
                  {s.icon}
                  <span>{s.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Key Simulation Summary Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-[#D5C8B8] shadow-xs">
              <div className="flex items-center justify-between text-[#8C7D72] text-[10px] uppercase font-bold">
                <span>Passive Cooling Delta</span>
                <Thermometer size={14} className="text-[#0B685F]" />
              </div>
              <div className="text-2xl font-black text-[#0B685F] mt-1 font-mono">-4.8°C</div>
              <div className="text-[10.5px] text-[#6B5E54] mt-0.5">Interior vs Ambient Peak</div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#D5C8B8] shadow-xs">
              <div className="flex items-center justify-between text-[#8C7D72] text-[10px] uppercase font-bold">
                <span>Courtyard Stack Draft</span>
                <Wind size={14} className="text-sky-600" />
              </div>
              <div className="text-2xl font-black text-[#3D2314] mt-1 font-mono">14.6 ACH</div>
              <div className="text-[10.5px] text-[#6B5E54] mt-0.5">Air Changes per Hour</div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#D5C8B8] shadow-xs">
              <div className="flex items-center justify-between text-[#8C7D72] text-[10px] uppercase font-bold">
                <span>Thermal Phase Shift</span>
                <Clock size={14} className="text-[#9B3828]" />
              </div>
              <div className="text-2xl font-black text-[#9B3828] mt-1 font-mono">8.4 Hours</div>
              <div className="text-[10.5px] text-[#6B5E54] mt-0.5">CSEB 230mm Wall Lag</div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#D5C8B8] shadow-xs">
              <div className="flex items-center justify-between text-[#8C7D72] text-[10px] uppercase font-bold">
                <span>Harvested Rain Yield</span>
                <Droplets size={14} className="text-emerald-700" />
              </div>
              <div className="text-2xl font-black text-emerald-800 mt-1 font-mono">2,12,000 L</div>
              <div className="text-[10.5px] text-[#6B5E54] mt-0.5">Annual Catchment Yield</div>
            </div>
          </div>

          {/* Interactive Simulation Workspaces */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Solar Path & Shading Eaves Optimizer */}
            <div className="bg-white rounded-3xl p-6 border border-[#D5C8B8] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-[#3D2314] font-serif flex items-center gap-2">
                  <Sun size={18} className="text-amber-600" />
                  <span>Solar Path &amp; Overhang Shading Geometry</span>
                </h3>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  94.2% Shading Efficiency
                </span>
              </div>

              <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EDE0D0] space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#6B5E54]">Sun Altitude Angle ({bioclimaticSeason === 'summer' ? 'Summer Noon' : bioclimaticSeason === 'winter' ? 'Winter Noon' : 'Equinox'}):</span>
                  <strong className="font-mono text-sm text-[#3D2314]">
                    {bioclimaticSeason === 'summer' ? '84.2° (High Overhead)' : bioclimaticSeason === 'winter' ? '51.8° (Low Oblique)' : '67.5°'}
                  </strong>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#6B5E54]">Recommended Eave Projection:</span>
                  <strong className="font-mono text-sm text-[#9B3828]">900 mm (3.0 ft)</strong>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#6B5E54]">Direct Solar Heat Gain Reduction:</span>
                  <strong className="font-mono text-sm text-emerald-800">-68% (Preserves Coolness)</strong>
                </div>
              </div>

              <p className="text-xs text-[#6B5E54] leading-relaxed">
                By orienting the primary glazing North and South with calculated 900mm roof rafters, harsh 84° summer heat is completely blocked while pleasant 51° winter sun penetrates deep into living spaces.
              </p>
            </div>

            {/* Right: Courtyard Thermal Stack & Ventilation Simulator */}
            <div className="bg-white rounded-3xl p-6 border border-[#D5C8B8] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-[#3D2314] font-serif flex items-center gap-2">
                  <Wind size={18} className="text-sky-600" />
                  <span>Courtyard Thermal Chimney &amp; Stack Funnel</span>
                </h3>
                <span className="text-xs font-mono font-bold text-[#9B3828] bg-[#FAF6F0] px-2.5 py-0.5 rounded-full border border-[#E8DFC8]">
                  Height: {courtyardHeightFt} ft
                </span>
              </div>

              {/* Slider for Courtyard Height */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-[#3D2314]">
                  <span>Central Lightwell / Courtyard Volume Height:</span>
                  <span className="text-[#9B3828] font-mono">{courtyardHeightFt} ft</span>
                </div>
                <input
                  type="range"
                  min="10.0"
                  max="24.0"
                  step="1.0"
                  value={courtyardHeightFt}
                  onChange={(e) => setCourtyardHeightFt(parseFloat(e.target.value))}
                  className="w-full h-2.5 bg-[#EFE7DD] rounded-lg appearance-none cursor-pointer accent-[#9B3828]"
                />
              </div>

              <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EDE0D0] space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6B5E54]">Venturi Draft Velocity:</span>
                  <strong className="font-mono text-[#3D2314]">2.6 m/s Constant Ingress</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B5E54]">Hot Air Extraction Rate:</span>
                  <strong className="font-mono text-[#0B685F]">{Math.round(courtyardHeightFt * 115)} m³/hour</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B5E54]">Air Condition Power Offset:</span>
                  <strong className="font-mono text-emerald-800">4.5 kW Savings (₹64,000/yr)</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Card: Material Thermal Mass & Embodied Carbon */}
          <div className="bg-[#FAF8F5] rounded-3xl p-6 border border-[#D5C8B8] shadow-xs space-y-4">
            <h3 className="font-bold text-base text-[#3D2314] font-serif flex items-center gap-2">
              <Leaf size={18} className="text-emerald-700" />
              <span>Embodied Carbon &amp; CSEB Rammed Earth Inertia</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-white p-4 rounded-2xl border border-[#EDE0D0] space-y-2">
                <div className="font-bold text-sm text-[#9B3828]">Compressed Earth Block (CSEB)</div>
                <p className="text-[#6B5E54]">On-site sieved soil with 6% lime stabilization. High thermal density with near-zero kiln carbon.</p>
                <div className="font-bold text-emerald-800">Embodied Carbon: 24 kg CO₂/m²</div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#EDE0D0] space-y-2">
                <div className="font-bold text-sm text-[#3D2314]">Fly Ash &amp; Lime Pozzolana</div>
                <p className="text-[#6B5E54]">Industrial by-product block with moderate thermal mass and low water absorption.</p>
                <div className="font-bold text-amber-800">Embodied Carbon: 58 kg CO₂/m²</div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#EDE0D0] space-y-2">
                <div className="font-bold text-sm text-[#6B5E54]">Conventional Red Kiln Brick</div>
                <p className="text-[#6B5E54]">High embodied coal firing energy and low thermal lag requiring heavy mechanical AC.</p>
                <div className="font-bold text-red-800">Embodied Carbon: 120 kg CO₂/m²</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TAB 3: SOIL & GEOTECH LAB */}
      {/* ========================================================================= */}
      {activeStudioTab === 'soil_geotech' && (
        <div className="p-6 sm:p-8 space-y-6 max-w-6xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-[#E8DFC8] gap-3">
            <div>
              <span className="text-xs font-bold text-[#9B3828] uppercase tracking-wider">
                Geotechnical &amp; Subsurface Engineering
              </span>
              <h2 className="text-2xl font-bold font-serif text-[#3D2314] mt-0.5">
                Site Stratigraphy &amp; Safe Bearing Capacity (SBC)
              </h2>
              <p className="text-xs text-[#6B5E54]">
                Interactive borehole depth analysis, soil bearing capacity meter, and foundation suitability matrix.
              </p>
            </div>
            <button
              onClick={() => setIsSoilReportModalOpen(true)}
              className="px-4 py-2 bg-[#543319] hover:bg-[#3D2314] text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <FileCheck size={16} />
              <span>View Soil Lab Test Certificate</span>
            </button>
          </div>

          {/* Interactive Depth & SBC Control Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Depth Slider & Soil Profile Cross-Section (7 cols) */}
            <div className="lg:col-span-7 bg-white p-5 sm:p-6 rounded-3xl border border-[#D5C8B8] shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#3D2314] flex items-center gap-2">
                  <Ruler size={17} className="text-[#9B3828]" />
                  <span>Subsurface Excavation Depth Probe</span>
                </span>
                <span className="text-sm font-black text-[#9B3828] px-3 py-1 bg-[#FAF6F0] rounded-xl border border-[#E8DFC8]">
                  {soilDepth.toFixed(1)} ft ({ (soilDepth * 0.3048).toFixed(2) } m)
                </span>
              </div>

              {/* Depth Slider */}
              <div className="space-y-2">
                <input
                  type="range"
                  min="1.0"
                  max="24.0"
                  step="0.5"
                  value={soilDepth}
                  onChange={(e) => setSoilDepth(parseFloat(e.target.value))}
                  className="w-full h-2.5 bg-[#EFE7DD] rounded-lg appearance-none cursor-pointer accent-[#9B3828]"
                />
                <div className="flex justify-between text-[10px] text-[#8C7D72] font-semibold">
                  <span>0 ft (Ground Surface)</span>
                  <span>6 ft (Plinth Footing)</span>
                  <span>14 ft (Murrum Bed)</span>
                  <span>24+ ft (Granite Rock)</span>
                </div>
              </div>

              {/* Stratigraphy Layer Cross-Section Visualizer */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-[#8C7D72] uppercase tracking-wider">
                  Borehole Soil Stratigraphy (0 - 25 ft)
                </span>

                <div className="rounded-2xl overflow-hidden border border-[#D5C8B8] flex flex-col divide-y divide-white/20 text-xs text-white">
                  {/* Layer 1 */}
                  <div
                    onClick={() => setSoilDepth(2.0)}
                    className={`p-3 transition-all cursor-pointer flex justify-between items-center ${
                      soilDepth <= 3.0 ? 'ring-4 ring-[#BA1A1A] z-10 brightness-110 font-bold' : 'opacity-80'
                    }`}
                    style={{ backgroundColor: '#8D6E63' }}
                  >
                    <div>
                      <div className="font-bold">0.0 – 3.0 ft: Organic Topsoil &amp; Sandy Loam</div>
                      <div className="text-[10px] text-white/90">Low plasticity, high compressibility • SPT N: 8-12</div>
                    </div>
                    <span className="text-xs font-black bg-black/30 px-2.5 py-1 rounded-lg">110 kN/m²</span>
                  </div>

                  {/* Layer 2 */}
                  <div
                    onClick={() => setSoilDepth(6.0)}
                    className={`p-3 transition-all cursor-pointer flex justify-between items-center ${
                      soilDepth > 3.0 && soilDepth <= 8.0 ? 'ring-4 ring-[#BA1A1A] z-10 brightness-110 font-bold' : 'opacity-80'
                    }`}
                    style={{ backgroundColor: '#A15536' }}
                  >
                    <div>
                      <div className="font-bold">3.0 – 8.0 ft: Dense Red Clay Loam with Gravel</div>
                      <div className="text-[10px] text-white/90">Medium cohesive red soil • SPT N: 22-28 (Optimal Footing Depth)</div>
                    </div>
                    <span className="text-xs font-black bg-black/30 px-2.5 py-1 rounded-lg">195 kN/m²</span>
                  </div>

                  {/* Layer 3 */}
                  <div
                    onClick={() => setSoilDepth(12.0)}
                    className={`p-3 transition-all cursor-pointer flex justify-between items-center ${
                      soilDepth > 8.0 && soilDepth <= 15.0 ? 'ring-4 ring-[#BA1A1A] z-10 brightness-110 font-bold' : 'opacity-80'
                    }`}
                    style={{ backgroundColor: '#D4A373' }}
                  >
                    <div>
                      <div className="font-bold">8.0 – 15.0 ft: Hard Weathered Murrum / Granitic Sand</div>
                      <div className="text-[10px] text-white/90">High shear resistance, negligible settlement • SPT N: 35-45</div>
                    </div>
                    <span className="text-xs font-black bg-black/30 px-2.5 py-1 rounded-lg">310 kN/m²</span>
                  </div>

                  {/* Layer 4 */}
                  <div
                    onClick={() => setSoilDepth(18.0)}
                    className={`p-3 transition-all cursor-pointer flex justify-between items-center ${
                      soilDepth > 15.0 ? 'ring-4 ring-[#BA1A1A] z-10 brightness-110 font-bold' : 'opacity-80'
                    }`}
                    style={{ backgroundColor: '#5C5552' }}
                  >
                    <div>
                      <div className="font-bold">15.0 – 25.0+ ft: Solid Archean Granite Bedrock</div>
                      <div className="text-[10px] text-white/90">Crystalline igneous rock • SPT N: &gt; 60 (Refusal)</div>
                    </div>
                    <span className="text-xs font-black bg-black/30 px-2.5 py-1 rounded-lg">480+ kN/m²</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Active Layer Diagnostics & Foundation Recommendation (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              {/* SBC Meter Card */}
              <div className="bg-white p-5 rounded-3xl border border-[#D5C8B8] shadow-sm space-y-3">
                <span className="text-xs font-bold text-[#8C7D72] uppercase tracking-wider">
                  Safe Bearing Capacity at {soilDepth.toFixed(1)} ft:
                </span>

                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black font-serif text-[#9B3828]">
                    {currentSoilLayer.sbc}
                  </span>
                  <span className="text-sm font-bold text-[#6B5E54]">kN/m² (IS 1904)</span>
                </div>

                <div className="w-full bg-[#EFE7DD] h-3 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 via-[#0B685F] to-emerald-600 transition-all duration-300"
                    style={{ width: `${Math.min(100, (currentSoilLayer.sbc / 500) * 100)}%` }}
                  />
                </div>

                <p className="text-xs text-[#6B5E54] leading-relaxed">
                  {currentSoilLayer.description}
                </p>
              </div>

              {/* Foundation Recommendation Box */}
              <div className="bg-[#0B685F]/10 border border-[#0B685F]/30 p-5 rounded-3xl space-y-2">
                <div className="flex items-center gap-2 text-[#0B685F] font-bold text-xs uppercase tracking-wider">
                  <CheckCircle2 size={16} />
                  <span>Structural Engineer Recommendation</span>
                </div>
                <h4 className="font-bold text-sm text-[#3D2314]">
                  {currentSoilLayer.recommendedFooting}
                </h4>
                <p className="text-xs text-[#6B5E54] leading-relaxed">
                  Designed for G+2 residential load transfer with standard Factor of Safety (FoS = 2.5) per IS 456 / IS 1904.
                </p>
              </div>

              {/* Water Table & Seismic Zone */}
              <div className="bg-white p-4 rounded-3xl border border-[#D5C8B8] shadow-sm flex items-center justify-between text-xs font-semibold">
                <div>
                  <span className="text-[#8C7D72] block text-[10px] uppercase font-bold">Water Table Level</span>
                  <span className="text-[#3D2314] font-bold">18.5 ft below ground (Dry)</span>
                </div>
                <div className="text-right">
                  <span className="text-[#8C7D72] block text-[10px] uppercase font-bold">Seismic Zone</span>
                  <span className="text-[#0B685F] font-bold">Zone II / III (Bengaluru)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TAB 3: RCC STRUCTURAL FRAME & REBAR TWIN */}
      {/* ========================================================================= */}
      {activeStudioTab === 'structural_twin' && (
        <div className="p-6 sm:p-8 space-y-6 max-w-6xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-[#E8DFC8] gap-3">
            <div>
              <span className="text-xs font-bold text-[#9B3828] uppercase tracking-wider">
                RCC Superstructure &amp; Load Transfer
              </span>
              <h2 className="text-2xl font-bold font-serif text-[#3D2314] mt-0.5">
                Column Grid, Rebar Spec &amp; Seismic Deflection
              </h2>
              <p className="text-xs text-[#6B5E54]">
                IS 13920 ductile detailing, Tata Tiscon steel bar cage configurations, and structural deflection simulation.
              </p>
            </div>

            <button
              onClick={handleRunSeismicSim}
              disabled={isSeismicSimRunning}
              className="px-4 py-2 bg-[#9B3828] hover:bg-[#802D1F] text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <Zap size={16} className={isSeismicSimRunning ? 'animate-spin' : ''} />
              <span>{isSeismicSimRunning ? 'Simulating 0.24g Shake...' : 'Run Seismic Load Test'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Column Specifier */}
            <div className="bg-white p-5 rounded-3xl border border-[#D5C8B8] shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-[#3D2314] flex items-center gap-2">
                <Building2 size={17} className="text-[#9B3828]" />
                <span>Column Reinforcement (C1–C12)</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#8C7D72] block mb-1">
                    Steel Grade Specification
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedSteelGrade('Fe550D')}
                      className={`p-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        selectedSteelGrade === 'Fe550D'
                          ? 'bg-[#543319] text-white border-[#543319]'
                          : 'bg-[#FAF6F0] text-[#543319] border-[#E2D6C6]'
                      }`}
                    >
                      Tata Tiscon Fe 550D
                    </button>
                    <button
                      onClick={() => setSelectedSteelGrade('Fe500D')}
                      className={`p-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        selectedSteelGrade === 'Fe500D'
                          ? 'bg-[#543319] text-white border-[#543319]'
                          : 'bg-[#FAF6F0] text-[#543319] border-[#E2D6C6]'
                      }`}
                    >
                      JSW Neosteel Fe 500D
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase text-[#8C7D72] block mb-1">
                    Main Longitudinal Rebar Diameter
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[12, 16, 20, 25].map((dia) => (
                      <button
                        key={dia}
                        onClick={() => setColumnRebarDia(dia)}
                        className={`p-2 rounded-xl text-xs font-bold text-center border cursor-pointer ${
                          columnRebarDia === dia
                            ? 'bg-[#0B685F] text-white border-[#0B685F]'
                            : 'bg-[#FAF6F0] text-[#3D2314] border-[#E2D6C6]'
                        }`}
                      >
                        {dia}mm
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-[#FAF6F0] rounded-2xl border border-[#E8DFC8] space-y-1">
                  <div className="font-bold text-[#3D2314]">Column Cage Specification:</div>
                  <div className="text-[11px] text-[#6B5E54]">
                    • 8 Nos x {columnRebarDia}mm Dia High-Yield TMT Bars
                  </div>
                  <div className="text-[11px] text-[#6B5E54]">
                    • 8mm Lateral Ties @ 125mm c/c (135° Anti-Earthquake Hooks)
                  </div>
                  <div className="text-[11px] text-[#6B5E54]">
                    • Clear Concrete Cover: 40mm (IS 456 Table 16)
                  </div>
                </div>
              </div>
            </div>

            {/* Concrete Design Mix */}
            <div className="bg-white p-5 rounded-3xl border border-[#D5C8B8] shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-[#3D2314] flex items-center gap-2">
                <ShieldCheck size={17} className="text-[#0B685F]" />
                <span>Concrete Grade &amp; Slump Test</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#8C7D72] block mb-1">
                    Ready Mix Concrete (RMC) Grade
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['M25', 'M30', 'M35'] as const).map((grade) => (
                      <button
                        key={grade}
                        onClick={() => setSelectedConcreteGrade(grade)}
                        className={`p-2 rounded-xl text-xs font-bold text-center border cursor-pointer ${
                          selectedConcreteGrade === grade
                            ? 'bg-[#543319] text-white border-[#543319]'
                            : 'bg-[#FAF6F0] text-[#3D2314] border-[#E2D6C6]'
                        }`}
                      >
                        {grade}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-[#FAF6F0] rounded-2xl border border-[#E8DFC8] space-y-1">
                  <div className="font-bold text-[#3D2314]">28-Day Target Strength:</div>
                  <div className="text-lg font-black text-[#0B685F]">
                    {selectedConcreteGrade === 'M25' ? '31.6 MPa' : selectedConcreteGrade === 'M30' ? '38.2 MPa' : '43.5 MPa'}
                  </div>
                  <div className="text-[10px] text-[#8C7D72]">
                    Slump: 120 ± 25mm (Pumpable with Fly-ash Pozzolana cement)
                  </div>
                </div>

                <div className="p-3 bg-[#0B685F]/10 rounded-2xl border border-[#0B685F]/20 text-[11px] text-[#0B685F] font-semibold flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>UltraTech Building Solutions Certified</span>
                </div>
              </div>
            </div>

            {/* Seismic Simulation Diagnostic */}
            <div className="bg-white p-5 rounded-3xl border border-[#D5C8B8] shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-[#3D2314] flex items-center gap-2">
                <Activity size={17} className="text-[#BA1A1A]" />
                <span>IS 1893 Seismic Deflection Result</span>
              </h3>

              <div className="p-4 bg-[#FAF6F0] rounded-2xl border border-[#E8DFC8] text-center space-y-2">
                <span className="text-[10px] font-bold uppercase text-[#8C7D72]">
                  Peak Lateral Roof Drift (Simulated)
                </span>
                <div className="text-3xl font-black font-serif text-[#BA1A1A]">
                  {simulatedDeflection} mm
                </div>
                <div className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full inline-block">
                  Within Permissible Limit (&lt; 14.4 mm)
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-[#6B5E54]">
                <div className="flex justify-between">
                  <span>Base Shear (Vb):</span>
                  <span className="font-bold text-[#3D2314]">218.4 kN</span>
                </div>
                <div className="flex justify-between">
                  <span>Natural Period (Ta):</span>
                  <span className="font-bold text-[#3D2314]">0.28 seconds</span>
                </div>
                <div className="flex justify-between">
                  <span>Response Factor (R):</span>
                  <span className="font-bold text-[#3D2314]">5.0 (SMRF Frame)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. TAB 4: DIGEST & SPECS */}
      {/* ========================================================================= */}
      {activeStudioTab === 'digest' && (
        <div className="p-6 sm:p-8 space-y-6 max-w-6xl mx-auto w-full">
          <div className="flex justify-between items-center pb-4 border-b border-[#E8DFC8]">
            <div>
              <span className="text-xs font-bold text-[#9B3828] uppercase tracking-wider">
                Architectural Digest &amp; Case Study
              </span>
              <h2 className="text-2xl font-bold font-serif text-[#3D2314] mt-0.5">
                {selectedProject} — Structural Bioclimatic Living
              </h2>
            </div>
            <span className="px-3 py-1.5 bg-[#0B685F]/10 text-[#0B685F] rounded-full text-xs font-bold">
              FSC Timber &amp; Earth Masonry
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-[#D5C8B8] shadow-sm">
              <h3 className="font-bold text-sm text-[#3D2314] mb-2 flex items-center gap-2">
                <Compass size={16} className="text-[#9B3828]" />
                <span>Site &amp; Solar Daylight</span>
              </h3>
              <p className="text-xs text-[#6B5E54] leading-relaxed">
                Positioned with North-East glazed clerestory fenestration to harvest soft ambient morning illumination (Dawn to High Noon) without excessive solar radiation.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#D5C8B8] shadow-sm">
              <h3 className="font-bold text-sm text-[#3D2314] mb-2 flex items-center gap-2">
                <Layers size={16} className="text-[#0B685F]" />
                <span>Structural Framing &amp; Trusses</span>
              </h3>
              <p className="text-xs text-[#6B5E54] leading-relaxed">
                200x300mm Teakwood rafter spans anchored to M25 concrete tie-beams with concealed steel flitch plates.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#D5C8B8] shadow-sm">
              <h3 className="font-bold text-sm text-[#3D2314] mb-2 flex items-center gap-2">
                <Palette size={16} className="text-[#543319]" />
                <span>Active Materials Board</span>
              </h3>
              <p className="text-xs text-[#6B5E54] leading-relaxed">
                Currently configured with {selectedFloor.name} flooring paired with {selectedWall.name} on interior feature surfaces.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. TAB 5: TIMELINE TRACKER */}
      {/* ========================================================================= */}
      {activeStudioTab === 'timeline' && (
        <div className="p-6 sm:p-8 space-y-6 max-w-6xl mx-auto w-full">
          <div className="pb-4 border-b border-[#E8DFC8]">
            <h2 className="text-2xl font-bold font-serif text-[#3D2314]">
              {selectedProject} — Construction Milestones
            </h2>
            <p className="text-xs text-[#6B5E54]">Real-time site execution timeline and structural sign-offs.</p>
          </div>

          <div className="space-y-4">
            {[
              { phase: 'Phase 1: Soil Compaction & Plinth Footings', status: 'Completed', date: 'Week 1 - 4', progress: 100 },
              { phase: 'Phase 2: Heavy Timber Column Erection', status: 'In Progress (Active 3D)', date: 'Week 5 - 8', progress: 85 },
              { phase: 'Phase 3: Rafter Trusses & Clerestory Roof', status: 'Upcoming', date: 'Week 9 - 12', progress: 30 },
              { phase: 'Phase 4: Hearth Masonry & Basalt Cladding', status: 'Scheduled', date: 'Week 13 - 16', progress: 0 },
              { phase: `Phase 5: ${selectedFloor.name} Laying & Joinery`, status: 'Scheduled', date: 'Week 17 - 20', progress: 0 },
            ].map((milestone, idx) => (
              <div key={idx} className="bg-white p-4 rounded-2xl border border-[#D5C8B8] flex items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                    milestone.progress === 100 ? 'bg-[#0B685F] text-white' : milestone.progress > 0 ? 'bg-[#9B3828] text-white' : 'bg-[#EFE7DD] text-[#8C7D72]'
                  }`}>
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-[#3D2314]">{milestone.phase}</h4>
                    <span className="text-[10px] text-[#8C7D72]">{milestone.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#543319]">{milestone.status}</span>
                  <div className="w-24 bg-[#EFE7DD] rounded-full h-2 overflow-hidden hidden sm:block">
                    <div className="bg-[#0B685F] h-full rounded-full" style={{ width: `${milestone.progress}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. TAB 6: MATERIAL BOARD */}
      {/* ========================================================================= */}
      {activeStudioTab === 'materials' && (
        <div className="p-6 sm:p-8 space-y-6 max-w-6xl mx-auto w-full">
          <div className="pb-4 border-b border-[#E8DFC8]">
            <h2 className="text-2xl font-bold font-serif text-[#3D2314]">
              Tactile Material Palette &amp; Finishes
            </h2>
            <p className="text-xs text-[#6B5E54]">Sustainably sourced Indian timber, quarried stone, and earthen mortars.</p>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#9B3828] mb-3">
                Floor Materials &amp; Pavements
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {FLOOR_MATERIALS.map((mat) => (
                  <div
                    key={mat.id}
                    onClick={() => {
                      setSelectedFloor(mat);
                      setActiveStudioTab('visualizer');
                    }}
                    className={`bg-white p-3.5 rounded-2xl border transition-all cursor-pointer group ${
                      selectedFloor.id === mat.id
                        ? 'border-[#543319] ring-2 ring-[#543319]/20 shadow-md'
                        : 'border-[#D5C8B8] shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div
                      className="w-full h-24 rounded-xl border border-black/10 shadow-inner mb-2.5 transition-transform group-hover:scale-102"
                      style={{ backgroundColor: mat.color }}
                    />
                    <h4 className="font-bold text-xs text-[#3D2314] truncate">{mat.name}</h4>
                    <div className="text-[10px] text-[#0B685F] font-semibold">{mat.pricePerSqFt}</div>
                    <div className="text-[9px] text-[#8C7D72] mt-0.5 line-clamp-2">{mat.description}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#9B3828] mb-3">
                Wall Plasters &amp; Cladding
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {WALL_MATERIALS.map((mat) => (
                  <div
                    key={mat.id}
                    onClick={() => {
                      setSelectedWall(mat);
                      setActiveStudioTab('visualizer');
                    }}
                    className={`bg-white p-3.5 rounded-2xl border transition-all cursor-pointer group ${
                      selectedWall.id === mat.id
                        ? 'border-[#543319] ring-2 ring-[#543319]/20 shadow-md'
                        : 'border-[#D5C8B8] shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div
                      className="w-full h-24 rounded-xl border border-black/10 shadow-inner mb-2.5 transition-transform group-hover:scale-102"
                      style={{ backgroundColor: mat.color }}
                    />
                    <h4 className="font-bold text-xs text-[#3D2314] truncate">{mat.name}</h4>
                    <div className="text-[10px] text-[#0B685F] font-semibold">{mat.pricePerSqFt}</div>
                    <div className="text-[9px] text-[#8C7D72] mt-0.5 line-clamp-2">{mat.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 9. SOIL LAB TEST MODAL */}
      {/* ========================================================================= */}
      {isSoilReportModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-[#FAF7F2] rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-2xl border border-[#D5C8B8] flex flex-col animate-in zoom-in-95">
            <div className="px-6 py-4 bg-white border-b border-[#E8DFC8] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#0B685F] text-white flex items-center justify-center font-bold">
                  <FileCheck size={18} />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-lg text-[#3D2314]">
                    Geotechnical Soil Investigation Report
                  </h3>
                  <span className="text-[11px] text-[#8C7D72]">Lab Ref: GEO-BLR-2025-098 • Kanakapura Site</span>
                </div>
              </div>
              <button
                onClick={() => setIsSoilReportModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#F2EAE0] text-[#8C7D72] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs text-[#3D2314]">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-white rounded-2xl border border-[#D5C8B8]">
                  <span className="text-[10px] text-[#8C7D72] block font-bold">Liquid Limit (LL)</span>
                  <span className="text-sm font-black text-[#543319]">34.2 %</span>
                </div>
                <div className="p-3 bg-white rounded-2xl border border-[#D5C8B8]">
                  <span className="text-[10px] text-[#8C7D72] block font-bold">Plastic Limit (PL)</span>
                  <span className="text-sm font-black text-[#543319]">18.5 %</span>
                </div>
                <div className="p-3 bg-white rounded-2xl border border-[#D5C8B8]">
                  <span className="text-[10px] text-[#8C7D72] block font-bold">Cohesion (c)</span>
                  <span className="text-sm font-black text-[#543319]">28.0 kN/m²</span>
                </div>
                <div className="p-3 bg-white rounded-2xl border border-[#D5C8B8]">
                  <span className="text-[10px] text-[#8C7D72] block font-bold">Friction Angle (φ)</span>
                  <span className="text-sm font-black text-[#543319]">26.5°</span>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-[#D5C8B8] space-y-2">
                <h4 className="font-bold text-sm text-[#0B685F]">Summary of Geotechnical Findings</h4>
                <p className="text-[#6B5E54] leading-relaxed">
                  Borehole BH-1 reached refusal at 22.4 ft upon encountering bedrock. Standard Penetration Test (SPT) N-values increase progressively from N=10 in topsoil to N=26 at 6.0 ft depth. The site exhibits excellent bearing without excessive swell-shrink risks. Isolated trapezoidal RCC footings placed at 6.0 ft to 7.0 ft depth with an allowable bearing capacity of 195 kN/m² are recommended for residential load safety.
                </p>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-[#E8DFC8] flex justify-end">
              <button
                onClick={() => setIsSoilReportModalOpen(false)}
                className="px-4 py-2 bg-[#543319] hover:bg-[#3D2314] text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 10. SPEC & COST SHEET MODAL */}
      {/* ========================================================================= */}
      {isCostSheetOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-[#FAF7F2] rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-hidden shadow-2xl border border-[#D5C8B8] flex flex-col animate-in zoom-in-95">
            <div className="px-6 py-4 bg-white border-b border-[#E8DFC8] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#9B3828] text-white flex items-center justify-center font-bold">
                  <FileText size={18} />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-lg text-[#3D2314]">
                    Bill of Quantities &amp; Spec Sheet
                  </h3>
                  <span className="text-[11px] text-[#8C7D72]">Project: {selectedProject} (Architectural &amp; Structural Shell)</span>
                </div>
              </div>
              <button
                onClick={() => setIsCostSheetOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#F2EAE0] text-[#8C7D72] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#D5C8B8] text-[#7C6655] uppercase text-[10px]">
                    <th className="pb-2">Component</th>
                    <th className="pb-2">Specification &amp; Grade</th>
                    <th className="pb-2">Qty</th>
                    <th className="pb-2">Rate</th>
                    <th className="pb-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDE4D9] font-medium text-[#3D2314]">
                  <tr>
                    <td className="py-2.5 font-bold">Roof Timber Trusses</td>
                    <td>Grade A Teak (200x300mm)</td>
                    <td>142 Rft</td>
                    <td>₹4,850/ft</td>
                    <td className="text-right font-bold">₹6,88,700</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold">Load Columns</td>
                    <td>Sal Wood Posts with MS Flitch</td>
                    <td>5 Units</td>
                    <td>₹18,500/unit</td>
                    <td className="text-right font-bold">₹92,500</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold">Hearth Fireplace</td>
                    <td>Basalt &amp; Bio-Ethanol Refractory</td>
                    <td>1 Set</td>
                    <td>₹68,000</td>
                    <td className="text-right font-bold">₹68,000</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold">Floor Surface ({selectedFloor.name})</td>
                    <td>{selectedFloor.tag} with 3mm Brass Inlay</td>
                    <td>640 sq.ft</td>
                    <td>{selectedFloor.pricePerSqFt}</td>
                    <td className="text-right font-bold">
                      ₹{Math.round(640 * parseInt(selectedFloor.pricePerSqFt.replace(/[^0-9]/g, ''))).toLocaleString('en-IN')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold">Wall Finish ({selectedWall.name})</td>
                    <td>{selectedWall.tag}</td>
                    <td>980 sq.ft</td>
                    <td>{selectedWall.pricePerSqFt}</td>
                    <td className="text-right font-bold">
                      ₹{Math.round(980 * parseInt(selectedWall.pricePerSqFt.replace(/[^0-9]/g, ''))).toLocaleString('en-IN')}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold">Clerestory Louvers</td>
                    <td>Acoustic Thermal Teak Fins</td>
                    <td>180 sq.ft</td>
                    <td>₹1,200/sq.ft</td>
                    <td className="text-right font-bold">₹2,16,000</td>
                  </tr>
                </tbody>
              </table>

              <div className="p-4 bg-white rounded-2xl border border-[#D5C8B8] flex justify-between items-center mt-4">
                <span className="font-bold text-sm text-[#3D2314]">Total Estimated Shell &amp; Finishes:</span>
                <span className="text-lg font-black text-[#9B3828]">
                  ₹{(
                    688700 +
                    92500 +
                    68000 +
                    Math.round(640 * parseInt(selectedFloor.pricePerSqFt.replace(/[^0-9]/g, ''))) +
                    Math.round(980 * parseInt(selectedWall.pricePerSqFt.replace(/[^0-9]/g, ''))) +
                    216000
                  ).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-[#E8DFC8] flex justify-end gap-2.5">
              <button
                onClick={() => {
                  alert('Spec Sheet PDF exported for ' + selectedProject);
                  setIsCostSheetOpen(false);
                }}
                className="px-4 py-2 bg-[#543319] hover:bg-[#3D2314] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={14} />
                <span>Export PDF Spec Sheet</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 11. STUDIO AI ARCHITECT DRAWER */}
      {/* ========================================================================= */}
      {isAiArchitectOpen && (
        <div className="fixed inset-y-0 right-0 w-full sm:w-[440px] bg-[#FAF7F2] shadow-2xl border-l border-[#D5C8B8] z-50 flex flex-col animate-in slide-in-from-right duration-200">
          <div className="p-4 bg-[#0B685F] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-[#A2F4EB]" />
              <div>
                <h3 className="font-bold text-sm">Studio AI Engineer</h3>
                <p className="text-[10px] text-[#A2F4EB]">Earth &amp; Structure Specialist</p>
              </div>
            </div>
            <button
              onClick={() => setIsAiArchitectOpen(false)}
              className="p-1 rounded-full hover:bg-white/20 text-white cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
            {aiChatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-2xl leading-relaxed ${
                  msg.sender === 'ai'
                    ? 'bg-white text-[#3D2314] border border-[#D5C8B8] shadow-xs'
                    : 'bg-[#543319] text-white ml-6'
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="p-3 bg-white border-t border-[#E8DFC8] flex flex-wrap gap-1.5">
            {[
              'Explain soil SBC & foundation',
              'Analyze solar daylight & shadow',
              'Check Tata Tiscon Fe550D rebar',
              'Simulate seismic lateral drift',
            ].map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendAiPrompt(p)}
                className="text-[10px] font-semibold bg-[#FAF6F0] hover:bg-[#EFE7DD] text-[#543319] px-2.5 py-1 rounded-full border border-[#D5C8B8] cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white border-t border-[#E8DFC8] flex gap-2">
            <input
              type="text"
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendAiPrompt()}
              placeholder="Ask about soil testing, RCC rebar, or daylight simulations..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#D5C8B8] text-xs outline-none focus:border-[#0B685F]"
            />
            <button
              onClick={() => handleSendAiPrompt()}
              className="p-2.5 bg-[#0B685F] hover:bg-[#004D40] text-white rounded-xl transition-colors cursor-pointer"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
