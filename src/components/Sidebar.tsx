import React from 'react';
import { ActiveTab, UserProfile, UserSubscriptionState } from '../types';
import { RoleBadge } from './RoleBadge';
import { getRoleTabBadges, getRoleConfig } from '../utils/rbac';
import { useI18n } from '../context/I18nContext';
import {
  Home,
  Ruler,
  Building,
  FileText,
  Compass,
  Armchair,
  Building2,
  Video,
  Car,
  Layers,
  Wallet,
  FileSignature,
  MapPin,
  HardHat,
  Star,
  Image as ImageIcon,
  User,
  Sparkles,
  Wifi,
  WifiOff,
  ChevronRight,
  ShieldCheck,
  Gift,
  Crown,
  PenTool,
} from 'lucide-react';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  user: UserProfile;
  subscription?: UserSubscriptionState;
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  id: ActiveTab;
  labelKey: string;
  defaultLabel: string;
  icon: React.ReactNode;
  badge?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  user,
  subscription,
  isOpen,
  onClose,
}) => {
  const { t } = useI18n();
  const currentRole = user?.role || 'customer';
  const roleBadges = getRoleTabBadges(currentRole);
  const roleConfig = getRoleConfig(currentRole);

  const navItems: NavItem[] = [
    { id: 'dashboard', labelKey: 'nav_dashboard', defaultLabel: 'Dashboard / Home', icon: <Home size={16} /> },
    { id: 'subscription', labelKey: 'nav_subscription', defaultLabel: 'Plans & Free Trial', icon: <Gift size={16} />, badge: subscription?.tier === 'free_trial' ? '14d Trial' : 'Pro' },
    { id: 'sketch', labelKey: 'nav_sketch', defaultLabel: 'Idea Sketch Studio', icon: <PenTool size={16} />, badge: 'Draw' },
    { id: 'visualizer3d', labelKey: 'nav_visualizer3d', defaultLabel: 'Earth & Structure (3D)', icon: <Building2 size={16} />, badge: roleBadges.visualizer3d?.label || '3D Twin' },
    { id: 'measurement', labelKey: 'nav_measurement', defaultLabel: 'Site Measurement', icon: <Ruler size={16} />, badge: roleBadges.measurement?.label || 'AR Scan' },
    { id: 'bhk', labelKey: 'nav_bhk', defaultLabel: 'BHK & Requirements', icon: <Building size={16} /> },
    { id: 'floorplans', labelKey: 'nav_floorplans', defaultLabel: 'Floor Plans (2D)', icon: <FileText size={16} />, badge: 'CAD' },
    { id: 'vastu', labelKey: 'nav_vastu', defaultLabel: 'Vastu Prakara', icon: <Compass size={16} />, badge: roleBadges.vastu?.label || '96%' },
    { id: 'interior', labelKey: 'nav_interior', defaultLabel: '3D Interior Studio', icon: <Armchair size={16} /> },
    { id: 'exterior', labelKey: 'nav_exterior', defaultLabel: '3D Exterior Studio', icon: <Building2 size={16} /> },
    { id: 'walkthrough', labelKey: 'nav_walkthrough', defaultLabel: '360° Walkthrough', icon: <Video size={16} />, badge: 'VR' },
    { id: 'parking', labelKey: 'nav_parking', defaultLabel: 'Parking & Basement', icon: <Car size={16} /> },
    { id: 'materials', labelKey: 'nav_materials', defaultLabel: 'Materials & Quality', icon: <Layers size={16} />, badge: roleBadges.materials?.label || 'Tata' },
    { id: 'budget', labelKey: 'nav_budget', defaultLabel: 'Budget & Payments', icon: <Wallet size={16} />, badge: roleBadges.budget?.label },
    { id: 'customisation', labelKey: 'nav_customisation', defaultLabel: 'Customisation', icon: <FileSignature size={16} />, badge: roleBadges.customisation?.label },
    { id: 'approvals', labelKey: 'nav_approvals', defaultLabel: 'Nearby & Approvals', icon: <MapPin size={16} />, badge: roleBadges.approvals?.label || 'BBMP' },
    { id: 'architect', labelKey: 'nav_architect', defaultLabel: 'Architect Booking', icon: <HardHat size={16} />, badge: roleBadges.architect?.label || 'Live' },
    { id: 'favourites', labelKey: 'nav_favourites', defaultLabel: 'Favourites & Reviews', icon: <Star size={16} /> },
    { id: 'references', labelKey: 'nav_references', defaultLabel: 'Reference Uploads', icon: <ImageIcon size={16} /> },
    { id: 'profile', labelKey: 'nav_profile', defaultLabel: 'Profile & Settings', icon: <User size={16} /> },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          id="mobile-sidebar-backdrop"
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden transition-opacity"
        />
      )}

      <aside
        id="main-sidebar"
        className={`fixed md:sticky top-0 left-0 h-screen w-[215px] shrink-0 bg-[#EDE0D0] border-r border-[#D9C5B2] shadow-[4px_0_20px_rgba(107,66,38,0.05)] z-40 flex flex-col transition-transform md:transition-none duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="px-3.5 py-3 border-b border-[#D9C5B2] bg-[#EDE0D0]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-[#6B4226] flex items-center justify-center text-white shadow-xs">
              <Sparkles size={14} className="text-[#D4AF37]" />
            </div>
            <div>
              <h1 className="font-serif text-base font-bold text-[#6B4226] leading-tight tracking-tight">
                BuildMyHome <span className="text-[#8B5E3C]">3D</span>
              </h1>
              <p className="text-[8.5px] uppercase tracking-[0.18em] text-[#8B5E3C] font-bold">
                Vastu Design
              </p>
            </div>
          </div>

          {/* User Profile Card */}
          <div className="mt-2.5 p-2 rounded-xl bg-white/70 border border-[#D9C5B2] flex items-center gap-2 shadow-xs">
            <img
              src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
              alt={user?.name || 'User'}
              className="w-7 h-7 rounded-full object-cover border border-[#D4AF37] shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold text-[#4A3121] truncate">{user?.name || 'Priya Sharma'}</p>
              <div className="mt-0.5">
                <RoleBadge role={currentRole} size="sm" showIcon={false} />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-2 py-2.5 space-y-1 no-scrollbar">
          <div className="px-2 pb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#8B5E3C]">
            Modules
          </div>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => {
                  onTabChange(item.id);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all text-left group cursor-pointer ${
                  isActive
                    ? 'bg-[#6B4226] text-white shadow-xs'
                    : 'text-[#4A3121] opacity-80 hover:opacity-100 hover:bg-[#D9C5B2] hover:text-[#4A3121]'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`${
                      isActive ? 'text-[#D4AF37]' : 'text-[#8B5E3C] group-hover:text-[#6B4226]'
                    } transition-colors shrink-0`}
                  >
                    {item.icon}
                  </span>
                  <span className="truncate text-xs">{t(item.labelKey, item.defaultLabel)}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[8.5px] font-bold px-1.5 py-0.2 rounded-full shrink-0 ml-1 ${
                      isActive
                        ? 'bg-[#D4AF37] text-white'
                        : 'bg-[#D9C5B2] text-[#6B4226] group-hover:bg-white/80'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer & Offline Sync Status */}
        <div className="p-2.5 border-t border-[#D9C5B2] bg-[#EDE0D0]">
          <div className="flex items-center justify-between p-2 rounded-xl bg-white/60 border border-[#D9C5B2]">
            <div className="flex items-center gap-1.5 min-w-0">
              {user.isOfflineMode ? (
                <WifiOff size={12} className="text-[#BA1A1A] shrink-0" />
              ) : (
                <Wifi size={12} className="text-emerald-700 shrink-0" />
              )}
              <span className="text-[#4A3121] font-semibold text-[10px] truncate">
                {user.isOfflineMode ? 'Offline Sync' : 'Live Sync'}
              </span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse shrink-0" />
          </div>
        </div>
      </aside>
    </>
  );
};
