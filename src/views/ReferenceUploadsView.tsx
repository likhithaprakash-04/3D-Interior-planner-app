import React, { useState } from 'react';
import { UserProfile, ReferenceImage, ActiveTab } from '../types';
import { MOCK_REFERENCE_IMAGES } from '../data/mockData';
import {
  Sparkles,
  Upload,
  Layers,
  Palette,
  CheckCircle2,
  Box,
  RefreshCw,
  Plus,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ReferenceUploadsViewProps {
  user: UserProfile;
  onNavigate: (tab: ActiveTab) => void;
}

export const ReferenceUploadsView: React.FC<ReferenceUploadsViewProps> = ({
  user,
  onNavigate,
}) => {
  const [references, setReferences] = useState<ReferenceImage[]>(MOCK_REFERENCE_IMAGES);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const handleSimulateUpload = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      const newRef: ReferenceImage = {
        id: `ref-${Date.now()}`,
        imageUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuB2yK2P_R31y8Vv7s0V_o0aI4zJc2bN8fE9tL0wP4e_rT8qX5yZ3uA1vB6mC9dE4fG7hI0jK2lM5nO8pQ1rS4tU7vW0xY3z',
        title: 'Minimalist Japandi Zen Courtyard',
        detectedStyle: 'Japandi & Vedic Fusion',
        detectedColors: ['#EAE5DC', '#7A6B5D', '#3B3028'],
        materials: ['Micro-cement plaster', 'Oak batten wall', 'Fluted stone'],
      };
      setReferences([newRef, ...references]);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#6B4226', '#C5A059'],
      });
      alert('AI extracted style palette & materials! You can now apply it to your 3D Studio.');
    }, 1600);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
            <Sparkles size={14} />
            <span>AI Moodboard & Style Extraction Engine</span>
          </div>
          <h1 className="text-2xl font-bold text-[#502C12] font-display">
            Reference Images & Moodboard Tagging
          </h1>
          <p className="text-xs text-[#83746C] mt-0.5">
            Upload Pinterest, Instagram, or magazine photos — Gemini AI extracts styles, textures, and color codes.
          </p>
        </div>

        <button
          onClick={handleSimulateUpload}
          disabled={isAnalyzing}
          className="px-5 py-2.5 rounded-full bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw size={15} className="animate-spin text-[#FFE088]" /> Analyzing with Gemini...
            </>
          ) : (
            <>
              <Plus size={16} /> Upload Reference Photo
            </>
          )}
        </button>
      </div>

      {/* Upload Drag Drop Area */}
      <div
        onClick={handleSimulateUpload}
        className="border-2 border-dashed border-[#D5C3B9] hover:border-[#6B4226] bg-[#F9F3EA] rounded-3xl p-8 text-center cursor-pointer transition-colors"
      >
        <Upload size={32} className="mx-auto text-[#6B4226] mb-2" />
        <h3 className="font-bold text-sm text-[#502C12]">Upload Inspiration Photos</h3>
        <p className="text-xs text-[#83746C] mt-1 max-w-md mx-auto">
          Drag & drop JPEG, PNG, or web links. Our neural network will auto-tag architectural styles (Nalukettu, Brutalist, Japandi, Contemporary).
        </p>
      </div>

      {/* Reference Moodboards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {references.map((ref) => (
          <div
            key={ref.id}
            className="bg-white rounded-3xl overflow-hidden border border-[#E7E2D9] shadow-xs flex flex-col justify-between"
          >
            <div className="relative h-48 bg-[#EDE0D0]">
              <img src={ref.imageUrl} alt={ref.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#502C12]/90 backdrop-blur-xs text-white text-[10px] font-bold">
                {ref.detectedStyle}
              </span>
            </div>

            <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-sm text-[#502C12]">{ref.title}</h4>

                {/* Color Palette Swatches */}
                <div className="mt-3">
                  <span className="text-[10px] font-bold text-[#83746C] uppercase">Extracted Palette:</span>
                  <div className="flex gap-2 mt-1">
                    {ref.detectedColors.map((color, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full border border-black/10 shadow-2xs"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>

                {/* Detected Materials */}
                <div className="mt-3">
                  <span className="text-[10px] font-bold text-[#83746C] uppercase">Detected Materials:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {ref.materials.map((m, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-semibold px-2 py-0.5 bg-[#F5EFE6] text-[#502C12] rounded-md border border-[#D5C3B9]/50"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  alert(`Applied "${ref.detectedStyle}" texture & color palette to 3D Interior & Exterior Studio!`);
                  onNavigate('interior');
                }}
                className="w-full py-2.5 bg-[#502C12] hover:bg-[#6B4226] text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Box size={14} /> Apply This Style to 3D Model
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
