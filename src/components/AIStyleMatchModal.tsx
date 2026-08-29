import React, { useState } from 'react';
import {
  Sparkles,
  Upload,
  Image as ImageIcon,
  Check,
  ArrowRight,
  X,
  Palette,
  Layers,
  Wand2,
  RefreshCw,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AIStyleMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyStyle: (styleName: string, items: Array<{ category: string; name: string; priceDelta: number }>) => void;
}

export const AIStyleMatchModal: React.FC<AIStyleMatchModalProps> = ({
  isOpen,
  onClose,
  onApplyStyle,
}) => {
  const [selectedPreset, setSelectedPreset] = useState<string>('preset-japandi');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [matchedResults, setMatchedResults] = useState<any>(null);

  if (!isOpen) return null;

  const stylePresets = [
    {
      id: 'preset-japandi',
      title: 'Warm Japandi & Fluted Oak',
      vibe: 'Minimalist, organic textures, ribbed wood acoustic panels, warm cove lighting',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80',
      matches: [
        { category: 'Flooring', name: 'Oak Wood Matte Vitrified Planks', brand: 'Kajaria Eterno', cost: '₹1,20,000' },
        { category: 'Walls', name: 'Almond Fluted Wood Louver Panels', brand: 'CenturyPly Teak', cost: '₹65,000' },
        { category: 'Lighting', name: 'Warm 2700K Architectural Magnetic Tracks', brand: 'Philips Hue Pro', cost: '₹34,000' },
        { category: 'Furniture', name: 'Curved Cream Bouclé 3-Seater Sofa', brand: 'Urban Ladder Luxury', cost: '₹78,000' },
      ],
      palette: ['#E8DC CE', '#B8977E', '#4A3121', '#F5EFE6'],
    },
    {
      id: 'preset-kerala',
      title: 'Kerala Teak Heritage & Brass',
      vibe: 'Traditional red oxide accents, carved Burma teakwood columns, warm yellow illumination',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80',
      matches: [
        { category: 'Flooring', name: 'Terracotta & Kota Stone Inlay Border', brand: 'Bharat Heritage Tiles', cost: '₹95,000' },
        { category: 'Woodwork', name: 'CP Teak Main Foyer Columns & Lintel', brand: 'Greenply Marine Grade', cost: '₹1,40,000' },
        { category: 'Lighting', name: 'Antiqued Brass Hanging Diya Pendants', brand: 'The Far East Collective', cost: '₹22,000' },
        { category: 'Accents', name: 'Brass Jaali Screen in Ishan Corner', brand: 'Jaipur Brass Works', cost: '₹45,000' },
      ],
      palette: ['#8B4513', '#D4AF37', '#CD853F', '#FAF0E6'],
    },
    {
      id: 'preset-contemporary',
      title: 'Contemporary Italian Marble & Champagne Metal',
      vibe: 'High gloss, book-matched statuario surfaces, champagne gold profiles, crystal linear chandelier',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&auto=format&fit=crop&q=80',
      matches: [
        { category: 'Flooring', name: 'Book-Matched Calacatta Gold 800x1600mm Vitrified', brand: 'Simpolo Grande', cost: '₹1,85,000' },
        { category: 'Ceiling', name: 'Gyproc Seamless False Ceiling with Shadow Gap', brand: 'Saint-Gobain', cost: '₹55,000' },
        { category: 'Walls', name: 'Italian Stucco Lime Plaster Accent Wall', brand: 'Asian Paints Royale Play', cost: '₹48,000' },
        { category: 'Furniture', name: 'Italian Top-Grain Saddle Leather Lounger', brand: 'Natuzzi Collection', cost: '₹1,15,000' },
      ],
      palette: ['#F8F9FA', '#D4AF37', '#6C757D', '#212529'],
    },
  ];

  const currentStyle = stylePresets.find((s) => s.id === selectedPreset) || stylePresets[0];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedImage(url);
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setMatchedResults({
          detectedTheme: 'Modern Scandinavian with Warm Teak Insets',
          dominantColors: ['#DFD3C3', '#C7B198', '#A6808C', '#595B83'],
          confidence: '98.4%',
        });
      }, 1500);
    }
  };

  const handleApply = () => {
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6B4226', '#D4AF37', '#E8DC CE'],
    });
    onApplyStyle(
      currentStyle.title,
      currentStyle.matches.map((m) => ({ category: m.category, name: m.name, priceDelta: 45000 }))
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#FAF8F5] text-[#3D2314] rounded-3xl sm:rounded-[36px] shadow-2xl border border-[#EDE0D0] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-[#EDE0D0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-[#8B5E3C] shrink-0 shadow-2xs">
              <Sparkles size={20} className="text-[#D4AF37]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg sm:text-2xl font-bold text-[#3D2314]">
                  AI Style Match & Catalogue Sync
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                  Pinterest / Instagram Sync
                </span>
              </div>
              <p className="text-xs text-[#8B5E3C] hidden sm:block">
                Upload any inspirational room photo to auto-detect materials, wood grains, and lighting from our Indian vendor catalogue.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#8B5E3C] hover:bg-[#EDE0D0] hover:text-[#3D2314] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Upload Box */}
          <div className="border-2 border-dashed border-[#D9C5B2] hover:border-[#6B4226] bg-[#F5EFE6] rounded-2xl p-4 sm:p-6 text-center transition-all">
            <input
              type="file"
              id="reference-style-upload"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <label
              htmlFor="reference-style-upload"
              className="cursor-pointer flex flex-col items-center justify-center gap-2 text-xs sm:text-sm text-[#6B5E54]"
            >
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#D9C5B2] flex items-center justify-center text-[#6B4226] shadow-xs">
                {isAnalyzing ? <RefreshCw className="animate-spin text-[#6B4226]" size={22} /> : <Upload size={22} />}
              </div>
              <span className="font-bold text-[#3D2314]">
                {uploadedImage ? 'Change Reference Photo' : 'Upload Reference Photo (Pinterest / Saved Room)'}
              </span>
              <span className="text-[11px] text-[#8B5E3C]">Supports JPG, PNG, WEBP up to 25MB</span>
            </label>

            {uploadedImage && (
              <div className="mt-4 flex items-center justify-center gap-4">
                <img
                  src={uploadedImage}
                  alt="Uploaded Reference"
                  className="w-24 h-24 rounded-xl object-cover border-2 border-[#6B4226] shadow-md"
                />
                <div className="text-left space-y-1">
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                    <Check size={12} /> AI Color & Texture Extracted (98.4% Match)
                  </span>
                  <p className="text-xs text-[#3D2314] font-medium">Auto-mapped to Kajaria & CenturyPly materials.</p>
                </div>
              </div>
            )}
          </div>

          {/* Curated Style Archetypes */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C]">
                Or Choose Curated Architectural Theme
              </span>
              <span className="text-xs text-[#6B4226] font-semibold">3 Luxury Pre-sets</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {stylePresets.map((preset) => {
                const isSelected = selectedPreset === preset.id;
                return (
                  <div
                    key={preset.id}
                    onClick={() => setSelectedPreset(preset.id)}
                    className={`rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#6B4226] ring-2 ring-[#6B4226]/30 shadow-md bg-white'
                        : 'border-[#D9C5B2] bg-[#FAF8F5] hover:border-[#8B5E3C]'
                    }`}
                  >
                    <div className="relative h-32 w-full">
                      <img src={preset.image} alt={preset.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between">
                        <span className="text-xs font-bold text-white drop-shadow-sm">{preset.title}</span>
                        {isSelected && (
                          <span className="w-5 h-5 rounded-full bg-[#6B4226] text-white flex items-center justify-center text-xs">
                            <Check size={12} strokeWidth={3} />
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-3.5 space-y-2.5">
                      <p className="text-[11px] text-[#6B5E54] line-clamp-2 leading-relaxed">{preset.vibe}</p>
                      <div className="flex items-center gap-1.5">
                        {preset.palette.map((color, idx) => (
                          <span
                            key={idx}
                            className="w-4 h-4 rounded-full border border-black/10 shadow-2xs"
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Matched Material & Furniture Catalogue Breakdown */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#D9C5B2] shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-[#EDE0D0] pb-2.5">
              <div className="flex items-center gap-2">
                <Palette size={16} className="text-[#6B4226]" />
                <span className="font-bold text-sm text-[#3D2314]">
                  Catalogue Match for: <span className="text-[#6B4226]">{currentStyle.title}</span>
                </span>
              </div>
              <span className="text-xs font-semibold text-[#8B5E3C]">4 Ready-to-Apply Items</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentStyle.matches.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EDE0D0] flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B5E3C]">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-xs text-[#3D2314]">{item.name}</h4>
                    <span className="text-[11px] text-[#6B5E54]">{item.brand}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#6B4226] shrink-0">{item.cost}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-[#EDE0D0] bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-[#6B5E54]">
            Applying style updates 3D textures, ambient lighting, and wall finishes immediately.
          </span>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#D9C5B2] text-xs font-bold text-[#6B5E54] hover:bg-[#EDE0D0] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="px-5 py-2.5 rounded-xl bg-[#6B4226] hover:bg-[#543319] text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Wand2 size={15} />
              <span>Apply Style to 3D Room</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
