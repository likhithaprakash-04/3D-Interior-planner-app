import React, { useState } from 'react';
import { UserProfile, UserRole } from '../types';
import { useI18n } from '../context/I18nContext';
import { SUPPORTED_LANGUAGES, LanguageCode } from '../utils/i18n';
import {
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Building,
  Compass,
  HardHat,
  Crown,
  Globe,
  CheckCircle2,
  Check,
} from 'lucide-react';
import nightVillaImage from '../assets/images/villa_exterior_night_1787976414927.jpg';
import goldenVillaImage from '../assets/images/villa_exterior_golden_hour_1787843796246.jpg';

interface AuthScreenProps {
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLoginSuccess }) => {
  const { t, language, setLanguage } = useI18n();
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const [authMethod, setAuthMethod] = useState<'login' | 'otp' | 'persona'>('login');
  const [emailInput, setEmailInput] = useState('priya.sharma@example.com');
  const [passwordInput, setPasswordInput] = useState('BuildHome@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  const [otpDigits, setOtpDigits] = useState(['5', '8', '2', '4', '1', '9']);
  const [rememberMe, setRememberMe] = useState(true);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [themeMode, setThemeMode] = useState<'dark_luxury' | 'glass_light'>('dark_luxury');
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [fullName, setFullName] = useState('Priya Sharma');
  const [forgotSent, setForgotSent] = useState(false);

  const personas = [
    {
      role: 'customer' as UserRole,
      name: 'Priya Sharma',
      title: 'Homeowner / Client',
      description: 'Interactive 3D interior finishes, Vastu orientation, floor plans & project wallet.',
      badge: 'Client Mode',
      city: 'Bengaluru, India',
      budget: 5000000,
      email: 'priya.sharma@example.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    {
      role: 'architect' as UserRole,
      name: 'Ar. Rohan Deshmukh',
      title: 'COA Registered Architect',
      description: 'Technical CAD/BIM approvals, structural load reviews & plan customisations.',
      badge: 'COA Certified',
      city: 'Mumbai / Bengaluru',
      budget: 12000000,
      email: 'rohan.deshmukh@buildmyhome3d.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    },
    {
      role: 'contractor' as UserRole,
      name: 'Er. Suresh Kumar',
      title: 'Site Execution Contractor',
      description: 'Civil procurement, batch testing logs, IS code audits & milestone sign-offs.',
      badge: 'Execution Head',
      city: 'Hyderabad / Bengaluru',
      budget: 8500000,
      email: 'suresh.contractor@buildmyhome3d.com',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    },
    {
      role: 'admin' as UserRole,
      name: 'Operations Admin',
      title: 'Platform Governance HQ',
      description: 'Full multi-stakeholder governance across design, bylaws, and transactions.',
      badge: 'Superadmin',
      city: 'Bengaluru HQ',
      budget: 25000000,
      email: 'admin.ops@buildmyhome3d.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    },
  ];

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    const p = personas.find((x) => x.role === role);
    if (p) {
      setEmailInput(p.email);
      setFullName(p.name);
    }
  };

  const handlePersonaLogin = (p: (typeof personas)[0]) => {
    const newUser: UserProfile = {
      name: p.name,
      phone: '+91 98765 43210',
      email: p.email,
      city: p.city,
      siteAddress: '#42, Surya Kiran Enclave, Whitefield, Bengaluru',
      role: p.role,
      avatarUrl: p.avatar,
      preferredLanguage: language,
      isOfflineMode: false,
      budgetLimit: p.budget,
    };
    onLoginSuccess(newUser);
  };

  const handleFormLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const p = personas.find((x) => x.role === selectedRole) || personas[0];
    const newUser: UserProfile = {
      name: fullName || p.name,
      phone: '+91 98765 43210',
      email: emailInput || p.email,
      city: p.city,
      siteAddress: '#42, Surya Kiran Enclave, Whitefield, Bengaluru',
      role: selectedRole,
      avatarUrl: p.avatar,
      preferredLanguage: language,
      isOfflineMode: false,
      budgetLimit: p.budget,
    };
    onLoginSuccess(newUser);
  };

  const handleOtpLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const p = personas.find((x) => x.role === selectedRole) || personas[0];
    const newUser: UserProfile = {
      name: p.name,
      phone: `+91 ${phoneNumber}`,
      email: p.email,
      city: p.city,
      siteAddress: '#42, Surya Kiran Enclave, Whitefield, Bengaluru',
      role: selectedRole,
      avatarUrl: p.avatar,
      preferredLanguage: language,
      isOfflineMode: false,
      budgetLimit: p.budget,
    };
    onLoginSuccess(newUser);
  };

  const handleSocialLogin = (provider: 'Google' | 'Apple' | 'GitHub') => {
    const p = personas.find((x) => x.role === selectedRole) || personas[0];
    const newUser: UserProfile = {
      name: p.name,
      phone: '+91 98450 12345',
      email: `${provider.toLowerCase()}.${selectedRole}@buildmyhome3d.com`,
      city: p.city,
      siteAddress: '#88, 4th Cross, Indiranagar, Bengaluru',
      role: selectedRole,
      avatarUrl: p.avatar,
      preferredLanguage: language,
      isOfflineMode: false,
      budgetLimit: p.budget,
    };
    onLoginSuccess(newUser);
  };

  const isDark = themeMode === 'dark_luxury';

  return (
    <div
      id="app-auth-screen"
      className={`min-h-screen w-full flex flex-col justify-between relative overflow-x-hidden selection:bg-[#D4AF37] selection:text-black ${
        isDark ? 'bg-[#0E0E11] text-white' : 'bg-[#FAF5EE] text-[#3D2314]'
      }`}
    >
      {/* Background Architectural Imagery with Dynamic Ambient Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={isDark ? nightVillaImage : goldenVillaImage}
          alt="Luxury Architecture Background"
          className="w-full h-full object-cover object-center transform scale-105 filter brightness-[0.55] contrast-[1.15]"
        />
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-r from-[#0E0E11]/95 via-[#0E0E11]/80 to-[#0E0E11]/65 backdrop-blur-[1.5px]'
              : 'bg-gradient-to-r from-[#2A1810]/95 via-[#2A1810]/75 to-[#2A1810]/50 backdrop-blur-[1.5px]'
          }`}
        />
      </div>

      {/* Top Header Navbar */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center text-[#D4AF37] shadow-lg shadow-black/40">
            <Sparkles size={20} />
          </div>
          <div>
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white drop-shadow-sm">
              {t('appName', 'BuildMyHome 3D')}
            </span>
            <p className="text-[10.5px] text-[#D8C9B9] hidden sm:block">
              {t('appTagline', 'Vastu-Compliant 3D Home Architecture & Construction Studio')}
            </p>
          </div>
        </div>

        {/* Right Header: Theme Toggle & Language Dropdown */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setThemeMode(isDark ? 'glass_light' : 'dark_luxury')}
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md transition-all cursor-pointer shadow-sm"
          >
            {isDark ? '🌙 Dark Luxury' : '☀️ Warm Daylight'}
          </button>

          <div className="relative">
            <button
              id="auth-lang-btn"
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white text-xs font-semibold transition-all cursor-pointer shadow-sm"
            >
              <Globe size={15} className="text-[#D4AF37]" />
              <span>{SUPPORTED_LANGUAGES.find((l) => l.code === language)?.nativeLabel || 'English'}</span>
            </button>

            {showLangDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-[#FAF8F5] text-[#4A3121] rounded-2xl shadow-2xl border border-[#D9C5B2] py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-1 text-[10px] font-bold text-[#8B5E3C] uppercase tracking-wider">
                  {t('selectLanguage', 'Select Language')}
                </div>
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setShowLangDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs sm:text-sm flex items-center justify-between hover:bg-[#EDE0D0] transition-colors cursor-pointer ${
                      language === lang.code ? 'font-bold text-[#6B4226] bg-[#EDE0D0]/50' : 'text-[#4A3121]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.nativeLabel}</span>
                    </span>
                    {language === lang.code && <CheckCircle2 size={14} className="text-[#6B4226]" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Split Architecture Content (Inspired by Reference Images 2 & 3) */}
      <main className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex items-center justify-center flex-1">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT COLUMN: Heroic Architectural Storytelling (Inspired by Ref 2 & 3) */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-between space-y-6 text-white text-left pr-4">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-bold text-[#FFE5A3] uppercase tracking-wider">
                <Sparkles size={14} className="text-[#D4AF37]" />
                Next-Gen 3D Architecture Platform
              </div>

              <div className="space-y-2">
                <div className="w-1.5 h-10 bg-[#D4AF37] rounded-full inline-block mr-3 align-middle" />
                <h1 className="font-serif text-4xl xl:text-5xl font-bold tracking-tight text-white leading-tight inline">
                  Welcome Back
                </h1>
                <p className="text-base text-[#DCD0C2] max-w-md pt-2 leading-relaxed">
                  Glad to see you again. Let's continue where you left off building, rendering, and engineering your dream home.
                </p>
              </div>
            </div>

            {/* Floating Luxury Quote Glass Card (Inspired by Ref 3: "Because Stays Should Feel Like Destinations") */}
            <div className="p-5 rounded-3xl bg-black/45 border border-white/15 backdrop-blur-md shadow-2xl space-y-3 max-w-md">
              <div className="font-serif text-lg font-bold text-white tracking-tight">
                "Because Homes Should Feel Like Sanctuary"
              </div>
              <p className="text-xs text-[#D8C9B9] leading-relaxed">
                Design custom Vastu floor plans, explore 3D interior materials, calculate structural loads, and simulate passive solar daylight with real-time accuracy.
              </p>
              <div className="flex items-center gap-2 pt-2">
                <div className="w-8 h-2 rounded-full bg-[#D4AF37]" />
                <div className="w-2.5 h-2 rounded-full bg-white/40" />
                <div className="w-2.5 h-2 rounded-full bg-white/40" />
                <span className="text-[10px] text-[#FFE5A3] ml-auto font-mono">v4.8 Studio Engine</span>
              </div>
            </div>

            {/* Trust and Safety Badges */}
            <div className="flex items-center gap-6 text-xs text-[#B8A99A]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-[#D4AF37]" />
                <span>256-Bit SSL Encryption</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Compass size={16} className="text-[#D4AF37]" />
                <span>Vastu 100% Compliant</span>
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Floating Card with Glowing Elements (Inspired by Ref 2 & 3) */}
          <div className="lg:col-span-6 w-full max-w-md mx-auto">
            <div
              className={`rounded-[32px] sm:rounded-[36px] p-6 sm:p-9 shadow-2xl border backdrop-blur-xl transition-all duration-300 ${
                isDark
                  ? 'bg-[#15151A]/95 border-[#2E2E38] text-white shadow-black/80 ring-1 ring-white/10'
                  : 'bg-[#FAF8F5]/98 border-[#E6DDD0] text-[#3D2314] shadow-2xl ring-1 ring-black/5'
              }`}
            >
              {/* Monogram / Geometric Emblem */}
              <div className="text-center space-y-2 mb-5">
                <div className="flex justify-center">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all ${
                      isDark
                        ? 'bg-[#22222A] border border-[#D4AF37]/50 text-[#D4AF37]'
                        : 'bg-[#EDE0D0] border border-[#6B4226]/30 text-[#6B4226]'
                    }`}
                  >
                    <div className="relative">
                      <Building size={24} />
                      <Sparkles size={12} className="absolute -top-1 -right-1 text-[#D4AF37]" />
                    </div>
                  </div>
                </div>

                <h2
                  className={`text-2xl font-serif font-bold tracking-tight ${
                    isDark ? 'text-white' : 'text-[#3D2314]'
                  }`}
                >
                  {isRegisterMode ? 'Register' : 'Login'}
                </h2>
                <p className={`text-xs ${isDark ? 'text-[#8E8E9F]' : 'text-[#6B5E54]'}`}>
                  {isRegisterMode
                    ? 'Create your account to start building in 3D'
                    : 'Login to your account to continue'}
                </p>

                {/* Role Switcher Pills */}
                <div
                  className={`p-1 rounded-2xl flex gap-1 mt-3 border ${
                    isDark ? 'bg-[#1D1D24] border-[#2C2C38]' : 'bg-[#EFE7DD] border-[#D9CDBF]'
                  }`}
                >
                  {[
                    { id: 'customer', label: 'Homeowner', icon: <Building size={12} /> },
                    { id: 'architect', label: 'Architect', icon: <Compass size={12} /> },
                    { id: 'contractor', label: 'Contractor', icon: <HardHat size={12} /> },
                    { id: 'admin', label: 'Admin', icon: <Crown size={12} /> },
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => handleRoleSelect(r.id as UserRole)}
                      className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        selectedRole === r.id
                          ? isDark
                            ? 'bg-[#2E2E3A] text-[#FFE5A3] shadow-xs border border-[#D4AF37]/40'
                            : 'bg-white text-[#3D2314] shadow-xs border border-[#CBB8A3]'
                          : isDark
                          ? 'text-[#7D7D90] hover:text-white'
                          : 'text-[#6B5E54] hover:text-[#3D2314]'
                      }`}
                    >
                      {r.icon}
                      <span className="truncate">{r.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Login Method Tabs */}
              <div
                className={`flex rounded-xl p-1 mb-5 border text-xs font-bold ${
                  isDark ? 'bg-[#1B1B22] border-[#2A2A34]' : 'bg-[#EDE0D0]/70 border-[#D9C5B2]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setAuthMethod('login')}
                  className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                    authMethod === 'login'
                      ? isDark
                        ? 'bg-[#2C2C38] text-white shadow-xs'
                        : 'bg-white text-[#3D2314] shadow-xs'
                      : isDark
                      ? 'text-[#7A7A8E]'
                      : 'text-[#6B5E54]'
                  }`}
                >
                  Email &amp; Password
                </button>

                <button
                  type="button"
                  onClick={() => setAuthMethod('otp')}
                  className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                    authMethod === 'otp'
                      ? isDark
                        ? 'bg-[#2C2C38] text-white shadow-xs'
                        : 'bg-white text-[#3D2314] shadow-xs'
                      : isDark
                      ? 'text-[#7A7A8E]'
                      : 'text-[#6B5E54]'
                  }`}
                >
                  Mobile OTP
                </button>

                <button
                  type="button"
                  onClick={() => setAuthMethod('persona')}
                  className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                    authMethod === 'persona'
                      ? isDark
                        ? 'bg-[#2C2C38] text-white shadow-xs'
                        : 'bg-white text-[#3D2314] shadow-xs'
                      : isDark
                      ? 'text-[#7A7A8E]'
                      : 'text-[#6B5E54]'
                  }`}
                >
                  1-Click Personas
                </button>
              </div>

              {/* METHOD 1: EMAIL & PASSWORD (Exact Ref 2 & 3 styling) */}
              {authMethod === 'login' && (
                <form onSubmit={handleFormLogin} className="space-y-4">
                  {/* Email Input */}
                  <div className="space-y-1.5 text-left">
                    <label
                      className={`block text-xs font-semibold uppercase tracking-wider ${
                        isDark ? 'text-[#A0A0B2]' : 'text-[#6B5E54]'
                      }`}
                    >
                      Email Address
                    </label>
                    <div
                      className={`flex items-center rounded-2xl px-4 py-3 border transition-all shadow-xs ${
                        isDark
                          ? 'bg-[#1B1B22] border-[#2C2C38] focus-within:border-[#D4AF37] focus-within:ring-2 focus-within:ring-[#D4AF37]/20 text-white'
                          : 'bg-white border-[#D5C8B8] focus-within:border-[#543319] focus-within:ring-2 focus-within:ring-[#543319]/15 text-[#3D2314]'
                      }`}
                    >
                      <Mail
                        size={16}
                        className={`mr-3 shrink-0 ${isDark ? 'text-[#7A7A8E]' : 'text-[#8C7D72]'}`}
                      />
                      <input
                        type="email"
                        required
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-transparent text-sm outline-none placeholder-[#7A7A8E]"
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="space-y-1.5 text-left">
                    <label
                      className={`block text-xs font-semibold uppercase tracking-wider ${
                        isDark ? 'text-[#A0A0B2]' : 'text-[#6B5E54]'
                      }`}
                    >
                      Password
                    </label>
                    <div
                      className={`flex items-center rounded-2xl px-4 py-3 border transition-all shadow-xs ${
                        isDark
                          ? 'bg-[#1B1B22] border-[#2C2C38] focus-within:border-[#D4AF37] focus-within:ring-2 focus-within:ring-[#D4AF37]/20 text-white'
                          : 'bg-white border-[#D5C8B8] focus-within:border-[#543319] focus-within:ring-2 focus-within:ring-[#543319]/15 text-[#3D2314]'
                      }`}
                    >
                      <Lock
                        size={16}
                        className={`mr-3 shrink-0 ${isDark ? 'text-[#7A7A8E]' : 'text-[#8C7D72]'}`}
                      />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-transparent text-sm outline-none placeholder-[#7A7A8E]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className={`p-1 hover:text-white transition-colors cursor-pointer ${
                          isDark ? 'text-[#7A7A8E]' : 'text-[#8C7D72]'
                        }`}
                        title={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password Row */}
                  <div className="flex items-center justify-between text-xs pt-0.5">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded accent-[#D4AF37] w-4 h-4 cursor-pointer"
                      />
                      <span className={isDark ? 'text-[#A0A0B2]' : 'text-[#6B5E54]'}>
                        Remember me
                      </span>
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        setForgotSent(true);
                        setTimeout(() => setForgotSent(false), 4000);
                      }}
                      className="font-semibold text-[#D4AF37] hover:underline cursor-pointer"
                    >
                      {forgotSent ? 'Password reset link sent!' : 'Forgot Password?'}
                    </button>
                  </div>

                  {/* Radiant Gold Action CTA Button (Exact Ref 2 aesthetic) */}
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-xl active:scale-[0.99] cursor-pointer bg-gradient-to-r from-[#E5B560] via-[#D4AF37] to-[#C49B2C] text-[#241708] hover:brightness-105"
                  >
                    <span>{isRegisterMode ? 'Create Account' : 'Login'}</span>
                    <ArrowRight size={18} />
                  </button>
                </form>
              )}

              {/* METHOD 2: MOBILE OTP */}
              {authMethod === 'otp' && (
                <form onSubmit={handleOtpLogin} className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label
                      className={`block text-xs font-semibold uppercase tracking-wider ${
                        isDark ? 'text-[#A0A0B2]' : 'text-[#6B5E54]'
                      }`}
                    >
                      10-Digit Mobile Number
                    </label>
                    <div
                      className={`flex items-center rounded-2xl px-4 py-3 border transition-all shadow-xs ${
                        isDark
                          ? 'bg-[#1B1B22] border-[#2C2C38] focus-within:border-[#D4AF37] text-white'
                          : 'bg-white border-[#D5C8B8] focus-within:border-[#543319] text-[#3D2314]'
                      }`}
                    >
                      <span className="font-bold text-sm mr-2 text-[#D4AF37] select-none">+91</span>
                      <input
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="Enter mobile number"
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 text-center">
                    <div className="text-xs text-[#8E8E9F]">
                      Demo Verification Code: <strong className="text-[#D4AF37]">582419</strong>
                    </div>
                    <div className="flex justify-center gap-2">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => {
                            const newOtp = [...otpDigits];
                            newOtp[idx] = e.target.value;
                            setOtpDigits(newOtp);
                          }}
                          className={`w-10 sm:w-11 h-12 text-center font-bold text-lg rounded-xl border focus:ring-2 focus:ring-[#D4AF37] focus:outline-none ${
                            isDark
                              ? 'bg-[#1B1B22] border-[#2E2E3C] text-white'
                              : 'bg-white border-[#D5C8B8] text-[#3D2314]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-lg bg-gradient-to-r from-[#E5B560] via-[#D4AF37] to-[#C49B2C] text-[#241708] hover:brightness-105 cursor-pointer"
                  >
                    <span>Verify &amp; Enter Workspace</span>
                    <ArrowRight size={18} />
                  </button>
                </form>
              )}

              {/* METHOD 3: 1-CLICK PERSONA CARDS */}
              {authMethod === 'persona' && (
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {personas.map((p) => (
                    <div
                      key={p.role}
                      onClick={() => handlePersonaLogin(p)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 group ${
                        isDark
                          ? 'bg-[#1C1C24] border-[#2E2E3C] hover:border-[#D4AF37] hover:bg-[#22222E]'
                          : 'bg-white border-[#D9C5B2] hover:border-[#6B4226] hover:bg-[#F9F6F0]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={p.avatar}
                          alt={p.name}
                          className="w-9 h-9 rounded-full object-cover border border-[#D4AF37]/60 shrink-0"
                        />
                        <div className="text-left truncate">
                          <p className="font-bold text-xs truncate">{p.name}</p>
                          <p className="text-[10px] text-[#D4AF37]">{p.title}</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-[#D4AF37] group-hover:translate-x-1 transition-transform shrink-0">
                        Enter →
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Divider (or continue with) */}
              <div className="mt-4 pt-3 border-t border-white/10">
                <div className="relative flex items-center justify-center mb-3">
                  <span
                    className={`text-[11px] uppercase tracking-wider px-3 font-semibold ${
                      isDark ? 'text-[#7D7D90] bg-[#15151A]' : 'text-[#8C7D72] bg-[#FAF8F5]'
                    }`}
                  >
                    or continue with
                  </span>
                </div>

                {/* Social Login Buttons (Google, Apple, GitHub) */}
                <div className="flex items-center justify-center gap-3">
                  {/* Google */}
                  <button
                    type="button"
                    onClick={() => handleSocialLogin('Google')}
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all hover:scale-105 shadow-xs cursor-pointer ${
                      isDark
                        ? 'bg-[#1C1C24] border-[#2E2E3C] hover:bg-[#282834]'
                        : 'bg-white border-[#D9CEC2] hover:bg-[#F9F6F0]'
                    }`}
                    title="Continue with Google"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                      />
                    </svg>
                  </button>

                  {/* Apple */}
                  <button
                    type="button"
                    onClick={() => handleSocialLogin('Apple')}
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all hover:scale-105 shadow-xs cursor-pointer ${
                      isDark
                        ? 'bg-[#1C1C24] border-[#2E2E3C] hover:bg-[#282834] text-white'
                        : 'bg-white border-[#D9CEC2] hover:bg-[#F9F6F0] text-[#111]'
                    }`}
                    title="Continue with Apple"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.06 1.71-.93 2.73 1.01.08 2.01-.48 2.63-1.23z" />
                    </svg>
                  </button>

                  {/* GitHub */}
                  <button
                    type="button"
                    onClick={() => handleSocialLogin('GitHub')}
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all hover:scale-105 shadow-xs cursor-pointer ${
                      isDark
                        ? 'bg-[#1C1C24] border-[#2E2E3C] hover:bg-[#282834] text-white'
                        : 'bg-white border-[#D9CEC2] hover:bg-[#F9F6F0] text-[#111]'
                    }`}
                    title="Continue with GitHub"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                  </button>
                </div>

                {/* Bottom Register Switch */}
                <div className="text-center mt-3 text-xs">
                  <span className={isDark ? 'text-[#8E8E9F]' : 'text-[#6B5E54]'}>
                    {isRegisterMode ? 'Already registered?' : "Don't have an account?"}{' '}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsRegisterMode(!isRegisterMode)}
                    className="font-bold text-[#D4AF37] hover:underline cursor-pointer ml-1"
                  >
                    {isRegisterMode ? 'Login' : 'Sign up'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full py-4 text-center text-xs text-[#D8C9B9]/70 border-t border-white/5">
        © 2026 BuildMyHome 3D — Next-Gen Indian Architecture &amp; Construction Intelligence.
      </footer>
    </div>
  );
};
