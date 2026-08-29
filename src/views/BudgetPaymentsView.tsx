import React, { useState } from 'react';
import { UserProfile, PaymentMilestone, ActiveTab } from '../types';
import { MOCK_PAYMENT_MILESTONES } from '../data/mockData';
import {
  Wallet,
  CheckCircle2,
  Clock,
  Download,
  ShieldCheck,
  CreditCard,
  Building2,
  Smartphone,
  ArrowRight,
  TrendingUp,
  FileText,
  AlertCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface BudgetPaymentsViewProps {
  user: UserProfile;
  currentCost: number;
  onNavigate: (tab: ActiveTab) => void;
}

export const BudgetPaymentsView: React.FC<BudgetPaymentsViewProps> = ({
  user,
  currentCost,
  onNavigate,
}) => {
  const [milestones, setMilestones] = useState<PaymentMilestone[]>(MOCK_PAYMENT_MILESTONES);
  const [selectedMilestone, setSelectedMilestone] = useState<PaymentMilestone | null>(null);
  const [paymentMode, setPaymentMode] = useState<'upi' | 'card' | 'netbanking' | 'loan'>('upi');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const totalPaid = milestones
    .filter((m) => m.status === 'completed')
    .reduce((sum, m) => sum + m.amount, 0);

  const nextDue = milestones.find((m) => m.status === 'due');

  const handlePayMilestone = (m: PaymentMilestone) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setMilestones((prev) =>
        prev.map((item) => (item.id === m.id ? { ...item, status: 'completed' as const } : item))
      );
      setSelectedMilestone(null);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#6B4226', '#C5A059', '#2E7D32'],
      });
      alert(`Milestone "${m.title}" released from Escrow to Contractor!`);
    }, 1500);
  };

  const handleDownloadBOQ = () => {
    const content = `BUILDMYHOME 3D - DETAILED BILL OF QUANTITIES (BOQ)\nClient: ${user.name}\nCity: ${user.city}\nTotal Construction Cost: ₹${currentCost.toLocaleString('en-IN')}\n\n1. Civil Structural Works (45%): ₹${(currentCost * 0.45).toLocaleString('en-IN')}\n2. Interior & Joinery Finishes (30%): ₹${(currentCost * 0.3).toLocaleString('en-IN')}\n3. Plumbing & Electrical MEP (15%): ₹${(currentCost * 0.15).toLocaleString('en-IN')}\n4. Municipal Sanctions & Approvals (10%): ₹${(currentCost * 0.1).toLocaleString('en-IN')}\n\nEscrow Account Verified: ICICI Construction Trust\nStatus: Active`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BuildMyHome_BOQ_${user.name.replace(/\s+/g, '_')}.txt`;
    a.click();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
            <ShieldCheck size={14} />
            <span>Escrow-Protected Milestone Construction Tracker</span>
          </div>
          <h1 className="text-2xl font-bold text-[#502C12] font-display">
            Budget, BOQ & Milestone Payments
          </h1>
          <p className="text-xs text-[#83746C] mt-0.5">
            Funds remain safely locked in escrow and are released only after on-site QA verification sign-off.
          </p>
        </div>

        <button
          onClick={handleDownloadBOQ}
          className="px-4 py-2.5 rounded-full bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2"
        >
          <Download size={15} /> Download Itemized BOQ PDF
        </button>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Cost */}
        <div className="p-5 rounded-3xl bg-white border border-[#E7E2D9] shadow-xs">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-[#83746C]">Total Project Budget</span>
            <div className="w-8 h-8 rounded-full bg-[#FFE088]/40 text-[#735C00] flex items-center justify-center">
              <Wallet size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-[#502C12]">
            ₹{(currentCost / 100000).toFixed(2)} Lakh
          </div>
          <p className="text-[11px] text-[#805533] mt-1">Locked in All-Inclusive Contract</p>
        </div>

        {/* Amount Released */}
        <div className="p-5 rounded-3xl bg-white border border-[#E7E2D9] shadow-xs">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-[#83746C]">Escrow Released (Paid)</span>
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <CheckCircle2 size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-emerald-800">
            ₹{(totalPaid / 100000).toFixed(2)} Lakh
          </div>
          <p className="text-[11px] text-emerald-700 mt-1">
            {((totalPaid / currentCost) * 100).toFixed(0)}% Work Verified & Released
          </p>
        </div>

        {/* Next Due */}
        <div className="p-5 rounded-3xl bg-white border border-[#E7E2D9] shadow-xs">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-[#83746C]">Next Milestone Due</span>
            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center">
              <Clock size={16} />
            </div>
          </div>
          <div className="text-2xl font-bold text-amber-800">
            {nextDue ? `₹${(nextDue.amount / 100000).toFixed(2)}L` : 'All Paid'}
          </div>
          <p className="text-[11px] text-amber-700 mt-1">
            {nextDue ? nextDue.title : 'Project fully completed'}
          </p>
        </div>
      </div>

      {/* Split: BOQ Category Breakdown (Left) + Milestones Tracker (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: 4-Pillar BOQ Breakdown */}
        <div className="bg-white rounded-3xl p-6 border border-[#E7E2D9] shadow-xs space-y-4">
          <h3 className="font-bold text-base text-[#502C12] font-display">
            Bill of Quantities (BOQ) Split
          </h3>
          <p className="text-xs text-[#83746C]">
            Civil structure to interior finish budget allocation based on Indian construction norms.
          </p>

          <div className="space-y-3 pt-2">
            {[
              { label: 'Civil Structural Works', pct: 45, val: currentCost * 0.45, color: 'bg-[#502C12]' },
              { label: 'Interior, Carpentry & Joinery', pct: 30, val: currentCost * 0.3, color: 'bg-[#805533]' },
              { label: 'Plumbing & Electrical MEP', pct: 15, val: currentCost * 0.15, color: 'bg-[#C5A059]' },
              { label: 'Sanctions, Architect & Fees', pct: 10, val: currentCost * 0.1, color: 'bg-[#E9B08C]' },
            ].map((cat) => (
              <div key={cat.label} className="p-3 bg-[#F9F3EA] rounded-2xl border border-[#D5C3B9]/60">
                <div className="flex justify-between items-center text-xs font-bold mb-1">
                  <span className="text-[#4A3121]">{cat.label}</span>
                  <span className="text-[#502C12]">₹{(cat.val / 100000).toFixed(1)}L ({cat.pct}%)</span>
                </div>
                <div className="w-full h-2 bg-[#E7E2D9] rounded-full overflow-hidden">
                  <div className={`h-full ${cat.color}`} style={{ width: `${cat.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-[#FFF9EF] rounded-2xl border border-[#C5A059]/40 text-xs text-[#735C00] space-y-1 mt-4">
            <div className="flex items-center gap-1.5 font-bold">
              <ShieldCheck size={16} className="text-[#C5A059]" />
              <span>100% Price Lock Guarantee</span>
            </div>
            <p className="text-[11px] text-[#4A3121] leading-relaxed">
              No price escalations during construction. Steel and cement inflation is covered by our partner builder network.
            </p>
          </div>
        </div>

        {/* Right: 7-Stage Milestone Release Timeline */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#E7E2D9] shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-[#502C12] font-display">
              7-Stage Milestone Escrow Release
            </h3>
            <span className="text-xs text-[#805533] font-semibold">Stage-by-stage Verification</span>
          </div>

          <div className="space-y-3">
            {milestones.map((m, idx) => (
              <div
                key={m.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 ${
                  m.status === 'completed'
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : m.status === 'due'
                    ? 'bg-[#FFF9EF] border-2 border-[#502C12] shadow-sm'
                    : 'bg-[#F9F3EA] border-[#D5C3B9] opacity-75'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                      m.status === 'completed'
                        ? 'bg-emerald-600 text-white'
                        : m.status === 'due'
                        ? 'bg-[#502C12] text-white'
                        : 'bg-[#D5C3B9] text-[#83746C]'
                    }`}
                  >
                    {m.status === 'completed' ? '✓' : idx + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs sm:text-sm font-bold text-[#4A3121]">{m.title}</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border text-[#805533]">
                        {m.percentage}%
                      </span>
                    </div>
                    <p className="text-[11px] text-[#83746C] mt-0.5">{m.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="text-right">
                    <div className="text-sm font-bold text-[#502C12]">
                      ₹{(m.amount / 100000).toFixed(2)}L
                    </div>
                    <div className="text-[10px] text-[#83746C]">
                      {m.status === 'completed' ? 'Released' : m.status === 'due' ? 'Inspection Passed' : 'Upcoming'}
                    </div>
                  </div>

                  {m.status === 'due' && (
                    <button
                      onClick={() => setSelectedMilestone(m)}
                      className="px-4 py-2 bg-[#502C12] hover:bg-[#6B4226] text-white text-xs font-bold rounded-xl shadow-md transition-colors"
                    >
                      Release Escrow
                    </button>
                  )}

                  {m.status === 'completed' && (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-lg">
                      Paid ✓
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Release Checkout Modal */}
      {selectedMilestone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FFF9EF] border border-[#D5C3B9] w-full max-w-md rounded-3xl shadow-2xl overflow-hidden p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#E7E2D9]">
              <div className="flex items-center gap-2">
                <ShieldCheck size={22} className="text-[#502C12]" />
                <h3 className="font-bold text-base text-[#502C12]">Release Milestone Payment</h3>
              </div>
              <button
                onClick={() => setSelectedMilestone(null)}
                className="text-xs font-bold text-[#83746C] hover:text-[#502C12]"
              >
                Cancel
              </button>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#E7E2D9] space-y-1">
              <span className="text-xs text-[#83746C]">{selectedMilestone.title}</span>
              <div className="text-2xl font-bold text-[#502C12]">
                ₹{selectedMilestone.amount.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-emerald-700 font-semibold">
                ✓ On-site structural engineer certificate verified.
              </p>
            </div>

            {/* Payment Method Tabs */}
            <div>
              <label className="block text-xs font-bold text-[#4A3121] mb-2">Select Payment Source</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'upi', label: 'UPI (GPay / PhonePe)' },
                  { id: 'netbanking', label: 'NEFT / RTGS NetBanking' },
                  { id: 'card', label: 'Credit / Debit Card' },
                  { id: 'loan', label: 'HDFC / SBI Home Loan' },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setPaymentMode(mode.id as any)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left ${
                      paymentMode === mode.id
                        ? 'bg-[#502C12] text-white border-[#502C12]'
                        : 'bg-white text-[#4A3121] border-[#D5C3B9]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => handlePayMilestone(selectedMilestone)}
              disabled={isProcessing}
              className="w-full py-3.5 bg-[#502C12] hover:bg-[#6B4226] disabled:opacity-60 text-white font-bold text-xs rounded-2xl shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              {isProcessing ? 'Authorizing Secure Payment...' : 'Authorize Escrow Release (₹' + selectedMilestone.amount.toLocaleString('en-IN') + ')'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
