import React, { useState } from 'react';
import { UserProfile, CustomisationTicket, ActiveTab } from '../types';
import { MOCK_CUSTOMISATION_TICKETS } from '../data/mockData';
import { RoleBadge } from '../components/RoleBadge';
import { hasPermission } from '../utils/rbac';
import {
  Edit3,
  ShieldCheck,
  Upload,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Send,
  Sparkles,
  Check,
  RefreshCw,
  HardHat,
  Award,
  PenTool,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CustomisationRequestsViewProps {
  user: UserProfile;
  currentCost: number;
  onNavigate?: (tab: ActiveTab) => void;
}

export const CustomisationRequestsView: React.FC<CustomisationRequestsViewProps> = ({
  user,
  currentCost,
  onNavigate,
}) => {
  const [tickets, setTickets] = useState<CustomisationTicket[]>(MOCK_CUSTOMISATION_TICKETS);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [roomCategory, setRoomCategory] = useState('Pooja Room');
  const [panNumber, setPanNumber] = useState('ABCDE1234F');
  const [isPanVerified, setIsPanVerified] = useState(true);

  const currentRole = user?.role || 'customer';
  const canApproveTickets = hasPermission(currentRole, 'approve_customisation_tickets');
  const canSubmitTickets = hasPermission(currentRole, 'submit_customisation_ticket');

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newTicket: CustomisationTicket = {
      id: `tick-${Date.now()}`,
      title,
      description,
      status: 'under-review',
      createdAt: 'Just now',
      assignedArchitect: 'Ar. Rohan Deshmukh (COA #CA/2018/98421)',
    };

    setTickets([newTicket, ...tickets]);
    setTitle('');
    setDescription('');
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#6B4226', '#C5A059'],
    });
  };

  const handleUpdateTicketStatus = (ticketId: string, newStatus: 'approved' | 'blueprint-revised' | 'under-review') => {
    setTickets(prev =>
      prev.map(t => (t.id === ticketId ? { ...t, status: newStatus } : t))
    );
    if (newStatus === 'approved') {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.5 },
        colors: ['#10B981', '#D4AF37'],
      });
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
            <Edit3 size={14} />
            <span>Architectural Change Requests & Regulatory Compliance</span>
          </div>
          <h1 className="text-2xl font-bold text-[#502C12] font-display">
            Customisation Tickets & Blueprint Approvals
          </h1>
          <p className="text-xs text-[#83746C] mt-0.5">
            Submit room layout modifications directly to certified architects with full revision tracking and tax compliance.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <RoleBadge role={currentRole} size="md" />
        </div>
      </div>

      {/* Architect Review Mode Active Ribbon */}
      {canApproveTickets && (
        <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <HardHat size={16} />
            </div>
            <div>
              <p className="font-bold text-xs text-indigo-950">Architectural Review Authority Enabled</p>
              <p className="text-[11px] text-indigo-700">
                You can directly approve changes, stamp CAD revisions, or mark blueprints as updated.
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 bg-white text-indigo-800 font-bold text-xs rounded-full border border-indigo-300 shrink-0">
            COA Certified Sign-Off
          </span>
        </div>
      )}

      {/* PAN Compliance Card for High-Value Orders */}
      <div className="p-5 bg-gradient-to-r from-[#FFF9EF] to-[#F5EFE6] rounded-3xl border border-[#C5A059]/40 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#502C12] text-[#FFE088] flex items-center justify-center shrink-0">
            <ShieldCheck size={22} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-[#502C12]">Mandatory Indian Tax Compliance (Rule 114B)</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                PAN Verified ✓
              </span>
            </div>
            <p className="text-xs text-[#83746C] mt-0.5">
              PAN/GSTIN is verified for high-value construction contracts exceeding ₹2,00,000 for IT deduction & GST invoices.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-[#D5C3B9]">
          <span className="text-xs text-[#83746C]">PAN:</span>
          <input
            type="text"
            value={panNumber}
            onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
            maxLength={10}
            className="font-bold text-xs text-[#502C12] tracking-wider uppercase focus:outline-none w-28"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Submit New Request Form (Left) */}
        <div className="bg-white rounded-3xl p-6 border border-[#E7E2D9] shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Edit3 size={18} className="text-[#805533]" />
            <h3 className="font-bold text-base text-[#502C12] font-display">
              Raise Change Request
            </h3>
          </div>

          <form onSubmit={handleSubmitTicket} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-[#4A3121] mb-1">Target Space / Room</label>
              <select
                value={roomCategory}
                onChange={(e) => setRoomCategory(e.target.value)}
                className="w-full px-3 py-2 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#805533] focus:outline-none"
              >
                <option value="Pooja Room">Pooja Room (Ishan Zone)</option>
                <option value="Master Bedroom">Master Bedroom (Nairuthi Zone)</option>
                <option value="Modular Kitchen">Modular Kitchen (Agni Zone)</option>
                <option value="Living Room">Living Room & Double Height Foyer</option>
                <option value="Parking & Ramp">Basement Parking & EV Stall</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A3121] mb-1">Change Summary Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Extend Pooja marble niche by 1.5 ft"
                className="w-full px-3 py-2 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#805533] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A3121] mb-1">Detailed Technical Specifications</label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain the required dimension changes, door positions, or wall removal..."
                className="w-full px-3 py-2 bg-[#F9F3EA] border border-[#D5C3B9] rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#805533] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('sketch')}
                className="border border-[#6B4226] rounded-xl p-3 text-center bg-[#F9F3EA] hover:bg-[#F0EAE1] cursor-pointer transition-colors flex flex-col items-center justify-center gap-1"
              >
                <PenTool size={16} className="text-[#6B4226]" />
                <span className="text-[11px] text-[#805533] font-bold">Draw in Sketchpad</span>
              </button>

              <div className="border border-dashed border-[#D5C3B9] rounded-xl p-3 text-center bg-[#F9F3EA] cursor-pointer hover:border-[#6B4226] flex flex-col items-center justify-center gap-1">
                <Upload size={16} className="text-[#6B4226]" />
                <span className="text-[11px] text-[#805533] font-semibold">Upload Photo/PDF</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send size={14} /> Submit Ticket to Architect
            </button>
          </form>
        </div>

        {/* Existing Tickets Timeline (Right) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#E7E2D9] shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-[#502C12] font-display">
              Active Customisation Tickets ({tickets.length})
            </h3>
            <span className="text-xs text-[#805533] font-semibold">24hr Turnaround SLA</span>
          </div>

          <div className="space-y-3">
            {tickets.map((t) => (
              <div
                key={t.id}
                className="p-4 bg-[#F9F3EA] rounded-2xl border border-[#D5C3B9] space-y-3 hover:border-[#6B4226] transition-all"
              >
                <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-[#502C12]">{t.title}</h4>
                      {t.status === 'approved' && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                          <Award size={11} /> COA Stamped
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#83746C]">Submitted {t.createdAt} • Assigned: {t.assignedArchitect}</span>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 w-fit ${
                      t.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : t.status === 'blueprint-revised'
                        ? 'bg-sky-100 text-sky-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {t.status === 'approved'
                      ? '✓ Approved & Applied'
                      : t.status === 'blueprint-revised'
                      ? '🔄 Blueprint Revised'
                      : '⏳ Under Review'}
                  </span>
                </div>

                <p className="text-xs text-[#4A3121] leading-relaxed">{t.description}</p>

                {/* Role-Specific Action Bar for Architects & Admins */}
                {canApproveTickets && (
                  <div className="pt-2 border-t border-[#D9C5B2] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-indigo-900 flex items-center gap-1">
                      <HardHat size={12} /> Architect Sign-Off Controls:
                    </span>

                    <div className="flex items-center gap-2">
                      {t.status !== 'approved' && (
                        <button
                          onClick={() => handleUpdateTicketStatus(t.id, 'approved')}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Check size={12} /> Approve & Stamp CAD
                        </button>
                      )}

                      {t.status !== 'blueprint-revised' && (
                        <button
                          onClick={() => handleUpdateTicketStatus(t.id, 'blueprint-revised')}
                          className="px-2.5 py-1 bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw size={12} /> Mark CAD Revised
                        </button>
                      )}

                      {t.status !== 'under-review' && (
                        <button
                          onClick={() => handleUpdateTicketStatus(t.id, 'under-review')}
                          className="px-2.5 py-1 bg-[#D9C5B2] hover:bg-[#C5B09A] text-[#4A3121] text-[11px] font-bold rounded-lg transition-colors cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
