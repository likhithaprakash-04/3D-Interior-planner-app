import React, { useState } from 'react';
import { ArchitectProfile, UserProfile } from '../types';
import { MOCK_ARCHITECTS } from '../data/mockData';
import { RoleBadge } from '../components/RoleBadge';
import { hasPermission } from '../utils/rbac';
import {
  HardHat,
  Star,
  Video,
  Phone,
  MessageSquare,
  Calendar,
  CheckCircle2,
  Award,
  Sparkles,
  X,
  Send,
  Camera,
  Mic,
  FileCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ArchitectBookingViewProps {
  user: UserProfile;
}

export const ArchitectBookingView: React.FC<ArchitectBookingViewProps> = ({ user }) => {
  const [selectedArchitect, setSelectedArchitect] = useState<ArchitectProfile>(MOCK_ARCHITECTS[0]);
  const [activeCallModal, setActiveCallModal] = useState<'video' | 'chat' | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>('Today, 4:00 PM');
  const [consultType, setConsultType] = useState<'Free 15-min Discovery' | 'Paid Detailed Design Review (₹999)' | 'Structural Feasibility Audit (₹2,499)'>('Free 15-min Discovery');

  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'architect'; text: string; time: string }[]>([
    {
      sender: 'architect',
      text: `Hello ${user.name}! I have reviewed your East-facing 3 BHK plan. The double-height living room and North-East pooja layout look well-balanced. Would you like to review the staircase structural beam placement?`,
      time: '10:30 AM',
    },
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    setChatMessages((prev) => [
      ...prev,
      { sender: 'user', text: chatInput, time: 'Just now' },
    ]);
    setChatInput('');

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'architect',
          text: `Thanks for the input! I am marking this alteration on the CAD drawing layer. I will upload the revised section in 3D Studio shortly.`,
          time: 'Just now',
        },
      ]);
    }, 1000);
  };

  const handleConfirmBooking = () => {
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#6B4226', '#C5A059', '#E9B08C'],
    });
    alert(`Consultation booked with ${selectedArchitect.name} for ${selectedSlot} (${consultType})! Video link sent to SMS & WhatsApp.`);
  };

  const currentRole = user?.role || 'customer';
  const isArchitectRole = currentRole === 'architect' || currentRole === 'admin';

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
            <HardHat size={14} />
            <span>Council of Architecture (CoA) Registered Professionals</span>
          </div>
          <h1 className="text-2xl font-bold text-[#502C12] font-display">
            Architect & Structural Consultant Hub
          </h1>
          <p className="text-xs text-[#83746C] mt-0.5">
            Connect 1-on-1 with verified residential architects via live video with 3D screen share, voice, or chat.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RoleBadge role={currentRole} size="md" />
        </div>
      </div>

      {/* Architect Role Specialized Lead CRM Banner (if isArchitectRole) */}
      {isArchitectRole && (
        <div className="p-5 rounded-3xl bg-[#502C12] text-white shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFE088] text-[#502C12] uppercase">
              Partner Architect Portal
            </span>
            <h3 className="font-bold text-lg mt-1 text-white">CoA Architect Lead CRM Dashboard</h3>
            <p className="text-xs text-[#E9B08C]">You have 4 active client blueprint revisions and 2 video calls scheduled today.</p>
          </div>
          <button
            onClick={() => alert('Opening Architect Studio CAD Exporter...')}
            className="px-4 py-2 bg-[#FFE088] text-[#502C12] text-xs font-bold rounded-xl shadow-md cursor-pointer hover:bg-white transition-colors"
          >
            Open Client Drawings
          </button>
        </div>
      )}

      {/* Main Grid: Architects List (Left) + Booking & Consultation Panel (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Architect Cards */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-base text-[#502C12] font-display">
            Verified Council of Architecture Experts
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MOCK_ARCHITECTS.map((arch) => {
              const isSelected = selectedArchitect.id === arch.id;
              return (
                <div
                  key={arch.id}
                  onClick={() => setSelectedArchitect(arch)}
                  className={`bg-white rounded-3xl p-5 border-2 cursor-pointer transition-all shadow-xs flex flex-col justify-between space-y-4 ${
                    isSelected
                      ? 'border-[#502C12] ring-2 ring-[#502C12]/20 scale-101'
                      : 'border-[#E7E2D9] hover:border-[#805533]'
                  }`}
                >
                  <div className="flex gap-3 items-start">
                    <img
                      src={arch.avatarUrl}
                      alt={arch.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-[#D5C3B9] shadow-2xs"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-[#502C12] truncate">{arch.name}</h4>
                        <span className="flex items-center gap-0.5 text-xs font-bold text-[#735C00] bg-[#FFE088]/40 px-1.5 py-0.5 rounded-md">
                          <Star size={11} className="fill-[#C5A059] text-[#C5A059]" /> {arch.rating}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#83746C] font-mono">{arch.coaNumber}</p>
                      <p className="text-xs font-semibold text-[#805533] mt-0.5">{arch.specialisation}</p>
                      <p className="text-[11px] text-[#83746C]">{arch.experienceYears} Years Exp • {arch.completedProjects}+ Villas Built</p>
                    </div>
                  </div>

                  {/* Portfolio Thumbs */}
                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#E7E2D9]">
                    {arch.portfolioImages.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt="Portfolio project"
                        className="h-16 w-full object-cover rounded-xl"
                      />
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedArchitect(arch);
                        setActiveCallModal('video');
                      }}
                      className="flex-1 py-2 bg-[#502C12] hover:bg-[#6B4226] text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Video size={14} /> Video Call
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedArchitect(arch);
                        setActiveCallModal('chat');
                      }}
                      className="p-2 bg-[#F5EFE6] hover:bg-[#EDE0D0] text-[#502C12] rounded-xl text-xs font-bold transition-colors"
                      title="Open Chat"
                    >
                      <MessageSquare size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Schedule Consultation Booking Widget */}
        <div className="bg-[#F9F3EA] rounded-3xl p-6 border border-[#D5C3B9] shadow-xs space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-[#E7E2D9]">
              <img
                src={selectedArchitect.avatarUrl}
                alt={selectedArchitect.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-xs"
              />
              <div>
                <h3 className="font-bold text-sm text-[#502C12]">{selectedArchitect.name}</h3>
                <p className="text-[11px] text-[#805533]">{selectedArchitect.specialisation}</p>
                <span className="text-[10px] text-[#83746C] font-mono">{selectedArchitect.coaNumber}</span>
              </div>
            </div>

            {/* Consultation Tier */}
            <div>
              <label className="block text-xs font-bold text-[#4A3121] mb-1.5">Consultation Package</label>
              <div className="space-y-1.5">
                {[
                  { id: 'Free 15-min Discovery', cost: 'Free', desc: 'Initial plot fit & Vastu discussion' },
                  { id: 'Paid Detailed Design Review (₹999)', cost: '₹999', desc: '60-min live 3D screen share & structural review' },
                  { id: 'Structural Feasibility Audit (₹2,499)', cost: '₹2,499', desc: 'Complete CAD drawing markup & municipal check' },
                ].map((tier) => (
                  <div
                    key={tier.id}
                    onClick={() => setConsultType(tier.id as any)}
                    className={`p-3 rounded-2xl border cursor-pointer text-xs transition-all ${
                      consultType === tier.id
                        ? 'bg-white border-[#502C12] shadow-sm'
                        : 'bg-white/60 border-[#D5C3B9] hover:bg-white'
                    }`}
                  >
                    <div className="flex justify-between font-bold text-[#502C12]">
                      <span>{tier.id.split('(')[0]}</span>
                      <span className="text-[#6B4226]">{tier.cost}</span>
                    </div>
                    <p className="text-[10px] text-[#83746C] mt-0.5">{tier.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Time Slot Picker */}
            <div>
              <label className="block text-xs font-bold text-[#4A3121] mb-1.5">Select Available Slot</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'Today, 4:00 PM',
                  'Today, 6:30 PM',
                  'Tomorrow, 11:00 AM',
                  'Tomorrow, 3:00 PM',
                ].map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                      selectedSlot === slot
                        ? 'bg-[#502C12] text-white border-[#502C12]'
                        : 'bg-white text-[#4A3121] border-[#D5C3B9]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleConfirmBooking}
            className="w-full py-3.5 bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs rounded-2xl shadow-lg transition-colors flex items-center justify-center gap-2"
          >
            <Calendar size={16} className="text-[#FFE088]" />
            Confirm 1-on-1 Consultation
          </button>
        </div>
      </div>

      {/* Video Call Modal Simulation */}
      {activeCallModal === 'video' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#1D1B16] border border-[#502C12] w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col">
            <div className="p-4 bg-[#502C12] flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Video size={18} className="text-[#FFE088]" />
                <span className="font-bold text-sm">Live 3D Video Consultation with {selectedArchitect.name}</span>
              </div>
              <button
                onClick={() => setActiveCallModal(null)}
                className="p-1 rounded-full hover:bg-white/20"
              >
                <X size={18} />
              </button>
            </div>

            {/* Video Canvas */}
            <div className="relative aspect-video bg-black/60 flex items-center justify-center overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbP3fqHij1I7vX0zXYbDAuIxDftaHSJ1v96ZBUJOmzJ3MAN_K0ZTyYzCYht2AuXgtqSsrixU82zkhYmLIHkl8S16dBcrtspxwvHLNionlfz4wstjrjCp1q1FtucGegtU5upMSwJGcMV5G2TTj8s5-7QjpjX3HFUK8wGT0EsDSP7PiKPEUjKP4gcclrcZ2UEEVKt3j4rSPyaX3vsdDv26V9PdA7feyF6zCsccCyg4E5tusa5dpjzvBN1CsHUah8iF9rN8"
                alt="3D Screen Share"
                className="w-full h-full object-cover opacity-75"
              />

              {/* Architect PiP */}
              <div className="absolute top-4 right-4 w-32 h-24 rounded-2xl overflow-hidden border-2 border-white/80 shadow-2xl">
                <img
                  src={selectedArchitect.avatarUrl}
                  alt={selectedArchitect.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1 left-2 text-[9px] font-bold bg-black/60 px-1 rounded-xs">
                  {selectedArchitect.name.split(' ')[0]} (Live)
                </span>
              </div>

              <div className="absolute bottom-4 left-4 glass-panel px-3 py-1.5 rounded-xl text-xs font-bold text-[#502C12] bg-white/90">
                🔴 Screen Sharing: 3D House Model
              </div>
            </div>

            {/* Call Controls */}
            <div className="p-4 bg-[#2C211A] flex items-center justify-center gap-4">
              <button className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center">
                <Mic size={18} />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center">
                <Camera size={18} />
              </button>
              <button
                onClick={() => setActiveCallModal(null)}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-full font-bold text-xs"
              >
                End Call
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {activeCallModal === 'chat' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FFF9EF] border border-[#D5C3B9] w-full max-w-md h-[500px] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-4 bg-[#502C12] text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <img src={selectedArchitect.avatarUrl} alt="" className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-xs">{selectedArchitect.name}</h4>
                  <p className="text-[10px] text-[#FFE088]">Online • Licensed Architect</p>
                </div>
              </div>
              <button onClick={() => setActiveCallModal(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-xs ${
                      msg.sender === 'user'
                        ? 'bg-[#502C12] text-white rounded-tr-xs'
                        : 'bg-white border text-[#4A3121] rounded-tl-xs shadow-2xs'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className="text-[9px] opacity-70 block text-right mt-1">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="p-3 bg-[#F5EFE6] border-t border-[#E7E2D9] flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your design query..."
                className="flex-1 px-3 py-2 bg-white rounded-full text-xs border border-[#D5C3B9] focus:outline-none"
              />
              <button type="submit" className="w-8 h-8 rounded-full bg-[#502C12] text-white flex items-center justify-center">
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
