import React, { useState } from 'react';
import { PlotDetails, ActiveTab } from '../types';
import {
  Ruler,
  Camera,
  Upload,
  Sparkles,
  MapPin,
  CheckCircle2,
  Compass,
  FileCheck,
  RefreshCw,
  Eye,
  Layers,
} from 'lucide-react';

interface SiteMeasurementViewProps {
  plot: PlotDetails;
  onUpdatePlot: (plot: PlotDetails) => void;
  onNavigate: (tab: ActiveTab) => void;
}

export const SiteMeasurementView: React.FC<SiteMeasurementViewProps> = ({
  plot,
  onUpdatePlot,
  onNavigate,
}) => {
  const [activeMode, setActiveMode] = useState<'manual' | 'ar-camera' | 'deed-upload'>('manual');
  const [isScanning, setIsScanning] = useState(false);
  const [ocrResult, setOcrResult] = useState<string | null>(null);

  // Form states
  const [lengthFt, setLengthFt] = useState(plot.lengthFt);
  const [breadthFt, setBreadthFt] = useState(plot.breadthFt);
  const [facing, setFacing] = useState(plot.facing);
  const [roadWidthFt, setRoadWidthFt] = useState(plot.roadWidthFt);
  const [city, setCity] = useState(plot.city);
  const [soilType, setSoilType] = useState<string>(plot.soilType || 'Red Soil');

  const totalArea = lengthFt * breadthFt;

  const handleSaveManual = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePlot({
      lengthFt,
      breadthFt,
      totalAreaSqFt: totalArea,
      facing,
      roadWidthFt,
      city,
      soilType,
      waterTableDepthFt: 45,
    });
    alert('Plot dimensions and boundary conditions updated successfully!');
  };

  const handleSimulateDeedUpload = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setLengthFt(60);
      setBreadthFt(40);
      setFacing('East');
      setRoadWidthFt(30);
      setCity('Bengaluru');
      setSoilType('Clayey Loam (Hard Stiff)');
      setOcrResult(
        'Survey Deed OCR Verified (Katha #4401/B): Plot boundaries 60.00 ft x 40.00 ft, East Facing with 30ft Municipal Road. Verified by Department of Stamps & Registration.'
      );
      onUpdatePlot({
        lengthFt: 60,
        breadthFt: 40,
        totalAreaSqFt: 2400,
        facing: 'East',
        roadWidthFt: 30,
        city: 'Bengaluru',
        soilType: 'Clayey Loam (Hard Stiff)',
        waterTableDepthFt: 40,
      });
    }, 1800);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
            <Ruler size={14} />
            <span>Site Measurement & Plot Surveying</span>
          </div>
          <h1 className="text-2xl font-bold text-[#502C12] font-display">
            Plot Dimensions, Setbacks & Soil Matrix
          </h1>
          <p className="text-xs text-[#83746C] mt-0.5">
            Configure plot boundaries via manual measurements, AR/GPS camera survey, or Sale Deed sketch OCR.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex bg-[#F5EFE6] p-1 rounded-2xl border border-[#D5C3B9]">
          <button
            onClick={() => setActiveMode('manual')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeMode === 'manual'
                ? 'bg-[#502C12] text-white shadow-xs'
                : 'text-[#51443D] hover:text-[#502C12]'
            }`}
          >
            Manual Entry
          </button>
          <button
            onClick={() => setActiveMode('ar-camera')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeMode === 'ar-camera'
                ? 'bg-[#502C12] text-white shadow-xs'
                : 'text-[#51443D] hover:text-[#502C12]'
            }`}
          >
            📷 AR/GPS Scanner
          </button>
          <button
            onClick={() => setActiveMode('deed-upload')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeMode === 'deed-upload'
                ? 'bg-[#502C12] text-white shadow-xs'
                : 'text-[#51443D] hover:text-[#502C12]'
            }`}
          >
            📄 Deed OCR
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Input Form or AR/Deed Scan Simulation */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#E7E2D9] shadow-xs space-y-6">
          {activeMode === 'manual' && (
            <form onSubmit={handleSaveManual} className="space-y-4">
              <h3 className="font-bold text-base text-[#502C12] font-display">Plot Boundary Dimensions</h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A3121] mb-1">Length (Frontage / Feet)</label>
                  <input
                    type="number"
                    required
                    value={lengthFt}
                    onChange={(e) => setLengthFt(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#805533] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A3121] mb-1">Breadth (Depth / Feet)</label>
                  <input
                    type="number"
                    required
                    value={breadthFt}
                    onChange={(e) => setBreadthFt(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#805533] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A3121] mb-1">Road Width (Feet)</label>
                  <input
                    type="number"
                    value={roadWidthFt}
                    onChange={(e) => setRoadWidthFt(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-sm font-semibold focus:ring-2 focus:ring-[#805533] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A3121] mb-1">Direction Facing</label>
                  <select
                    value={facing}
                    onChange={(e) => setFacing(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#805533] focus:outline-none"
                  >
                    <option value="East">East (Most Auspicious / Surya)</option>
                    <option value="North">North (Kubera)</option>
                    <option value="North-East">North-East (Ishan)</option>
                    <option value="West">West (Varuna)</option>
                    <option value="South">South</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A3121] mb-1">Soil / Geological Type</label>
                  <select
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#805533] focus:outline-none"
                  >
                    <option>Red Soil (Standard Bearing Capacity)</option>
                    <option>Black Cotton Soil (Requires Pile Foundation)</option>
                    <option>Sandy Loam Soil (Requires Raft Footing)</option>
                    <option>Rocky Hard Stiff</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A3121] mb-1">City / Municipal Zone</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#805533] focus:outline-none"
                  >
                    <option>Bengaluru (BBMP)</option>
                    <option>Hyderabad (GHMC)</option>
                    <option>Mumbai (BMC)</option>
                    <option>Chennai (CMDA)</option>
                    <option>Pune (PMC)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-[#502C12] hover:bg-[#6B4226] text-white text-xs font-bold rounded-2xl shadow-md transition-colors"
              >
                Save & Recalculate Setbacks
              </button>
            </form>
          )}

          {activeMode === 'ar-camera' && (
            <div className="space-y-4 text-center">
              <div className="relative aspect-video rounded-2xl bg-black/90 overflow-hidden flex flex-col items-center justify-center text-white border-2 border-[#502C12]">
                <div className="absolute inset-4 border border-dashed border-[#FFE088]/60 rounded-xl flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border-2 border-emerald-400 flex items-center justify-center animate-ping" />
                </div>
                <Camera size={36} className="text-[#FFE088] mb-2" />
                <p className="text-sm font-bold">AR On-Site Camera Measurement</p>
                <p className="text-xs text-[#E9B08C]">Point your camera at plot corner boundaries to auto-detect boundary pegs</p>
              </div>
              <button
                onClick={() => alert('AR Camera calibrating GPS coordinates: 12.9716° N, 77.5946° E')}
                className="px-6 py-2.5 bg-[#502C12] text-white text-xs font-bold rounded-full shadow-md hover:bg-[#6B4226]"
              >
                Calibrate On-Site GPS Coordinates
              </button>
            </div>
          )}

          {activeMode === 'deed-upload' && (
            <div className="space-y-4">
              <div
                onClick={handleSimulateDeedUpload}
                className="border-2 border-dashed border-[#D5C3B9] hover:border-[#6B4226] rounded-2xl p-8 text-center cursor-pointer bg-[#F9F3EA] transition-colors"
              >
                <Upload size={32} className="mx-auto text-[#6B4226] mb-2" />
                <h4 className="font-bold text-sm text-[#502C12]">Upload Sale Deed / Registered Survey Sketch</h4>
                <p className="text-xs text-[#83746C] mt-1">
                  Drag and drop PDF or photo of survey sketch (EC / Katha / Title Deed) for instant AI OCR dimension extraction.
                </p>
              </div>

              {isScanning && (
                <div className="p-4 bg-white rounded-2xl border border-[#E7E2D9] flex items-center gap-3">
                  <RefreshCw size={18} className="animate-spin text-[#6B4226]" />
                  <span className="text-xs font-bold text-[#502C12]">Scanning Deed boundaries with Gemini AI OCR...</span>
                </div>
              )}

              {ocrResult && (
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 size={16} className="text-emerald-700" />
                    <span>OCR Boundary Extraction Completed</span>
                  </div>
                  <p>{ocrResult}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Calculated Setbacks & Municipal FAR Rules */}
        <div className="bg-[#F9F3EA] rounded-3xl p-6 border border-[#D5C3B9] shadow-xs space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-base text-[#502C12] font-display">
              Municipal Setback Matrix ({city.split(' ')[0]})
            </h3>

            <div className="p-4 bg-white rounded-2xl border border-[#E7E2D9] shadow-2xs space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#83746C]">Total Plot Area:</span>
                <strong className="text-[#502C12]">{totalArea} sq.ft</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#83746C]">Front Setback Required:</span>
                <strong className="text-[#502C12]">5.0 ft (Facing Road)</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#83746C]">Rear Setback Required:</span>
                <strong className="text-[#502C12]">4.0 ft</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#83746C]">Left & Right Side Setbacks:</span>
                <strong className="text-[#502C12]">3.5 ft each</strong>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-[#E7E2D9] pt-2">
                <span className="text-[#83746C]">Max Permissible Built-up:</span>
                <strong className="text-emerald-700 font-bold">~{(totalArea * 1.75).toFixed(0)} sq.ft (FAR 1.75)</strong>
              </div>
            </div>

            <div className="p-3.5 bg-[#FFF9EF] rounded-2xl border border-[#C5A059]/30 text-xs text-[#735C00] space-y-1">
              <span className="font-bold">Soil Foundation Notice:</span>
              <p className="text-[11px] leading-relaxed text-[#4A3121]">
                {soilType.includes('Black Cotton')
                  ? '⚠️ Black Cotton soil requires Under-reamed Piles with RCC Plinth beams to prevent settlement cracks.'
                  : '✓ Standard Isolated RCC footings (5ft depth) are structurally verified for this plot.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('floorplans')}
            className="w-full py-3 bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2"
          >
            Find Matching Floor Plans For This Plot →
          </button>
        </div>
      </div>
    </div>
  );
};
