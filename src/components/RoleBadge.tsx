import React from 'react';
import { UserRole } from '../types';
import { getRoleConfig } from '../utils/rbac';
import { User, HardHat, Wrench, ShieldAlert } from 'lucide-react';

interface RoleBadgeProps {
  role: UserRole;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({
  role,
  size = 'md',
  showIcon = true,
  className = '',
}) => {
  const config = getRoleConfig(role);

  const getIcon = () => {
    switch (role) {
      case 'architect':
        return <HardHat size={size === 'sm' ? 12 : size === 'lg' ? 16 : 14} />;
      case 'contractor':
        return <Wrench size={size === 'sm' ? 12 : size === 'lg' ? 16 : 14} />;
      case 'admin':
        return <ShieldAlert size={size === 'sm' ? 12 : size === 'lg' ? 16 : 14} />;
      case 'customer':
      default:
        return <User size={size === 'sm' ? 12 : size === 'lg' ? 16 : 14} />;
    }
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px] gap-1',
    md: 'px-2.5 py-1 text-xs gap-1.5',
    lg: 'px-3.5 py-1.5 text-sm gap-2',
  }[size];

  return (
    <span
      className={`inline-flex items-center font-bold rounded-full border shadow-2xs uppercase tracking-wider ${config.badgeClasses} ${sizeClasses} ${className}`}
    >
      {showIcon && getIcon()}
      <span>{config.badgeLabel}</span>
    </span>
  );
};
