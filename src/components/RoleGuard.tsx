import React from 'react';
import { UserRole } from '../types';
import { Permission, hasPermission, getRoleConfig, ROLE_CONFIGS } from '../utils/rbac';
import { Lock, ArrowRight, ShieldCheck, HardHat, Wrench, User } from 'lucide-react';

interface RoleGuardProps {
  role: UserRole;
  requiredPermission: Permission;
  requiredRoleName?: string;
  fallbackMessage?: string;
  onSwitchRole?: (newRole: UserRole) => void;
  children: React.ReactNode;
}

export const RoleGuard: React.FC<RoleGuardProps> = ({
  role,
  requiredPermission,
  requiredRoleName,
  fallbackMessage,
  onSwitchRole,
  children,
}) => {
  const allowed = hasPermission(role, requiredPermission);

  if (allowed) {
    return <>{children}</>;
  }

  // Find a role that has this permission
  const suitableRoleKey = (Object.keys(ROLE_CONFIGS) as UserRole[]).find((r) =>
    ROLE_CONFIGS[r].permissions.includes(requiredPermission)
  ) || 'architect';

  const suitableConfig = ROLE_CONFIGS[suitableRoleKey];

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-[#FFF9EF] border border-[#E8DC CE] shadow-xs text-[#4A3121] space-y-4">
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#6B4226]/10 border border-[#6B4226]/20 flex items-center justify-center text-[#6B4226] shrink-0 mt-0.5">
          <Lock size={20} />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h4 className="font-serif text-sm sm:text-base font-bold text-[#4A3121]">
              Restricted Role Action
            </h4>
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#EDE0D0] text-[#6B4226] border border-[#D9C5B2]">
              RBAC Guard
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#6B5E51] leading-relaxed">
            {fallbackMessage ||
              `This control requires ${requiredRoleName || suitableConfig.title} authorization.`}
          </p>
        </div>
      </div>

      {onSwitchRole && (
        <div className="pt-2 border-t border-[#EDE0D0] flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] text-[#8B5E3C]">
            Want to test this feature? Switch your account role below:
          </p>
          <button
            type="button"
            onClick={() => onSwitchRole(suitableRoleKey)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#6B4226] hover:bg-[#543319] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <span>Switch to {suitableConfig.shortTitle}</span>
            <ArrowRight size={13} />
          </button>
        </div>
      )}
    </div>
  );
};
