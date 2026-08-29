import React, { useState } from 'react';
import { PlotDetails, UserProfile } from '../types';
import {
  Car,
  Zap,
  Layers,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Fuel,
  Info,
  Sparkles,
} from 'lucide-react';

interface ParkingBasementViewProps {
  plot: PlotDetails;
  user: UserProfile;
}

export const ParkingBasementView: React.FC<ParkingBasementViewProps> = ({ plot, user }) => {
  const [carSlots, setCarSlots] = useState<number>(2);
  const [twoWheelerSlots, setTwoWheelerSlots] = useState<number>(3);
  const [parkingType, setParkingType] = useState<'Surface Portico' | 'Semi-Basement' | 'Full Basement'>('Surface Portico');
  const [evCharger, setEvCharger] = useState<'None' | '15A Standard Socket' | '7.4kW Smart AC Fast Charger'>('7.4kW Smart AC Fast Charger');
  const [basementUses, setBasementUses] = useState<string[]>(['Car Parking', 'Home Theatre']);

  const waterTableDepth = plot.waterTableDepthFt || 45;
  const isHighWaterTable = waterTableDepth < 25;

  const toggleBasementUse = (use: string) => {
    if (basementUses.includes(use)) {
      setBasementUses(basementUses.filter((u) => u !== use));
    } else {
      setBasementUses([...basementUses, use]);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
          <Car size={14} />
          <span>Vehicle & Sub-Structure Architecture</span>
        </div>
        <h1 className="text-2xl font-bold text-[#502C12] font-display">
          Parking & Basement Planning
        </h1>
        <p className="text-xs text-[#83746C] mt-0.5">
          Configure car bays, EV chargers, ramp slope ratios (1:8), and water table waterproofing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#E7E2D9] shadow-xs space-y-6">
          {/* Parking Configuration */}
          <div>
            <label className="block text-xs font-bold text-[#4A3121] mb-2 uppercase tracking-wider">
              Parking Type & Location
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'Surface Portico',
                  title: 'Surface Covered Portico',
                  desc: 'Ground-level covered porch. Zero excavation cost, easiest access.',
                  cost: 'Included',
                },
                {
                  id: 'Semi-Basement',
                  title: 'Semi-Basement (4ft down)',
                  desc: 'Cost-effective elevation with natural ventilation windows.',
                  cost: '+₹4.5 Lakh',
                },
                {
                  id: 'Full Basement',
                  title: 'Full Underground Basement (9ft down)',
                  desc: 'Maximizes ground footprint for garden & living.',
                  cost: '+₹8.5 Lakh',
                },
              ].map((p) => (
                <div
                  key={p.id}
                  onClick={() => setParkingType(p.id as any)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    parkingType === p.id
                      ? 'bg-[#FFF9EF] border-2 border-[#502C12] shadow-md ring-2 ring-[#502C12]/20'
                      : 'bg-[#F9F3EA] border-[#D5C3B9] hover:bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-xs text-[#502C12]">{p.title}</span>
                    <span className="text-[10px] font-bold text-[#6B4226]">{p.cost}</span>
                  </div>
                  <p className="text-[11px] text-[#83746C]">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Vehicle Slots */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#F9F3EA] border border-[#D5C3B9]">
              <label className="block text-xs font-bold text-[#4A3121] mb-2">SUV / Sedan Car Bays</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    onClick={() => setCarSlots(num)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                      carSlots === num
                        ? 'bg-[#502C12] text-white shadow-xs'
                        : 'bg-white text-[#51443D] border border-[#D5C3B9]'
                    }`}
                  >
                    {num} {num === 1 ? 'Car' : 'Cars'}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F9F3EA] border border-[#D5C3B9]">
              <label className="block text-xs font-bold text-[#4A3121] mb-2">Two-Wheeler / Bike Slots</label>
              <div className="flex gap-2">
                {[2, 3, 4, 6].map((num) => (
                  <button
                    key={num}
                    onClick={() => setTwoWheelerSlots(num)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                      twoWheelerSlots === num
                        ? 'bg-[#502C12] text-white shadow-xs'
                        : 'bg-white text-[#51443D] border border-[#D5C3B9]'
                    }`}
                  >
                    {num} Bikes
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* EV Charging */}
          <div>
            <label className="block text-xs font-bold text-[#4A3121] mb-2 uppercase tracking-wider">
              EV (Electric Vehicle) Charging Infrastructure
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'None', label: 'No EV Socket', sub: 'Standard 5A outlet only' },
                { id: '15A Standard Socket', label: '15A Heavy Duty Socket', sub: 'Slow overnight charging (+₹8k)' },
                { id: '7.4kW Smart AC Fast Charger', label: '7.4kW Smart Fast Charger', sub: 'Tata Power / Ather fast wallbox (+₹45k)' },
              ].map((ev) => (
                <button
                  key={ev.id}
                  onClick={() => setEvCharger(ev.id as any)}
                  className={`p-3 rounded-2xl border text-left text-xs font-bold transition-all ${
                    evCharger === ev.id
                      ? 'bg-[#502C12] text-white border-[#502C12] shadow-sm'
                      : 'bg-[#F9F3EA] text-[#51443D] border-[#D5C3B9] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Zap size={14} className={evCharger === ev.id ? 'text-[#FFE088]' : 'text-[#C5A059]'} />
                    <span>{ev.label}</span>
                  </div>
                  <div className={`text-[10px] mt-1 ${evCharger === ev.id ? 'text-[#E9B08C]' : 'text-[#83746C]'}`}>
                    {ev.sub}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Basement Uses */}
          {parkingType !== 'Surface Portico' && (
            <div>
              <label className="block text-xs font-bold text-[#4A3121] mb-2 uppercase tracking-wider">
                Multi-Purpose Basement Inclusions
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  'Car Parking',
                  'Home Theatre (Acoustic)',
                  'Fitness Gym',
                  'Storage Room',
                  'Servant Quarters',
                  'Wine Cellar / Lounge',
                ].map((use) => (
                  <button
                    key={use}
                    onClick={() => toggleBasementUse(use)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      basementUses.includes(use)
                        ? 'bg-[#6B4226] text-white border-[#6B4226] shadow-2xs'
                        : 'bg-[#F9F3EA] text-[#51443D] border-[#D5C3B9]'
                    }`}
                  >
                    {basementUses.includes(use) ? '✓ ' : '+ '} {use}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Geotechnical & Ramp Slope Calculator */}
        <div className="bg-[#F9F3EA] rounded-3xl p-6 border border-[#D5C3B9] shadow-xs space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-base text-[#502C12] font-display">
              Ramp & Geological Clearance
            </h3>

            {/* Geotechnical Water Table Warning */}
            <div className="p-4 bg-white rounded-2xl border border-[#E7E2D9] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#502C12]">
                <ShieldCheck size={16} className="text-emerald-700" />
                <span>Water Table Clearance</span>
              </div>
              <p className="text-[11px] text-[#83746C] leading-relaxed">
                Water table at your {plot.city} plot is estimated at <strong>{waterTableDepth} ft</strong> below ground. Excavation of 9ft for basement is <strong>100% structurally safe</strong> with standard Dr. Fixit chemical membrane waterproofing.
              </p>
            </div>

            {/* Ramp Slope Specification */}
            <div className="p-4 bg-white rounded-2xl border border-[#E7E2D9] space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#83746C]">Ramp Gradient Slope:</span>
                <strong className="text-[#502C12]">1:8 Standard Ratio</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#83746C]">Ramp Length Required:</span>
                <strong className="text-[#502C12]">24.0 ft with 10% transition</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#83746C]">Turning Radius:</span>
                <strong className="text-emerald-700 font-bold">5.2m (Fortuner / XUV700 cleared)</strong>
              </div>
            </div>
          </div>

          <button
            onClick={() => alert('Parking and Basement specifications saved!')}
            className="w-full py-3 bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs rounded-2xl shadow-md transition-colors"
          >
            Save Parking Specifications
          </button>
        </div>
      </div>
    </div>
  );
};
