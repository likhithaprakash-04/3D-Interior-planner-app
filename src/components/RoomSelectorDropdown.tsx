import React, { useState, useRef, useEffect } from 'react';
import { InteriorRoomType } from '../types';
import { Eye, ChevronDown } from 'lucide-react';

interface RoomSelectorDropdownProps {
  selectedRoom: InteriorRoomType;
  onSelectRoom: (room: InteriorRoomType) => void;
  className?: string;
}

export const ROOMS_LIST: InteriorRoomType[] = [
  'Living Room',
  'Master Bedroom',
  'Modular Kitchen',
  'Pooja Room',
  'Kids Room',
  'Bathroom',
  'Balcony',
  'Study & Office',
  'Dining Area',
];

export const RoomSelectorDropdown: React.FC<RoomSelectorDropdownProps> = ({
  selectedRoom,
  onSelectRoom,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className={`relative select-none pointer-events-auto z-40 ${className}`}>
      {/* Trigger Button - Exactly matching Image 1 */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 bg-[#E6DED3]/90 hover:bg-[#DCD2C5] backdrop-blur-md px-2.5 py-1.5 rounded-2xl border border-[#D5C8B8] shadow-md transition-all cursor-pointer text-[#4A2E18]"
      >
        {/* Dark Brown Rounded Icon with Eye */}
        <div className="w-8 h-8 rounded-xl bg-[#543319] text-[#F3E2C7] flex items-center justify-center shadow-xs shrink-0">
          <Eye size={17} className="stroke-[2.2]" />
        </div>

        {/* Selected Room Label */}
        <span className="font-bold text-sm sm:text-base text-[#4A2E18] tracking-tight">
          {selectedRoom}
        </span>

        {/* Downward Chevron */}
        <ChevronDown
          size={16}
          className={`text-[#6B4E38] transition-transform duration-200 ml-0.5 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu - Exactly matching Image 1 */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1.5 w-52 bg-white rounded-xl shadow-2xl border border-[#D9C5B2] py-1 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
          {ROOMS_LIST.map((room) => {
            const isSelected = selectedRoom === room;
            return (
              <button
                key={room}
                type="button"
                onClick={() => {
                  onSelectRoom(room);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#1D64F2] text-white font-semibold'
                    : 'text-[#3D2314] hover:bg-[#F5EFE8]'
                }`}
              >
                <span>{room}</span>
                {isSelected && <span className="text-white text-xs">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
