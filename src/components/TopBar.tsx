import React, { useState } from 'react';
import { UserProfile, ActiveTab, UserRole, UserSubscriptionState } from '../types';
import { RoleBadge } from './RoleBadge';
import { RoleSwitcherModal } from './RoleSwitcherModal';
import { getRoleConfig, ROLE_CONFIGS } from '../utils/rbac';
import { useI18n } from '../context/I18nContext';
import { SUPPORTED_LANGUAGES, LanguageCode } from '../utils/i18n';
import {
  Menu,
  Search,
  Mic,
  Bell,
  Wallet,
  Globe,
  ChevronDown,
  Sparkles,
  CheckCircle,
  Compass,
  Building,
  HardHat,
  LogOut,
  User,
  Settings,
  ShieldCheck,
  Wrench,
  ShieldAlert,
  Gift,
  Crown,
  X,
} from 'lucide-react';

interface TopBarProps {
  user: UserProfile;
  currentCost: number;
  subscription?: UserSubscriptionState;
  onOpenSubscriptionModal?: () => void;
  onOpenSidebar: () => void;
  onOpenVoice: () => void;
  onSelectTab: (tab: ActiveTab) => void;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  onOpenAuth: () => void;
  onLogout?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  user,
  currentCost,
  subscription,
  onOpenSubscriptionModal,
  onOpenSidebar,
  onOpenVoice,
  onSelectTab,
  onUpdateUser,
  onOpenAuth,
  onLogout,
}) => {
  const { t, language, setLanguage } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);

  const currentRole = user?.role || 'customer';
  const roleConfig = getRoleConfig(currentRole);

  const handleSwitchRole = (newRole: UserRole) => {
    const preset = ROLE_CONFIGS[newRole];
    onUpdateUser({
      role: newRole,
      name: preset.defaultName,
      email: preset.defaultEmail,
      avatarUrl: preset.avatar,
    });
  };

  const notifications = [
    {
      id: 'notif-1',
      title: 'Architect Ar. Ananya confirmed your call',
      time: '10 mins ago',
      unread: true,
      icon: <HardHat className="text-[#805533]" size={16} />,
    },
    {
      id: 'notif-2',
      title: 'BBMP Municipal Setback Rule validated (96% Pass)',
      time: '1 hour ago',
      unread: true,
      icon: <Compass className="text-[#C5A059]" size={16} />,
    },
    {
      id: 'notif-3',
      title: 'Ground floor slab casting scheduled for Oct 15',
      time: 'Yesterday',
      unread: false,
      icon: <Building className="text-emerald-600" size={16} />,
    },
  ];

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिंदी (Hindi)' },
    { code: 'te', label: 'తెలుగు (Telugu)' },
    { code: 'ta', label: 'தமிழ் (Tamil)' },
    { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
  ];

  const searchSuggestions = [
    { label: '3 BHK East-Facing Vastu Villa', category: 'Floor Plan', tab: 'floorplans' as ActiveTab },
    { label: '3D Interior Studio (Living Room & Styles)', category: '3D Studio', tab: 'interior' as ActiveTab },
    { label: '3D Exterior Studio & Elevations', category: '3D Studio', tab: 'exterior' as ActiveTab },
    { label: 'Earth & Structure (Soil & Structural Frame)', category: 'Engineering', tab: 'visualizer3d' as ActiveTab },
    { label: 'Idea Sketching Studio (Draw & Vastu Grid)', category: 'Sketchpad', tab: 'sketch' as ActiveTab },
    { label: 'Vastu Direction Map (Pooja & Kitchen)', category: 'Vastu', tab: 'vastu' as ActiveTab },
    { label: 'Book Video Consultation with Architect', category: 'Architect', tab: 'architect' as ActiveTab },
    { label: 'Tata Tiscon Steel & UltraTech Cement Grade', category: 'Materials', tab: 'materials' as ActiveTab },
    { label: 'BBMP Setbacks & Municipal Approvals', category: 'Approvals', tab: 'approvals' as ActiveTab },
    { label: 'Plans & Free Trial (Small Design Options)', category: 'Subscription', tab: 'subscription' as ActiveTab },
  ];

  const filteredSuggestions = searchQuery.trim()
    ? searchSuggestions.filter((s) =>
        s.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : searchSuggestions;

  const budgetUsagePercent = Math.min(100, Math.round((currentCost / (user.budgetLimit || 5000000)) * 100));

  return (
    <header className="sticky top-0 z-30 bg-[#F5EFE6]/95 backdrop-blur-md border-b border-[#D9C5B2] px-3 md:px-8 py-3 flex items-center justify-between gap-3 shadow-xs">
      {/* Left: Hamburger & Brand Name */}
      <div className="flex items-center gap-2.5 flex-1 max-w-xl">
        <button
          id="btn-sidebar-toggle"
          onClick={onOpenSidebar}
          className="p-1.5 rounded-xl text-[#6B4226] hover:bg-[#EDE0D0] transition-colors md:hidden"
          aria-label="Toggle Sidebar"
        >
          <Menu size={22} />
        </button>

        {/* Brand Title (prominent on mobile and desktop) */}
        <div
          onClick={() => onSelectTab('dashboard')}
          className="flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <span className="font-serif text-lg sm:text-xl font-bold text-[#3D2314] tracking-tight">
            BuildMyHome 3D
          </span>
        </div>

        {/* Global Search Bar (desktop / tablet) */}
        <div className="relative flex-1 hidden md:block">
          <div className="relative flex items-center">
            <Search className="absolute left-4 text-[#8B5E3C]/70" size={18} />
            <input
              id="global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSearchDropdown(true)}
              onBlur={() => setTimeout(() => setShowSearchDropdown(false), 300)}
              placeholder="Search rooms, floor plans, styles, materials, bylaws..."
              className="w-full pl-11 pr-10 py-2 bg-[#EDE0D0] border border-[#D9C5B2] rounded-full text-sm text-[#4A3121] placeholder-[#4A3121]/50 focus:outline-none focus:ring-2 focus:ring-[#6B4226] focus:border-transparent transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 p-1 rounded-full text-[#8B5E3C] hover:bg-[#D9C5B2] transition-colors"
                title="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Search Dropdown */}
          {showSearchDropdown && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-3xl shadow-xl shadow-[#6B4226]/10 border border-[#D9C5B2] py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-5 py-1.5 text-[10px] font-bold text-[#8B5E3C] uppercase tracking-[0.2em] flex items-center justify-between">
                <span>Quick Navigation</span>
                <span className="text-[9px] text-[#8B5E3C]/80 font-normal">Press Esc to close</span>
              </div>
              {filteredSuggestions.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onSelectTab(item.tab);
                    setShowSearchDropdown(false);
                    setSearchQuery('');
                  }}
                  className="w-full text-left px-5 py-2.5 text-sm text-[#4A3121] hover:bg-[#F5EFE6] flex items-center justify-between group transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EDE0D0] text-[#6B4226] shrink-0">
                      {item.category}
                    </span>
                    <span className="font-medium group-hover:text-[#6B4226] truncate">{item.label}</span>
                  </div>
                  <span className="text-xs text-[#8B5E3C] group-hover:text-[#6B4226] shrink-0">Open →</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Free Trial / Subscription Plan Trigger */}
        {onOpenSubscriptionModal && (
          <button
            id="btn-subscription-top"
            onClick={onOpenSubscriptionModal}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border shadow-2xs hover:shadow-xs transition-all cursor-pointer group ${
              subscription?.tier === 'free_trial'
                ? 'bg-gradient-to-r from-[#FAF7F2] to-[#EDE0D0] border-[#D4AF37] text-[#502C12]'
                : 'bg-[#6B4226] text-white border-[#502C12]'
            }`}
            title="Subscription & Free Trial for Small Design Options"
          >
            {subscription?.tier === 'free_trial' ? (
              <>
                <Gift size={13} className="text-[#D4AF37] animate-pulse" />
                <span className="text-[11px] font-extrabold text-[#6B4226]">
                  Free Trial ({subscription.trialSmallDesignsQuota - subscription.trialSmallDesignsUsed} left)
                </span>
              </>
            ) : (
              <>
                <Crown size={13} className="text-[#D4AF37]" />
                <span className="text-[11px] font-bold text-white">Pro Member</span>
              </>
            )}
          </button>
        )}


        {/* Voice Assistant Mic Button */}
        <button
          id="btn-voice-assistant-top"
          onClick={onOpenVoice}
          title="Voice Assistant (Hands-free control)"
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#EDE0D0] hover:bg-[#D9C5B2] text-[#6B4226] transition-colors border border-[#D9C5B2] shadow-xs group"
        >
          <Mic size={17} className="text-[#6B4226] group-hover:scale-110 transition-transform" />
          <span className="text-xs font-bold hidden sm:inline text-[#6B4226]">Voice</span>
        </button>

        {/* Sign In / Login Page Button */}
        <button
          id="btn-sign-in-top"
          onClick={onOpenAuth}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#4A2810] to-[#2E180A] hover:from-[#3D2314] hover:to-[#1F1007] text-white transition-all shadow-md hover:shadow-lg border border-[#D4AF37]/40 hover:border-[#D4AF37] text-xs font-bold cursor-pointer group"
          title="Open Login & Account Portal"
        >
          <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[#FFE5A3] group-hover:scale-110 transition-transform">
            <User size={13} />
          </div>
          <span className="tracking-wide">Sign In</span>
        </button>

        {/* Project Wallet / Budget Tracker Pill */}
        <button
          id="btn-budget-tracker"
          onClick={() => onSelectTab('budget')}
          className="hidden md:flex items-center gap-3 px-4 py-2 rounded-2xl bg-white border border-[#D9C5B2] hover:border-[#6B4226] transition-all shadow-xs"
        >
          <div className="text-right leading-tight">
            <div className="text-[9px] font-bold uppercase tracking-widest text-[#8B5E3C]">Project Wallet</div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#6B4226] font-serif text-base font-bold">
                ₹{(currentCost / 100000).toFixed(1)}L
              </span>
              <span className="text-[9px] bg-[#6B4226]/10 px-1.5 py-0.5 rounded-sm text-[#6B4226] font-bold">
                INR
              </span>
            </div>
          </div>
          <div className="w-10 bg-[#EDE0D0] h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                budgetUsagePercent > 90 ? 'bg-[#BA1A1A]' : 'bg-[#D4AF37]'
              }`}
              style={{ width: `${budgetUsagePercent}%` }}
            />
          </div>
        </button>

        {/* Language Menu */}
        <div className="relative">
          <button
            id="btn-language-selector"
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="p-2 rounded-full hover:bg-[#EDE0D0] text-[#6B4226] transition-colors cursor-pointer flex items-center gap-1"
            title="Language selection"
          >
            <Globe size={20} />
            <span className="text-[11px] font-bold hidden sm:inline uppercase">{language}</span>
          </button>

          {showLangMenu && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl shadow-[#6B4226]/10 border border-[#D9C5B2] py-2 z-50 animate-in fade-in duration-150">
              <div className="px-4 py-1 text-[10px] font-bold text-[#8B5E3C] uppercase tracking-wider">
                {t('selectLanguage', 'Select Language')}
              </div>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    onUpdateUser({ preferredLanguage: lang.code });
                    setShowLangMenu(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-[#F5EFE6] transition-colors cursor-pointer ${
                    language === lang.code ? 'font-bold text-[#6B4226] bg-[#F5EFE6]' : 'text-[#4A3121]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{lang.flag}</span>
                    <span>{lang.nativeLabel}</span>
                  </span>
                  {language === lang.code && <CheckCircle size={14} className="text-[#6B4226]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            id="btn-notifications-toggle"
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-full hover:bg-[#EDE0D0] text-[#6B4226] transition-colors relative"
            title="Notifications"
          >
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-[#F5EFE6]" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-3xl shadow-2xl shadow-[#6B4226]/15 border border-[#D9C5B2] py-2 z-50">
              <div className="px-5 py-3 border-b border-[#EDE0D0] flex items-center justify-between">
                <span className="font-bold text-sm text-[#4A3121]">Notifications</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-white">
                  2 New
                </span>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-[#F5EFE6]">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3.5 text-left flex gap-3 items-start hover:bg-[#F5EFE6] transition-colors ${
                      n.unread ? 'bg-[#EDE0D0]/30' : ''
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full bg-[#EDE0D0] flex items-center justify-center shrink-0 mt-0.5 text-[#6B4226]">
                      {n.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-[#4A3121] leading-tight">{n.title}</p>
                      <p className="text-[10px] text-[#8B5E3C] mt-1">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar & Dropdown */}
        <div className="relative">
          <button
            id="btn-profile-avatar"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-[#6B4226] transition-all"
          >
            <img
              src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
              alt={user?.name || 'User'}
              className="w-9 h-9 rounded-full object-cover border-2 border-[#D4AF37]"
            />
            <ChevronDown size={14} className="text-[#8B5E3C] hidden sm:inline" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-60 bg-white rounded-3xl shadow-2xl shadow-[#6B4226]/15 border border-[#D9C5B2] py-2 z-50">
              <div className="px-5 py-3 border-b border-[#EDE0D0]">
                <p className="font-bold text-sm text-[#4A3121] truncate">{user?.name || 'Priya Sharma'}</p>
                <p className="text-xs text-[#8B5E3C] truncate">{user?.email || 'priya.sharma@example.com'}</p>
                <div className="mt-2">
                  <RoleBadge role={currentRole} size="sm" />
                </div>
              </div>

              <div className="py-1.5">
                <button
                  onClick={() => {
                    onSelectTab('profile');
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-5 py-2.5 text-xs font-medium text-[#4A3121] hover:bg-[#F5EFE6] flex items-center gap-2.5 cursor-pointer"
                >
                  <User size={15} className="text-[#6B4226]" />
                  My Account & Settings
                </button>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    setShowRoleModal(true);
                  }}
                  className="w-full text-left px-5 py-2.5 text-xs font-medium text-[#4A3121] hover:bg-[#F5EFE6] flex items-center gap-2.5 cursor-pointer"
                >
                  <ShieldCheck size={15} className="text-[#D4AF37]" />
                  Switch Role / Permissions
                </button>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    if (onLogout) {
                      onLogout();
                    } else {
                      onOpenAuth();
                    }
                  }}
                  className="w-full text-left px-5 py-2.5 text-xs font-medium text-red-700 hover:bg-red-50 flex items-center gap-2.5 border-t border-[#EDE0D0] mt-1 cursor-pointer"
                >
                  <LogOut size={15} />
                  Log Out / Switch Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Role Switcher Modal */}
      <RoleSwitcherModal
        isOpen={showRoleModal}
        onClose={() => setShowRoleModal(false)}
        currentRole={currentRole}
        onSelectRole={handleSwitchRole}
      />
    </header>
  );
};
