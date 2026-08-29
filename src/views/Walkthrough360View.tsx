import React, { useState } from 'react';
import { InteriorRoomType, WalkthroughHotspot } from '../types';
import {
  ROOM_RENDER_MAP,
  ROOM_HOTSPOTS_MAP,
} from '../data/mockData';
import { PanoramaViewer360 } from '../components/PanoramaViewer360';
import { RoomSelectorDropdown } from '../components/RoomSelectorDropdown';
import {
  Glasses,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Play,
  Pause,
  Maximize2,
  Minimize2,
  Compass,
  Sparkles,
} from 'lucide-react';

interface Walkthrough360ViewProps {
  initialRoom?: InteriorRoomType;
}

export const Walkthrough360View: React.FC<Walkthrough360ViewProps> = ({
  initialRoom = 'Balcony',
}) => {
  const [currentRoom, setCurrentRoom] = useState<InteriorRoomType>(initialRoom);
  const [isVrMode, setIsVrMode] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [isMinimapExpanded, setIsMinimapExpanded] = useState<boolean>(false);

  // Map coordinates per room for minimap user dot
  const roomCoordinates: Record<InteriorRoomType, { top: string; left: string }> = {
    'Living Room': { top: '38%', left: '56%' },
    'Master Bedroom': { top: '72%', left: '78%' },
    'Modular Kitchen': { top: '28%', left: '82%' },
    'Pooja Room': { top: '20%', left: '88%' },
    'Kids Room': { top: '70%', left: '35%' },
    Bathroom: { top: '75%', left: '20%' },
    Balcony: { top: '65%', left: '15%' },
    'Study & Office': { top: '40%', left: '25%' },
    'Dining Area': { top: '40%', left: '72%' },
  };

  const handleHotspotClick = (target: string) => {
    if (ROOM_RENDER_MAP[target as InteriorRoomType]) {
      setCurrentRoom(target as InteriorRoomType);
    } else {
      setCurrentRoom('Living Room');
    }
  };

  const activeHotspots = ROOM_HOTSPOTS_MAP[currentRoom] || ROOM_HOTSPOTS_MAP['Living Room'];
  const activeImage = ROOM_RENDER_MAP[currentRoom] || ROOM_RENDER_MAP['Living Room'];

  return (
    <div className="relative w-full h-[calc(100vh-140px)] min-h-[620px] rounded-3xl overflow-hidden shadow-2xl border border-[#D5C3B9] bg-[#1a1410] flex flex-col select-none">
      {/* 360 Panoramic WebGL Sphere Viewer */}
      <div className="absolute inset-0 w-full h-full">
        <PanoramaViewer360
          imageUrl={activeImage}
          isVrMode={isVrMode}
          autoRotate={autoRotate}
          zoom={zoomLevel}
          hotspots={activeHotspots}
          onHotspotClick={handleHotspotClick}
        />
      </div>

      {/* Top Left: Room Selector Dropdown (matches Reference Image 1) */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 z-40">
        <RoomSelectorDropdown
          selectedRoom={currentRoom}
          onSelectRoom={(room) => setCurrentRoom(room)}
        />
      </div>

      {/* Top Right: VR Mode & Auto Tour Actions */}
      <div className="absolute top-4 right-4 md:top-6 md:right-6 flex items-center gap-2.5 z-30 pointer-events-auto">
        {/* Auto Tour Toggle */}
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`px-3.5 py-2 rounded-2xl backdrop-blur-md border text-xs font-semibold flex items-center gap-2 shadow-md transition-all ${
            autoRotate
              ? 'bg-[#543319] text-[#FFE088] border-[#543319]'
              : 'bg-white/80 hover:bg-white text-[#4A2E18] border-white/70'
          }`}
          title="Auto-Rotate 360 Tour"
        >
          {autoRotate ? <Pause size={14} /> : <Play size={14} />}
          <span className="hidden sm:inline">{autoRotate ? 'Pause 360' : 'Auto 360°'}</span>
        </button>

        {/* VR Ready Toggle */}
        <button
          onClick={() => setIsVrMode(!isVrMode)}
          className={`px-4 py-2 rounded-2xl backdrop-blur-md border text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 shadow-md transition-all ${
            isVrMode
              ? 'bg-[#BA1A1A] text-white border-[#BA1A1A]'
              : 'bg-white/85 hover:bg-white text-[#4A2E18] border-white/70'
          }`}
          title="Toggle VR Dual-Stereo Screen"
        >
          <Glasses size={16} />
          <span>{isVrMode ? 'Exit VR' : 'VR Ready'}</span>
        </button>
      </div>

      {/* Bottom Left Controls: Zoom & Pan */}
      <div className="absolute bottom-6 left-6 pointer-events-auto flex items-center gap-2 z-30">
        <button
          onClick={() => setZoomLevel((prev) => Math.min(prev + 0.2, 1.8))}
          className="w-11 h-11 bg-white/90 hover:bg-white backdrop-blur-md rounded-2xl flex items-center justify-center text-[#4A2E18] shadow-xl border border-[#D5C8B8] transition-transform active:scale-95 cursor-pointer"
          title="Zoom In"
        >
          <ZoomIn size={18} />
        </button>

        <button
          onClick={() => setZoomLevel((prev) => Math.max(prev - 0.2, 0.75))}
          className="w-11 h-11 bg-white/90 hover:bg-white backdrop-blur-md rounded-2xl flex items-center justify-center text-[#4A2E18] shadow-xl border border-[#D5C8B8] transition-transform active:scale-95 cursor-pointer"
          title="Zoom Out"
        >
          <ZoomOut size={18} />
        </button>

        <button
          onClick={() => setZoomLevel(1)}
          className="w-11 h-11 bg-[#543319] hover:bg-[#3D2314] text-[#F3E2C7] rounded-2xl flex items-center justify-center shadow-xl border border-[#543319] transition-transform active:scale-95 cursor-pointer"
          title="Reset View"
        >
          <RotateCw size={17} />
        </button>

        {/* Room Info Chip */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-2 bg-black/60 backdrop-blur-md rounded-2xl text-white text-xs font-medium border border-white/20">
          <Sparkles size={13} className="text-[#FFE088]" />
          <span>Drag screen to look 360°</span>
        </div>
      </div>

      {/* Bottom Right: Interactive Floor Plan Minimap */}
      <div className="absolute bottom-6 right-6 pointer-events-auto z-30">
        <div
          className={`bg-white/90 backdrop-blur-md rounded-2xl p-3 shadow-2xl border border-[#D5C8B8] transition-all ${
            isMinimapExpanded ? 'w-72 md:w-80' : 'w-48 sm:w-56'
          }`}
        >
          <div className="flex justify-between items-center mb-1.5">
            <div className="flex items-center gap-1.5">
              <Compass size={14} className="text-[#543319]" />
              <span className="text-xs font-bold text-[#4A2E18]">Floor Plan Map</span>
            </div>
            <button
              onClick={() => setIsMinimapExpanded(!isMinimapExpanded)}
              className="text-[#8C7D72] hover:text-[#4A2E18] transition-colors p-1"
            >
              {isMinimapExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          </div>

          {/* Minimap Blueprint with Pulse Dot */}
          <div
            className={`w-full rounded-xl relative overflow-hidden border border-[#D5C3B9] shadow-inner transition-all ${
              isMinimapExpanded ? 'h-48' : 'h-28'
            }`}
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC_BDqsoOnROVdTTmvofIegsnPlqgsKtOct4RRU6cPYMMw7YQGTNFf1yk-G8v22_z7o2Jffcuqe38csvbouYDuZEN_Oz1D8O90XozcWyEuQ96GbxwFRsLcPQjlwy8U0dE1mL07jyQIa_Bb49pvGQjKnDWJIwQs3EcCBJfzVa3bpJrgdX5oz-N1TggfzbP_kHsFgPJ0qASIqiUTIOuU5ozEiVhuRy7a_KXYfeyk92k7jitd59zV23o3nYA')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Pulsing Red Location Marker */}
            <div
              className="absolute w-4 h-4 bg-[#BA1A1A] rounded-full border-2 border-white shadow-lg animate-ping pointer-events-none"
              style={{
                top: roomCoordinates[currentRoom]?.top || '40%',
                left: roomCoordinates[currentRoom]?.left || '50%',
              }}
            />
            <div
              className="absolute w-3.5 h-3.5 bg-[#BA1A1A] rounded-full border-2 border-white shadow-md pointer-events-none"
              style={{
                top: roomCoordinates[currentRoom]?.top || '40%',
                left: roomCoordinates[currentRoom]?.left || '50%',
              }}
            />
          </div>
          <div className="text-[10px] font-bold text-[#543319] mt-1 text-center truncate">
            📍 You are viewing {currentRoom}
          </div>
        </div>
      </div>
    </div>
  );
};
