import React from 'react';
import { UserRole, UserProfile } from '../types';
import { ROLE_CONFIGS, getRoleConfig } from '../utils/rbac';
import { RoleBadge } from './RoleBadge';
import {
  Check,
  X,
  ShieldCheck,
  User,
  HardHat,
  Wrench,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Lock,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RoleSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
}

export const RoleSwitcherModal: React.FC<RoleSwitcherModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  onSelectRole,
}) => {
  if (!isOpen) return null;

  const roles: UserRole[] = ['customer', 'architect', 'contractor', 'admin'];

  const handleChoose = (role: UserRole) => {
    onSelectRole(role);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#6B4226', '#D4AF37', '#3B82F6'],
    });
    onClose();
  };

  const getRoleIcon = (r: UserRole) => {
    switch (r) {
      case 'architect':
        return <HardHat size={20} className="text-[#3730A3]" />;
      case 'contractor':
        return <Wrench size={20} className="text-[#065F46]" />;
      case 'admin':
        return <ShieldAlert size={20} className="text-[#991B1B]" />;
      case 'customer':
      default:
        return <User size={20} className="text-[#8B5E3C]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#FAF8F5] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#EDE0D0] text-[#4A3121] space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#EDE0D0] pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE0D0] text-[#6B4226] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={14} className="text-[#D4AF37]" />
              Role-Based Access Control (RBAC)
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#4A3121]">
              Switch Account Role
            </h2>
            <p className="text-xs sm:text-sm text-[#8B5E3C]">
              Select a persona to test tailored workspace capabilities, permission gates, and toolbars.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#8B5E3C] hover:bg-[#EDE0D0] hover:text-[#4A3121] transition-colors"
            title="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {roles.map((r) => {
            const config = ROLE_CONFIGS[r];
            const isSelected = currentRole === r;

            return (
              <div
                key={r}
                onClick={() => handleChoose(r)}
                className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                  isSelected
                    ? 'bg-white border-[#6B4226] ring-2 ring-[#6B4226]/30 shadow-md'
                    : 'bg-[#F5EFE6] border-[#D9C5B2] hover:bg-white hover:border-[#8B5E3C]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#D9C5B2] flex items-center justify-center shadow-2xs">
                        {getRoleIcon(r)}
                      </div>
                      <div>
                        <h3 className="font-serif text-sm sm:text-base font-bold text-[#4A3121]">
                          {config.title}
                        </h3>
                        <p className="text-[10px] font-bold text-[#8B5E3C] uppercase tracking-wider">
                          {config.tagline}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-[#6B4226] text-white flex items-center justify-center text-xs">
                        <Check size={12} strokeWidth={3} />
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#6B5E51] leading-relaxed">
                    {config.description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#E8DCCE] flex items-center justify-between text-xs">
                  <span className="text-[11px] font-semibold text-[#8B5E3C]">
                    {config.permissions.length} Permissions Active
                  </span>
                  <button
                    type="button"
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                      isSelected
                        ? 'bg-[#6B4226] text-white'
                        : 'bg-white text-[#6B4226] border border-[#D9C5B2] hover:bg-[#6B4226] hover:text-white'
                    }`}
                  >
                    {isSelected ? 'Active Role' : 'Select'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info note */}
        <div className="p-3.5 rounded-2xl bg-[#EDE0D0] border border-[#D9C5B2] flex items-center gap-3 text-xs text-[#6B5E51]">
          <Sparkles size={16} className="text-[#D4AF37] shrink-0" />
          <span>
            Switching your role updates your active navigation permissions, contextual action bars in 3D & 2D views, and review toolbars in real time.
          </span>
        </div>
      </div>
    </div>
  );
};
