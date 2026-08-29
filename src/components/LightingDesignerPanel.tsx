import React from 'react';
import {
  Sun,
  Moon,
  Sunset,
  Sunrise,
  Sliders,
  Sparkles,
  Zap,
  Lightbulb,
  Check,
  X,
} from 'lucide-react';
import { useI18n } from '../context/I18nContext';

export type TimeOfDay = 'dawn' | 'morning' | 'noon' | 'golden_hour' | 'night';
export type ColorTemp = 'warm' | 'neutral' | 'cool';

export interface LightingState {
  timeOfDay: TimeOfDay;
  ambientIntensity: number; // 0 - 100
  taskIntensity: number; // 0 - 100
  accentIntensity: number; // 0 - 100
  colorTemp: ColorTemp;
}

interface LightingDesignerPanelProps {
  lighting: LightingState;
  onChange: (updated: Partial<LightingState>) => void;
  roomName?: string;
  onClose?: () => void;
}

export const LightingDesignerPanel: React.FC<LightingDesignerPanelProps> = ({
  lighting,
  onChange,
  roomName = 'Living Room',
  onClose,
}) => {
  const { t } = useI18n();

  const times: Array<{ id: TimeOfDay; label: string; icon: React.ReactNode; color: string; desc: string }> = [
    {
      id: 'dawn',
      label: 'Dawn',
      icon: <Sunrise size={15} className="text-amber-500" />,
      color: 'from-amber-200 to-rose-200',
      desc: '6:00 AM — Soft cool pink-amber morning horizon',
    },
    {
      id: 'morning',
      label: 'Morning',
      icon: <Sun size={15} className="text-amber-400" />,
      color: 'from-amber-100 to-yellow-100',
      desc: '9:00 AM — Fresh east-facing clear sunlight',
    },
    {
      id: 'noon',
      label: 'Noon',
      icon: <Sun size={15} className="text-amber-600" />,
      color: 'from-yellow-50 to-white',
      desc: '12:00 PM — Overhead bright vertical illumination',
    },
    {
      id: 'golden_hour',
      label: 'Golden Hour',
      icon: <Sunset size={15} className="text-amber-600" />,
      color: 'from-amber-400 to-orange-500',
      desc: '5:30 PM — Rich golden warm directional amber glow',
    },
    {
      id: 'night',
      label: 'Night',
      icon: <Moon size={15} className="text-indigo-400" />,
      color: 'from-slate-900 to-indigo-950',
      desc: '9:00 PM — Cozy cove, chandelier & accent spotlights',
    },
  ];

  return (
    <div
      id="lighting-designer-panel"
      className="p-4 sm:p-5 rounded-3xl bg-white/98 backdrop-blur-xl border border-[#D9C5B2] shadow-2xl space-y-4 text-[#3D2314]"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#EDE0D0] pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-900 shadow-2xs">
            <Lightbulb size={17} />
          </div>
          <div>
            <h3 className="font-serif text-sm sm:text-base font-bold text-[#3D2314] leading-tight">
              {t('lightingDesigner', 'Lighting & Daylight Studio')}
            </h3>
            <p className="text-[11px] text-[#8B5E3C]">
              Real-time lumen tuning for <span className="font-bold text-[#3D2314]">{roomName}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 uppercase tracking-wider">
            Live Shader
          </span>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-[#F2E8DC] text-[#6B5E54] hover:text-[#3D2314] transition-colors cursor-pointer ml-1"
              title="Close Lighting Panel"
              aria-label="Close Lighting Panel"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* 1. Time of Day Daylight Simulator Ribbon */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C] flex items-center gap-1.5">
            <Sun size={13} className="text-[#D4AF37]" />
            <span>Time of Day Simulator</span>
          </label>
          <span className="text-[11px] font-semibold text-[#6B4226] capitalize">
            {times.find((t) => t.id === lighting.timeOfDay)?.label}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5 bg-[#FAF8F5] p-1.5 rounded-2xl border border-[#EDE0D0]">
          {times.map((tm) => {
            const isSelected = lighting.timeOfDay === tm.id;
            return (
              <button
                key={tm.id}
                type="button"
                onClick={() => onChange({ timeOfDay: tm.id })}
                className={`py-2 px-1 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#6B4226] text-white shadow-xs font-bold scale-[1.02]'
                    : 'text-[#6B5E54] hover:bg-[#EDE0D0] hover:text-[#3D2314]'
                }`}
                title={tm.desc}
              >
                <div className={isSelected ? 'text-white' : ''}>{tm.icon}</div>
                <span className="text-[10px] font-medium leading-none truncate max-w-full">{tm.label}</span>
              </button>
            );
          })}
        </div>
        <p className="text-[10px] text-[#8B5E3C] italic px-1">
          {times.find((t) => t.id === lighting.timeOfDay)?.desc}
        </p>
      </div>

      {/* 2. Color Temperature Selector */}
      <div className="space-y-2 pt-1 border-t border-[#EDE0D0]">
        <label className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C] flex items-center gap-1.5">
          <Zap size={13} className="text-[#D4AF37]" />
          <span>Color Temperature</span>
        </label>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onChange({ colorTemp: 'warm' })}
            className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
              lighting.colorTemp === 'warm'
                ? 'bg-amber-50 border-amber-400 ring-1 ring-amber-400/40 text-amber-950 font-bold'
                : 'bg-white border-[#D9C5B2] text-[#6B5E54] hover:bg-[#FAF8F5]'
            }`}
          >
            <div>
              <div className="text-xs font-bold flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-2xs" />
                Warm Amber
              </div>
              <span className="text-[10px] text-[#8B5E3C]">2700K - 3000K</span>
            </div>
            {lighting.colorTemp === 'warm' && <Check size={14} className="text-amber-800" />}
          </button>

          <button
            type="button"
            onClick={() => onChange({ colorTemp: 'neutral' })}
            className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
              lighting.colorTemp === 'neutral'
                ? 'bg-yellow-50 border-yellow-400 ring-1 ring-yellow-400/40 text-yellow-950 font-bold'
                : 'bg-white border-[#D9C5B2] text-[#6B5E54] hover:bg-[#FAF8F5]'
            }`}
          >
            <div>
              <div className="text-xs font-bold flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-200 border border-yellow-400 shadow-2xs" />
                Natural
              </div>
              <span className="text-[10px] text-[#8B5E3C]">4000K White</span>
            </div>
            {lighting.colorTemp === 'neutral' && <Check size={14} className="text-yellow-800" />}
          </button>

          <button
            type="button"
            onClick={() => onChange({ colorTemp: 'cool' })}
            className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
              lighting.colorTemp === 'cool'
                ? 'bg-sky-50 border-sky-400 ring-1 ring-sky-400/40 text-sky-950 font-bold'
                : 'bg-white border-[#D9C5B2] text-[#6B5E54] hover:bg-[#FAF8F5]'
            }`}
          >
            <div>
              <div className="text-xs font-bold flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-200 border border-sky-400 shadow-2xs" />
                Cool Daylight
              </div>
              <span className="text-[10px] text-[#8B5E3C]">6000K Clear</span>
            </div>
            {lighting.colorTemp === 'cool' && <Check size={14} className="text-sky-800" />}
          </button>
        </div>
      </div>

      {/* 3. Layer Sliders: Ambient, Task, Accent */}
      <div className="space-y-3 pt-1 border-t border-[#EDE0D0]">
        <label className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C] flex items-center gap-1.5">
          <Sliders size={13} className="text-[#D4AF37]" />
          <span>Intensity & Dimming Control</span>
        </label>

        {/* Ambient Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-[#4A3121]">Ambient Ingress / Ceiling Recessed</span>
            <span className="font-mono text-[#6B4226] font-bold">{lighting.ambientIntensity}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={lighting.ambientIntensity}
            onChange={(e) => onChange({ ambientIntensity: Number(e.target.value) })}
            className="w-full h-2 bg-[#EDE0D0] rounded-lg appearance-none cursor-pointer accent-[#6B4226]"
          />
        </div>

        {/* Task Light Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-[#4A3121]">Task Lighting / Kitchen Under-Cabinet & Reading</span>
            <span className="font-mono text-[#6B4226] font-bold">{lighting.taskIntensity}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={lighting.taskIntensity}
            onChange={(e) => onChange({ taskIntensity: Number(e.target.value) })}
            className="w-full h-2 bg-[#EDE0D0] rounded-lg appearance-none cursor-pointer accent-[#6B4226]"
          />
        </div>

        {/* Accent / Cove Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-[#4A3121]">False Ceiling Cove & Wall Washers</span>
            <span className="font-mono text-[#6B4226] font-bold">{lighting.accentIntensity}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={lighting.accentIntensity}
            onChange={(e) => onChange({ accentIntensity: Number(e.target.value) })}
            className="w-full h-2 bg-[#EDE0D0] rounded-lg appearance-none cursor-pointer accent-[#6B4226]"
          />
        </div>
      </div>
    </div>
  );
};
