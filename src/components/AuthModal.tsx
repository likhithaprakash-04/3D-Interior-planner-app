import React, { useState } from 'react';
import { UserProfile, UserRole } from '../types';
import {
  X,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  KeyRound,
  Compass,
  Building,
  HardHat,
  Crown,
} from 'lucide-react';
import nightVillaImage from '../assets/images/villa_exterior_night_1787976414927.jpg';
import goldenVillaImage from '../assets/images/villa_exterior_golden_hour_1787843796246.jpg';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: UserProfile, triggerOnboarding: boolean) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [role, setRole] = useState<UserRole>('customer');
  const [authMode, setAuthMode] = useState<'login' | 'otp' | 'register'>('login');
  const [email, setEmail] = useState('priya.sharma@example.com');
  const [password, setPassword] = useState('BuildHome@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  const [otpDigits, setOtpDigits] = useState(['5', '8', '2', '4', '1', '9']);
  const [rememberMe, setRememberMe] = useState(true);
  const [fullName, setFullName] = useState('Priya Sharma');
  const [city, setCity] = useState('Bengaluru, India');
  const [forgotPasswordSent, setForgotPasswordSent] = useState(false);
  const [activeTheme, setActiveTheme] = useState<'dark_luxury' | 'glass_light'>('dark_luxury');

  if (!isOpen) return null;

  const rolePresets: Record<
    UserRole,
    { name: string; email: string; phone: string; title: string; avatar: string; budget: number }
  > = {
    customer: {
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      phone: '+91 98765 43210',
      title: 'Homeowner / Client',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      budget: 5000000,
    },
    architect: {
      name: 'Ar. Rohan Deshmukh',
      email: 'rohan.architect@buildmyhome3d.com',
      phone: '+91 98450 11223',
      title: 'COA Registered Architect',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      budget: 12000000,
    },
    contractor: {
      name: 'Er. Suresh Kumar',
      email: 'suresh.contractor@buildmyhome3d.com',
      phone: '+91 98110 99887',
      title: 'Execution Civil Contractor',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      budget: 8500000,
    },
    admin: {
      name: 'Governance Admin',
      email: 'admin.ops@buildmyhome3d.com',
      phone: '+91 99000 88776',
      title: 'Platform Governance HQ',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      budget: 25000000,
    },
  };

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    const preset = rolePresets[newRole];
    if (preset) {
      setEmail(preset.email);
      setFullName(preset.name);
    }
  };

  const handleEmailPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const preset = rolePresets[role];
    const newUser: UserProfile = {
      name: fullName || preset.name,
      phone: preset.phone,
      email: email || preset.email,
      city: city || 'Bengaluru, India',
      siteAddress: '#42, Surya Kiran Enclave, Whitefield, Bengaluru',
      role,
      avatarUrl: preset.avatar,
      preferredLanguage: 'en',
      isOfflineMode: false,
      budgetLimit: preset.budget,
    };
    onSuccess(newUser, false);
    onClose();
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const preset = rolePresets[role];
    const newUser: UserProfile = {
      name: preset.name,
      phone: `+91 ${phoneNumber}`,
      email: preset.email,
      city: 'Bengaluru, India',
      siteAddress: '#42, Palm Meadows, Whitefield, Bengaluru',
      role,
      avatarUrl: preset.avatar,
      preferredLanguage: 'en',
      isOfflineMode: false,
      budgetLimit: preset.budget,
    };
    onSuccess(newUser, true);
    onClose();
  };

  const handleSocialLogin = (provider: 'Google' | 'Apple' | 'GitHub') => {
    const preset = rolePresets[role];
    const newUser: UserProfile = {
      name: preset.name,
      phone: preset.phone,
      email: `${provider.toLowerCase()}.${role}@buildmyhome3d.com`,
      city: 'Bengaluru, India',
      siteAddress: '#88, 4th Cross, Indiranagar, Bengaluru',
      role,
      avatarUrl: preset.avatar,
      preferredLanguage: 'en',
      isOfflineMode: false,
      budgetLimit: preset.budget,
    };
    onSuccess(newUser, false);
    onClose();
  };

  const isDark = activeTheme === 'dark_luxury';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      {/* Container with Split Architectural Luxury View */}
      <div
        className={`relative w-full max-w-4xl rounded-[32px] sm:rounded-[36px] overflow-hidden shadow-2xl border transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 ${
          isDark
            ? 'bg-[#141416] border-[#2E2E36] text-white shadow-black/80'
            : 'bg-[#FAF8F5] border-[#E6DDD0] text-[#3D2314] shadow-[#4A2810]/20'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 sm:top-5 sm:right-5 z-30 p-2.5 rounded-full transition-all cursor-pointer ${
            isDark
              ? 'bg-[#222228]/80 text-[#A0A0B0] hover:text-white hover:bg-[#333340]'
              : 'bg-[#EDE0D0] text-[#6B5E54] hover:text-[#3D2314] hover:bg-[#DFD2C0]'
          }`}
          title="Close Modal"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {/* LEFT COLUMN: Architectural Imagery, Brand & Vision Statement (Inspired by Ref 2 & 3) */}
        <div className="relative hidden lg:flex lg:col-span-5 flex-col justify-between p-8 overflow-hidden">
          {/* High-Resolution Architectural Background */}
          <div className="absolute inset-0 z-0">
            <img
              src={isDark ? nightVillaImage : goldenVillaImage}
              alt="Luxury Architecture Render"
              className="w-full h-full object-cover transform scale-105 filter brightness-[0.70] contrast-[1.1]"
            />
            <div
              className={`absolute inset-0 ${
                isDark
                  ? 'bg-gradient-to-t from-[#141416] via-[#141416]/70 to-[#141416]/40'
                  : 'bg-gradient-to-t from-[#2A1810]/95 via-[#2A1810]/60 to-[#2A1810]/30'
              }`}
            />
          </div>

          {/* Top Brand Tag */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center text-[#D4AF37] shadow-lg">
                <Sparkles size={18} />
              </div>
              <div>
                <span className="font-serif text-lg font-bold tracking-tight text-white">
                  BuildMyHome 3D
                </span>
                <p className="text-[10px] text-[#E5D7C5] tracking-wide uppercase font-medium">
                  Architecture Studio
                </p>
              </div>
            </div>

            {/* Theme Toggle (Dark Luxury / Light Glass) */}
            <button
              onClick={() => setActiveTheme(isDark ? 'glass_light' : 'dark_luxury')}
              className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/40 hover:bg-black/60 border border-white/20 text-white/90 backdrop-blur-md transition-all cursor-pointer"
              title="Toggle Theme"
            >
              {isDark ? '🌙 Dark Luxury' : '☀️ Warm Light'}
            </button>
          </div>

          {/* Middle/Bottom Storytelling & Welcome Back Quote */}
          <div className="relative z-10 space-y-4 my-auto pt-16">
            <div className="space-y-1.5 text-left">
              <div className="w-1 h-7 bg-[#D4AF37] rounded-full mb-2 inline-block mr-2 align-middle" />
              <span className="text-2xl font-serif font-bold text-white leading-tight">
                Welcome Back
              </span>
              <p className="text-xs text-[#D8C9B9] font-normal leading-relaxed">
                Glad to see you again. Let's continue where you left off with your 3D floor plans and Vastu layouts.
              </p>
            </div>

            {/* Floating Luxury Quote Glass Card (Inspired by Ref 3) */}
            <div className="p-4 rounded-2xl bg-black/40 border border-white/15 backdrop-blur-md shadow-lg text-left space-y-1.5">
              <p className="text-xs font-serif font-medium text-white italic">
                "Because homes should feel like sanctuaries."
              </p>
              <p className="text-[10.5px] text-[#D8C9B9]">
                Plan, engineer, and visualize your custom dream villa with real-time daylight shaders.
              </p>
              <div className="flex gap-1.5 pt-1">
                <div className="w-6 h-1.5 rounded-full bg-[#D4AF37]" />
                <div className="w-2 h-1.5 rounded-full bg-white/40" />
                <div className="w-2 h-1.5 rounded-full bg-white/40" />
              </div>
            </div>
          </div>

          {/* Bottom Security Footer */}
          <div className="relative z-10 flex items-center justify-between text-[11px] text-[#B8A99A] pt-4 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#D4AF37]" />
              <span>Your data is secure with us</span>
            </span>
            <span className="text-[10px]">© 2026 BuildMyHome</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Luxury Login / Register Form (Inspired by Ref 2 & 3) */}
        <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
          {/* Header with Geometric Icon & Greeting */}
          <div className="text-center sm:text-left space-y-1 mb-5">
            {/* Monogram Emblem */}
            <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md transition-all ${
                  isDark
                    ? 'bg-[#22222A] border border-[#D4AF37]/50 text-[#D4AF37]'
                    : 'bg-[#EDE0D0] border border-[#6B4226]/30 text-[#6B4226]'
                }`}
              >
                <div className="relative">
                  <Building size={22} />
                  <Sparkles size={11} className="absolute -top-1 -right-1 text-[#D4AF37]" />
                </div>
              </div>
              <div className="text-left">
                <h2
                  className={`text-xl sm:text-2xl font-serif font-bold tracking-tight ${
                    isDark ? 'text-white' : 'text-[#3D2314]'
                  }`}
                >
                  {authMode === 'register'
                    ? 'Create Your Project Account'
                    : authMode === 'otp'
                    ? 'Instant Mobile OTP Login'
                    : 'Login'}
                </h2>
                <p className={`text-xs ${isDark ? 'text-[#8E8E9F]' : 'text-[#6B5E54]'}`}>
                  {authMode === 'register'
                    ? 'Start building and customizing your 3D home design'
                    : 'Login to your account to continue'}
                </p>
              </div>
            </div>

            {/* Role Switcher Pills */}
            <div
              className={`p-1 rounded-2xl flex gap-1 mt-3 border ${
                isDark ? 'bg-[#1C1C22] border-[#2A2A34]' : 'bg-[#EFE7DD] border-[#D9CDBF]'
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
                  onClick={() => handleRoleChange(r.id as UserRole)}
                  className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    role === r.id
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

          {/* Form Content */}
          {authMode === 'login' && (
            <form onSubmit={handleEmailPasswordSubmit} className="space-y-4">
              {/* Email Address Input */}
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
                    setForgotPasswordSent(true);
                    setTimeout(() => setForgotPasswordSent(false), 4000);
                  }}
                  className="font-semibold text-[#D4AF37] hover:underline cursor-pointer"
                >
                  {forgotPasswordSent ? 'Reset link sent to email!' : 'Forgot Password?'}
                </button>
              </div>

              {/* Login Button (Inspired by Golden CTA in Ref 2) */}
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-xl active:scale-[0.99] cursor-pointer bg-gradient-to-r from-[#E5B560] via-[#D4AF37] to-[#C49B2C] text-[#241708] hover:brightness-105"
              >
                <span>Login</span>
                <ArrowRight size={18} />
              </button>

              {/* Mode Toggle to OTP */}
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setAuthMode('otp')}
                  className={`text-xs font-semibold hover:underline cursor-pointer ${
                    isDark ? 'text-[#9B9BAF]' : 'text-[#6B5E54]'
                  }`}
                >
                  📱 Prefer signing in with Mobile OTP?
                </button>
              </div>
            </form>
          )}

          {/* OTP FORM */}
          {authMode === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="space-y-4">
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

              {/* OTP Digits */}
              <div className="space-y-2 text-center">
                <div className="text-xs text-[#8E8E9F]">
                  Enter verification code (Demo: <strong className="text-[#D4AF37]">582419</strong>)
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
                <span>Verify OTP &amp; Enter</span>
                <ArrowRight size={18} />
              </button>

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`text-xs font-semibold hover:underline cursor-pointer ${
                    isDark ? 'text-[#9B9BAF]' : 'text-[#6B5E54]'
                  }`}
                >
                  ← Back to Email &amp; Password Login
                </button>
              </div>
            </form>
          )}

          {/* REGISTER FORM */}
          {authMode === 'register' && (
            <form onSubmit={handleEmailPasswordSubmit} className="space-y-3.5 text-left">
              <div>
                <label
                  className={`block text-xs font-semibold uppercase ${
                    isDark ? 'text-[#A0A0B2]' : 'text-[#6B5E54]'
                  }`}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className={`w-full mt-1 px-4 py-2.5 rounded-2xl border text-sm outline-none ${
                    isDark
                      ? 'bg-[#1B1B22] border-[#2C2C38] text-white focus:border-[#D4AF37]'
                      : 'bg-white border-[#D5C8B8] text-[#3D2314] focus:border-[#543319]'
                  }`}
                />
              </div>

              <div>
                <label
                  className={`block text-xs font-semibold uppercase ${
                    isDark ? 'text-[#A0A0B2]' : 'text-[#6B5E54]'
                  }`}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full mt-1 px-4 py-2.5 rounded-2xl border text-sm outline-none ${
                    isDark
                      ? 'bg-[#1B1B22] border-[#2C2C38] text-white focus:border-[#D4AF37]'
                      : 'bg-white border-[#D5C8B8] text-[#3D2314] focus:border-[#543319]'
                  }`}
                />
              </div>

              <div>
                <label
                  className={`block text-xs font-semibold uppercase ${
                    isDark ? 'text-[#A0A0B2]' : 'text-[#6B5E54]'
                  }`}
                >
                  City &amp; State
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Bengaluru, Karnataka"
                  className={`w-full mt-1 px-4 py-2.5 rounded-2xl border text-sm outline-none ${
                    isDark
                      ? 'bg-[#1B1B22] border-[#2C2C38] text-white focus:border-[#D4AF37]'
                      : 'bg-white border-[#D5C8B8] text-[#3D2314] focus:border-[#543319]'
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg bg-gradient-to-r from-[#E5B560] via-[#D4AF37] to-[#C49B2C] text-[#241708] hover:brightness-105 cursor-pointer mt-2"
              >
                <span>Create Account &amp; Start 3D Studio</span>
                <ArrowRight size={16} />
              </button>

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`text-xs font-semibold hover:underline cursor-pointer ${
                    isDark ? 'text-[#9B9BAF]' : 'text-[#6B5E54]'
                  }`}
                >
                  Already have an account? Login
                </button>
              </div>
            </form>
          )}

          {/* Social Logins Divider (or continue with) */}
          <div className="mt-4 pt-3 border-t border-white/10">
            <div className="relative flex items-center justify-center mb-3">
              <span
                className={`text-[11px] uppercase tracking-wider px-3 font-semibold ${
                  isDark ? 'text-[#7D7D90] bg-[#141416]' : 'text-[#8C7D72] bg-[#FAF8F5]'
                }`}
              >
                or continue with
              </span>
            </div>

            {/* Social Icons (Google, Apple, GitHub) */}
            <div className="flex items-center justify-center gap-3">
              {/* Google */}
              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all hover:scale-105 shadow-xs cursor-pointer ${
                  isDark
                    ? 'bg-[#1C1C24] border-[#2E2E3C] hover:bg-[#282834]'
                    : 'bg-white border-[#D9CEC2] hover:bg-[#F9F6F0]'
                }`}
                title="Continue with Google"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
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
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all hover:scale-105 shadow-xs cursor-pointer ${
                  isDark
                    ? 'bg-[#1C1C24] border-[#2E2E3C] hover:bg-[#282834] text-white'
                    : 'bg-white border-[#D9CEC2] hover:bg-[#F9F6F0] text-[#111]'
                }`}
                title="Continue with Apple"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.06 1.71-.93 2.73 1.01.08 2.01-.48 2.63-1.23z" />
                </svg>
              </button>

              {/* GitHub */}
              <button
                type="button"
                onClick={() => handleSocialLogin('GitHub')}
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all hover:scale-105 shadow-xs cursor-pointer ${
                  isDark
                    ? 'bg-[#1C1C24] border-[#2E2E3C] hover:bg-[#282834] text-white'
                    : 'bg-white border-[#D9CEC2] hover:bg-[#F9F6F0] text-[#111]'
                }`}
                title="Continue with GitHub"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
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
                {authMode === 'register' ? 'Already registered?' : "Don't have an account?"}{' '}
              </span>
              <button
                type="button"
                onClick={() => setAuthMode(authMode === 'register' ? 'login' : 'register')}
                className="font-bold text-[#D4AF37] hover:underline cursor-pointer ml-1"
              >
                {authMode === 'register' ? 'Sign In' : 'Sign up'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
