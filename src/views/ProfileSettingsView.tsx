import React, { useState } from 'react';
import { UserProfile, UserRole, SupportedLanguage, UserSubscriptionState } from '../types';
import { RoleBadge } from '../components/RoleBadge';
import { ROLE_CONFIGS, getRoleConfig } from '../utils/rbac';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Globe,
  WifiOff,
  Bell,
  HardHat,
  ShieldCheck,
  Save,
  CheckCircle2,
  Wrench,
  ShieldAlert,
  Sparkles,
  Lock,
  Gift,
  Crown,
  ArrowRight,
  Clock,
  Layers,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProfileSettingsViewProps {
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
  subscription?: UserSubscriptionState;
  onOpenSubscriptionModal?: () => void;
  onOpenSmallDesignTrial?: () => void;
}

export const ProfileSettingsView: React.FC<ProfileSettingsViewProps> = ({
  user,
  onUpdateUser,
  subscription,
  onOpenSubscriptionModal,
  onOpenSmallDesignTrial,
}) => {
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [city, setCity] = useState(user?.city || 'Bengaluru');
  const [siteAddress, setSiteAddress] = useState(user?.siteAddress || '');
  const [role, setRole] = useState<UserRole>(user?.role || 'customer');
  const [language, setLanguage] = useState<SupportedLanguage>(user?.preferredLanguage || 'en');
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(user?.isOfflineMode || false);
  const [budgetLimit, setBudgetLimit] = useState<number>(user?.budgetLimit || 5000000);

  // Notification toggles
  const [whatsappUpdates, setWhatsappUpdates] = useState(true);
  const [emailMilestones, setEmailMilestones] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      ...user,
      name,
      phone,
      email,
      city,
      siteAddress,
      role,
      preferredLanguage: language,
      isOfflineMode,
      budgetLimit,
    };
    onUpdateUser(updated);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#6B4226', '#C5A059'],
    });
    alert('User profile and regional preferences saved!');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
          <User size={14} />
          <span>Account & Localized Construction Preferences</span>
        </div>
        <h1 className="text-2xl font-bold text-[#502C12] font-display">
          Profile & Settings
        </h1>
        <p className="text-xs text-[#83746C] mt-0.5">
          Manage Indian multilingual preferences, site delivery address, budget guardrails, and subscription tier.
        </p>
      </div>

      {/* Subscription & Free Trial Status Card */}
      {subscription && (
        <div className="bg-gradient-to-r from-[#FAF7F2] via-[#F5EFE6] to-[#EDE0D0] p-6 rounded-3xl border border-[#D9C5B2] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#6B4226] text-white flex items-center justify-center shrink-0 shadow-xs">
              {subscription.tier === 'free_trial' ? (
                <Gift size={24} className="text-[#D4AF37]" />
              ) : (
                <Crown size={24} className="text-[#D4AF37]" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-base font-bold text-[#4A3121]">{subscription.planName}</h3>
                <span
                  className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                    subscription.tier === 'free_trial'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-[#D4AF37] text-[#502C12]'
                  }`}
                >
                  {subscription.tier === 'free_trial' ? '14-Day Free Trial' : 'Active Plan'}
                </span>
              </div>
              <p className="text-xs text-[#8B5E3C] mt-0.5">
                {subscription.tier === 'free_trial'
                  ? `Small Design Options Trial: ${subscription.trialSmallDesignsQuota - subscription.trialSmallDesignsUsed} of ${subscription.trialSmallDesignsQuota} credits left (${subscription.trialDaysRemaining} days remaining)`
                  : `Full unlimited CAD exports and photorealistic 3D renders active (Renews on ${new Date(subscription.renewalDate).toLocaleDateString('en-IN')})`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {subscription.tier === 'free_trial' && onOpenSmallDesignTrial && (
              <button
                type="button"
                onClick={onOpenSmallDesignTrial}
                className="px-4 py-2 rounded-xl bg-white hover:bg-[#FAF7F2] text-[#6B4226] border border-[#D9C5B2] text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
              >
                <Layers size={13} className="text-[#D4AF37]" />
                <span>Small Design Library</span>
              </button>
            )}

            {onOpenSubscriptionModal && (
              <button
                type="button"
                onClick={onOpenSubscriptionModal}
                className="px-4 py-2 rounded-xl bg-[#6B4226] hover:bg-[#502C12] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
              >
                <Crown size={13} className="text-[#D4AF37]" />
                <span>{subscription.tier === 'free_trial' ? 'Upgrade Plan' : 'Manage Subscription'}</span>
                <ArrowRight size={13} />
              </button>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSaveProfile} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: User Details */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#E7E2D9] shadow-xs space-y-6">
          <div className="flex items-center gap-4 pb-4 border-b border-[#E7E2D9]">
            <img
              src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
              alt={user?.name || 'User'}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#502C12] shadow-sm"
            />
            <div>
              <h3 className="font-bold text-lg text-[#502C12]">{user?.name || 'User'}</h3>
              <p className="text-xs text-[#83746C]">{user?.email || 'user@example.com'}</p>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 inline-flex items-center gap-1 mt-1">
                <ShieldCheck size={11} /> Phone Verified (+91)
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#4A3121] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-xs font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3121] mb-1">Mobile Number</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-xs font-medium focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#4A3121] mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-xs font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3121] mb-1">City</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-xs font-medium focus:outline-none"
                >
                  <option>Bengaluru</option>
                  <option>Hyderabad</option>
                  <option>Mumbai</option>
                  <option>Chennai</option>
                  <option>Pune</option>
                  <option>Delhi NCR</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A3121] mb-1">Site / Delivery Address</label>
              <input
                type="text"
                required
                value={siteAddress}
                onChange={(e) => setSiteAddress(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-xs font-medium focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A3121] mb-1">Budget Guardrail Cap (₹)</label>
              <input
                type="number"
                value={budgetLimit}
                onChange={(e) => setBudgetLimit(Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-xs font-medium focus:outline-none"
              />
            </div>
          </div>

          {/* Role Switcher (RBAC) */}
          <div className="pt-4 border-t border-[#E7E2D9] space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-[#4A3121] uppercase">
                Active System Role & Permissions
              </label>
              <RoleBadge role={role} size="sm" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(['customer', 'architect', 'contractor', 'admin'] as UserRole[]).map((r) => {
                const conf = ROLE_CONFIGS[r];
                const isSelected = role === r;

                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRole(r);
                      if (!name || name === 'Priya Sharma' || name === 'Ar. Rohan Deshmukh' || name === 'Er. Suresh Kumar' || name === 'Admin Operations') {
                        setName(conf.defaultName);
                      }
                      if (!email || email.includes('example.com') || email.includes('buildmyhome3d.com')) {
                        setEmail(conf.defaultEmail);
                      }
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between gap-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#502C12] text-white border-[#502C12] shadow-sm'
                        : 'bg-[#F9F3EA] text-[#4A3121] border-[#D5C3B9] hover:bg-[#EDE0D0]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-bold text-xs flex items-center gap-1.5">
                        {r === 'architect' ? (
                          <HardHat size={14} className={isSelected ? 'text-[#D4AF37]' : 'text-[#6B4226]'} />
                        ) : r === 'contractor' ? (
                          <Wrench size={14} className={isSelected ? 'text-[#D4AF37]' : 'text-[#6B4226]'} />
                        ) : r === 'admin' ? (
                          <ShieldAlert size={14} className={isSelected ? 'text-[#D4AF37]' : 'text-[#6B4226]'} />
                        ) : (
                          <User size={14} className={isSelected ? 'text-[#D4AF37]' : 'text-[#6B4226]'} />
                        )}
                        {conf.shortTitle}
                      </span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-[#EDE0D0] text-[#6B4226]'
                        }`}
                      >
                        {conf.permissions.length} perms
                      </span>
                    </div>
                    <p className={`text-[10px] line-clamp-1 ${isSelected ? 'text-white/80' : 'text-[#8B5E3C]'}`}>
                      {conf.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Role Capabilities Preview */}
            <div className="p-3 bg-[#F5EFE6] rounded-xl border border-[#D9C5B2] text-xs space-y-1.5">
              <p className="font-bold text-[#4A3121] text-[11px]">
                Active Role Scope: <span className="font-normal text-[#6B4226]">{ROLE_CONFIGS[role].description}</span>
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-[#502C12] hover:bg-[#6B4226] text-white text-xs font-bold rounded-2xl shadow-md transition-colors flex items-center gap-2"
          >
            <Save size={16} /> Save Profile Settings
          </button>
        </div>

        {/* Right: Regional Language & Offline Mode */}
        <div className="bg-[#F9F3EA] rounded-3xl p-6 border border-[#D5C3B9] shadow-xs space-y-6">
          {/* Language Switcher */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Globe size={16} className="text-[#805533]" />
              <h3 className="font-bold text-sm text-[#502C12]">Regional Language (भाषा)</h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'हिंदी (Hindi)' },
                { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
                { code: 'te', label: 'తెలుగు (Telugu)' },
                { code: 'ta', label: 'தமிழ் (Tamil)' },
                { code: 'mr', label: 'मराठी (Marathi)' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code as any)}
                  className={`p-2.5 rounded-xl border text-xs font-bold text-left transition-all ${
                    language === lang.code
                      ? 'bg-[#502C12] text-white border-[#502C12] shadow-xs'
                      : 'bg-white text-[#4A3121] border-[#D5C3B9] hover:bg-[#EDE0D0]'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Offline Mode for Remote Site Visits */}
          <div className="p-4 bg-white rounded-2xl border border-[#E7E2D9] space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <WifiOff size={18} className="text-[#6B4226]" />
                <span className="font-bold text-xs text-[#502C12]">Offline Site Caching</span>
              </div>
              <input
                type="checkbox"
                checked={isOfflineMode}
                onChange={(e) => setIsOfflineMode(e.target.checked)}
                className="w-4 h-4 accent-[#502C12] cursor-pointer"
              />
            </div>
            <p className="text-[11px] text-[#83746C] leading-relaxed">
              Caches 3D models, CAD blueprints, and BOQ on your device for smooth zero-latency access at remote construction sites without 4G/5G signal.
            </p>
          </div>

          {/* Notifications */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-1">
              <Bell size={16} className="text-[#805533]" />
              <h3 className="font-bold text-sm text-[#502C12]">Construction Alerts</h3>
            </div>

            <label className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#E7E2D9] text-xs">
              <span className="font-medium text-[#4A3121]">WhatsApp Milestone Reports</span>
              <input
                type="checkbox"
                checked={whatsappUpdates}
                onChange={(e) => setWhatsappUpdates(e.target.checked)}
                className="w-4 h-4 accent-[#502C12]"
              />
            </label>
            <label className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#E7E2D9] text-xs">
              <span className="font-medium text-[#4A3121]">Email Invoices & Sanctions</span>
              <input
                type="checkbox"
                checked={emailMilestones}
                onChange={(e) => setEmailMilestones(e.target.checked)}
                className="w-4 h-4 accent-[#502C12]"
              />
            </label>
          </div>
        </div>
      </form>
    </div>
  );
};
