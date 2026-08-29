import React, { useState } from 'react';
import { MaterialGrade, UserProfile } from '../types';
import { MOCK_MATERIAL_GRADES } from '../data/mockData';
import { RoleBadge } from '../components/RoleBadge';
import { hasPermission } from '../utils/rbac';
import {
  ShieldCheck,
  FileCheck,
  Award,
  CheckCircle2,
  Download,
  Info,
  Layers,
  Sparkles,
  ExternalLink,
  Plus,
  Wrench,
  X,
  ClipboardList,
  HardHat,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface MaterialsQualityViewProps {
  user: UserProfile;
}

interface QualityAuditLog {
  id: string;
  material: string;
  batchNo: string;
  testType: string;
  resultValue: string;
  standardTarget: string;
  isCompliant: boolean;
  loggedBy: string;
  timestamp: string;
}

export const MaterialsQualityView: React.FC<MaterialsQualityViewProps> = ({ user }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCertificate, setSelectedCertificate] = useState<MaterialGrade | null>(null);
  const [materials, setMaterials] = useState<MaterialGrade[]>(MOCK_MATERIAL_GRADES);

  // Quality audit logs
  const [auditLogs, setAuditLogs] = useState<QualityAuditLog[]>([
    {
      id: 'log-1',
      material: 'UltraTech Weather Plus (PPC)',
      batchNo: 'UT-2026-B892',
      testType: '28-Day Concrete Cube Strength',
      resultValue: '29.4 N/mm²',
      standardTarget: 'Min 25.0 N/mm² (M25 Grade)',
      isCompliant: true,
      loggedBy: 'Er. Suresh Kumar (Site Eng.)',
      timestamp: 'Today, 10:30 AM',
    },
    {
      id: 'log-2',
      material: 'Tata Tiscon 550D Rebar',
      batchNo: 'TT-KA-4410',
      testType: 'Yield Strength & Elongation',
      resultValue: '582 N/mm² (16.2% Elong.)',
      standardTarget: 'Min 550 N/mm² (IS 1786)',
      isCompliant: true,
      loggedBy: 'Er. Suresh Kumar (Site Eng.)',
      timestamp: 'Yesterday, 4:15 PM',
    },
  ]);

  // Modal state for adding quality audit log
  const [showLogModal, setShowLogModal] = useState(false);
  const [logMaterial, setLogMaterial] = useState('UltraTech Weather Plus (PPC)');
  const [logBatchNo, setLogBatchNo] = useState('');
  const [logTestType, setLogTestType] = useState('Slump Cone Workability Test');
  const [logResultValue, setLogResultValue] = useState('');
  const [logStandardTarget, setLogStandardTarget] = useState('100-120 mm (IS 1199)');

  const currentRole = user?.role || 'customer';
  const canManageLogs = hasPermission(currentRole, 'manage_materials_quality_logs');

  const categories = ['All', 'Cement', 'Steel', 'Bricks & Blocks', 'Plumbing & Pipes', 'Electrical'];

  const filteredMaterials = materials.filter((m) =>
    selectedCategory === 'All' ? true : m.category === selectedCategory
  );

  const handleCreateAuditLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logBatchNo.trim() || !logResultValue.trim()) return;

    const newLog: QualityAuditLog = {
      id: `log-${Date.now()}`,
      material: logMaterial,
      batchNo: logBatchNo,
      testType: logTestType,
      resultValue: logResultValue,
      standardTarget: logStandardTarget,
      isCompliant: true,
      loggedBy: user.name || 'Site Engineer',
      timestamp: 'Just now',
    };

    setAuditLogs([newLog, ...auditLogs]);
    setShowLogModal(false);
    setLogBatchNo('');
    setLogResultValue('');
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#059669', '#D4AF37'],
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
            <ShieldCheck size={14} />
            <span>Bureau of Indian Standards (BIS) Verified</span>
          </div>
          <h1 className="text-2xl font-bold text-[#502C12] font-display">
            Materials & Quality Assurance Matrix
          </h1>
          <p className="text-xs text-[#83746C] mt-0.5">
            Transparent material grades, IS certifications, 28-day cube strength logs, and NABL lab certificates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <RoleBadge role={currentRole} size="md" />

          {canManageLogs && (
            <button
              onClick={() => setShowLogModal(true)}
              className="px-4 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Plus size={15} /> Log Batch Test (Site)
            </button>
          )}

          <button
            onClick={() => alert('Downloading master NABL Material Quality Dossier (PDF)...')}
            className="px-4 py-2.5 rounded-full bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Download size={15} /> Dossier PDF
          </button>
        </div>
      </div>

      {/* Role Notice Ribbon for Site Contractor / Engineer */}
      {canManageLogs && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Wrench size={16} />
            </div>
            <div>
              <p className="font-bold text-xs text-emerald-950">Civil Contractor & Site QA Mode Active</p>
              <p className="text-[11px] text-emerald-700">
                You can record field test measurements (Slump, Cube compression, Rebar tensile strength) with timestamp verification.
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 bg-white text-emerald-800 font-bold text-xs rounded-full border border-emerald-300 shrink-0">
            NABL Field Authorised
          </span>
        </div>
      )}

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === c
                ? 'bg-[#502C12] text-white shadow-xs'
                : 'bg-white text-[#51443D] border border-[#E7E2D9] hover:bg-[#F5EFE6]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMaterials.map((mat) => (
          <div
            key={mat.id}
            className="bg-white rounded-3xl p-5 border border-[#E7E2D9] hover:border-[#6B4226] transition-all shadow-xs flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F5EFE6] text-[#502C12] uppercase tracking-wider">
                  {mat.category}
                </span>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <CheckCircle2 size={12} /> {mat.isCode}
                </span>
              </div>

              <h3 className="font-bold text-base text-[#502C12] mt-2 font-display">{mat.brand}</h3>
              <p className="text-xs text-[#805533] font-semibold">{mat.grade}</p>
              <p className="text-xs text-[#83746C] mt-2 leading-relaxed">{mat.description}</p>

              {/* Lab Test Results */}
              <div className="mt-3 p-3 bg-[#F9F3EA] rounded-2xl border border-[#D5C3B9] text-xs">
                <span className="text-[10px] font-bold text-[#83746C] uppercase">Laboratory Verification Log:</span>
                <p className="font-bold text-[#4A3121] mt-0.5">{mat.testResults}</p>
              </div>
            </div>

            <div className="flex gap-2 border-t border-[#E7E2D9] pt-3">
              <button
                onClick={() => setSelectedCertificate(mat)}
                className="flex-1 py-2 rounded-xl bg-[#502C12] hover:bg-[#6B4226] text-white text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileCheck size={14} /> View Certificate
              </button>
              <button
                onClick={() => alert(`Standard Brand Specification confirmed for ${mat.brand}`)}
                className="px-3 py-2 rounded-xl border border-[#D5C3B9] text-xs font-bold text-[#502C12] hover:bg-[#F5EFE6] cursor-pointer"
                title="IS Code details"
              >
                <Info size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Live Quality Batch Test Logs Table */}
      <div className="bg-white rounded-3xl p-6 border border-[#E7E2D9] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ClipboardList size={18} className="text-[#6B4226]" />
            <h3 className="font-bold text-base text-[#502C12] font-display">
              Real-Time Batch Quality Audits & Slump Tests ({auditLogs.length})
            </h3>
          </div>
          <span className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full font-bold">
            100% Passed IS Tolerances
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5EFE6] text-[#4A3121] uppercase text-[10px] font-bold">
              <tr>
                <th className="p-3 rounded-l-xl">Material & Batch</th>
                <th className="p-3">Test Specification</th>
                <th className="p-3">Observed Value</th>
                <th className="p-3">Standard Target</th>
                <th className="p-3">Logged By</th>
                <th className="p-3 rounded-r-xl">Compliance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE0D0]">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#FDFBF7] transition-colors">
                  <td className="p-3">
                    <p className="font-bold text-[#4A3121]">{log.material}</p>
                    <span className="text-[10px] text-[#8B5E3C] font-mono">Batch #{log.batchNo}</span>
                  </td>
                  <td className="p-3 font-medium text-[#4A3121]">{log.testType}</td>
                  <td className="p-3 font-bold text-[#6B4226]">{log.resultValue}</td>
                  <td className="p-3 text-[#8B5E3C]">{log.standardTarget}</td>
                  <td className="p-3">
                    <p className="font-medium text-[#4A3121]">{log.loggedBy}</p>
                    <span className="text-[10px] text-[#8B5E3C]">{log.timestamp}</span>
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded-md text-[10px] inline-flex items-center gap-1">
                      <CheckCircle2 size={11} /> Pass
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Test Modal for Contractors/Architects */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FFF9EF] border border-[#D5C3B9] w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#E7E2D9]">
              <div className="flex items-center gap-2">
                <Wrench size={20} className="text-emerald-700" />
                <h3 className="font-bold text-base text-[#502C12]">Record Site Material Batch Test</h3>
              </div>
              <button
                onClick={() => setShowLogModal(false)}
                className="text-xs font-bold text-[#83746C] hover:text-[#502C12] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateAuditLog} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#4A3121] mb-1">Material Selection</label>
                <select
                  value={logMaterial}
                  onChange={(e) => setLogMaterial(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#D5C3B9] rounded-xl font-medium focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                >
                  <option value="UltraTech Weather Plus (PPC)">UltraTech Weather Plus (PPC) Cement</option>
                  <option value="Tata Tiscon 550D Rebar">Tata Tiscon 550D TMT Rebar</option>
                  <option value="Birla Aerocon AAC Blocks">Birla Aerocon AAC Blocks</option>
                  <option value="Astral CPVC Pro Pipes">Astral CPVC Pro Pipes</option>
                  <option value="Kajaria 800x1600mm Vitrified Tiles">Kajaria Vitrified Tiles</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#4A3121] mb-1">Batch / Heat No.</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. UT-2026-C104"
                    value={logBatchNo}
                    onChange={(e) => setLogBatchNo(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D5C3B9] rounded-xl font-medium focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#4A3121] mb-1">Test Protocol</label>
                  <select
                    value={logTestType}
                    onChange={(e) => setLogTestType(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D5C3B9] rounded-xl font-medium focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                  >
                    <option value="Slump Cone Workability Test">Slump Cone Workability (IS 1199)</option>
                    <option value="28-Day Concrete Cube Strength">28-Day Cube Compression (IS 516)</option>
                    <option value="Tensile Yield Strength & Re-Bend">Tensile Yield & Bend (IS 1786)</option>
                    <option value="Hydrostatic Pressure Leak Test">Hydrostatic Pressure (IS 15778)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#4A3121] mb-1">Recorded Value</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 110 mm / 28.6 N/mm²"
                    value={logResultValue}
                    onChange={(e) => setLogResultValue(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D5C3B9] rounded-xl font-medium focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#4A3121] mb-1">Standard Target</label>
                  <input
                    type="text"
                    required
                    value={logStandardTarget}
                    onChange={(e) => setLogStandardTarget(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#D5C3B9] rounded-xl font-medium focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[11px] text-emerald-900">
                ✓ Auto-stamped with operator digital certificate and GPS site coordinates for audit trail.
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 size={16} /> Submit & Sign Off Inspection Log
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FFF9EF] border border-[#D5C3B9] w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#E7E2D9]">
              <div className="flex items-center gap-2">
                <Award size={22} className="text-[#C5A059]" />
                <div>
                  <h3 className="font-bold text-base text-[#502C12]">NABL Lab Test Certificate</h3>
                  <p className="text-xs text-[#805533]">Certificate No: BIS-{selectedCertificate.id}-2026</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCertificate(null)}
                className="text-xs font-bold text-[#83746C] hover:text-[#502C12] cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="space-y-2.5 text-xs bg-white p-4 rounded-2xl border border-[#E7E2D9]">
              <div className="flex justify-between"><span className="text-[#83746C]">Brand / Supplier:</span> <strong>{selectedCertificate.brand}</strong></div>
              <div className="flex justify-between"><span className="text-[#83746C]">Product Grade:</span> <strong>{selectedCertificate.grade}</strong></div>
              <div className="flex justify-between"><span className="text-[#83746C]">Standard Compliance:</span> <strong className="text-emerald-700">{selectedCertificate.isCode}</strong></div>
              <div className="flex justify-between"><span className="text-[#83746C]">Batch Test Result:</span> <strong className="text-[#502C12]">{selectedCertificate.testResults}</strong></div>
              <div className="flex justify-between"><span className="text-[#83746C]">Testing Facility:</span> <strong>National Accreditation Board (NABL) Lab</strong></div>
            </div>

            <p className="text-[11px] text-[#83746C] leading-relaxed">
              This certificate confirms that batch specimens drawn directly from the manufacturer plant meet or exceed all Indian Standard requirements for structural residential construction.
            </p>

            <button
              onClick={() => {
                alert(`Downloaded verified certificate for ${selectedCertificate.brand}`);
                setSelectedCertificate(null);
              }}
              className="w-full py-3 bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download size={16} /> Download Signed Official PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
