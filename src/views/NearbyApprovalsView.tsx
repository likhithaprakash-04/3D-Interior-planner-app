import React, { useState } from 'react';
import { UserProfile, PlotDetails } from '../types';
import { MOCK_NEARBY_PROJECTS } from '../data/mockData';
import { useI18n } from '../context/I18nContext';
import {
  MapPin,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Phone,
  ArrowRight,
  Sparkles,
  Calculator,
  ExternalLink,
  FileCheck,
  Ruler,
  DollarSign,
  FileText,
  Clock,
  Download,
  AlertTriangle,
  Compass,
  Layers,
  ChevronRight,
  Info,
  Check,
  UserCheck,
} from 'lucide-react';

interface NearbyApprovalsViewProps {
  user: UserProfile;
  plot: PlotDetails;
}

type TabType = 'sample_homes' | 'sanctions_tracker' | 'bylaw_calculator' | 'fee_estimator' | 'noc_documents';

export const NearbyApprovalsView: React.FC<NearbyApprovalsViewProps> = ({ user, plot }) => {
  const { t } = useI18n();
  const [selectedCity, setSelectedCity] = useState<string>(user.city || 'Bengaluru');
  const [activeTab, setActiveTab] = useState<TabType>('sample_homes');
  const [isVisitModalOpen, setIsVisitModalOpen] = useState<boolean>(false);
  const [selectedProjectTitle, setSelectedProjectTitle] = useState<string>('');
  const [distanceFilter, setDistanceFilter] = useState<number>(25);

  // Bylaw Calculator State
  const [calcPlotWidth, setCalcPlotWidth] = useState<number>(plot.breadthFt || 30);
  const [calcPlotLength, setCalcPlotLength] = useState<number>(plot.lengthFt || 50);
  const [calcRoadWidth, setCalcRoadWidth] = useState<number>(plot.roadWidthFt || 30); // 30ft or 40ft road
  const [calcFloors, setCalcFloors] = useState<number>(3); // G+2

  // Calculation outputs
  const totalPlotAreaSqFt = calcPlotWidth * calcPlotLength;
  const totalPlotAreaSqMtr = (totalPlotAreaSqFt * 0.092903).toFixed(1);

  // City-specific bylaw constants
  const getBylawData = (city: string, plotArea: number, roadWidth: number) => {
    let far = 1.75;
    let groundCoveragePct = 65;
    let frontSetback = 3.0; // in ft or meters
    let rearSetback = 2.5;
    let sideSetback1 = 2.5;
    let sideSetback2 = 2.0;
    let maxPermissibleHeight = '11.5m (G+2 Floors)';

    if (city === 'Bengaluru') {
      if (plotArea <= 1200) {
        far = roadWidth >= 40 ? 1.75 : 1.5;
        groundCoveragePct = 70;
        frontSetback = 1.0; // 1.0m ~ 3.3ft
        rearSetback = 1.0;
        sideSetback1 = 1.0;
        sideSetback2 = 1.0;
      } else if (plotArea <= 2400) {
        far = roadWidth >= 40 ? 2.0 : 1.75;
        groundCoveragePct = 65;
        frontSetback = 1.5;
        rearSetback = 1.25;
        sideSetback1 = 1.25;
        sideSetback2 = 1.25;
      } else {
        far = roadWidth >= 40 ? 2.25 : 2.0;
        groundCoveragePct = 60;
        frontSetback = 2.0;
        rearSetback = 1.5;
        sideSetback1 = 1.5;
        sideSetback2 = 1.5;
      }
      maxPermissibleHeight = '12.0m (Stilt + 3 Floors)';
    } else if (city === 'Hyderabad') {
      far = 2.0; // TS-bPASS allows flexible FAR for residential plots
      groundCoveragePct = 66;
      frontSetback = 1.5;
      rearSetback = 1.0;
      sideSetback1 = 1.0;
      sideSetback2 = 1.0;
      maxPermissibleHeight = '10.0m (G+2 Floors)';
    } else if (city === 'Mumbai') {
      far = roadWidth >= 40 ? 2.0 : 1.5;
      groundCoveragePct = 60;
      frontSetback = 3.0;
      rearSetback = 1.5;
      sideSetback1 = 1.5;
      sideSetback2 = 1.5;
      maxPermissibleHeight = '14.0m (G+3 Floors)';
    } else {
      far = 1.75;
      groundCoveragePct = 65;
      frontSetback = 1.5;
      rearSetback = 1.2;
      sideSetback1 = 1.2;
      sideSetback2 = 1.2;
      maxPermissibleHeight = '11.5m (G+2 Floors)';
    }

    const permissibleBuiltUp = Math.round(totalPlotAreaSqFt * far);
    const groundFootprint = Math.round(totalPlotAreaSqFt * (groundCoveragePct / 100));
    const rwhTankCapacityLitres = Math.round(totalPlotAreaSqFt * 25); // 25 Litres per sq.ft roof catchment

    return {
      far,
      groundCoveragePct,
      frontSetbackFt: (frontSetback * 3.28084).toFixed(1),
      rearSetbackFt: (rearSetback * 3.28084).toFixed(1),
      sideSetback1Ft: (sideSetback1 * 3.28084).toFixed(1),
      sideSetback2Ft: (sideSetback2 * 3.28084).toFixed(1),
      maxPermissibleHeight,
      permissibleBuiltUp,
      groundFootprint,
      rwhTankCapacityLitres,
    };
  };

  const bylawData = getBylawData(selectedCity, totalPlotAreaSqFt, calcRoadWidth);

  // Statutory Fee Calculation
  const planScrutinyFee = Math.round(bylawData.permissibleBuiltUp * 12);
  const bettermentCharge = Math.round(totalPlotAreaSqFt * 18);
  const labourCess = Math.round(bylawData.permissibleBuiltUp * 22);
  const waterSanitaryDeposit = 35000;
  const totalSanctionFee = planScrutinyFee + bettermentCharge + labourCess + waterSanitaryDeposit;

  const cityChecklists: Record<string, { authority: string; portal: string; steps: { name: string; status: string; duration: string; desc: string; authorityCode: string }[] }> = {
    Bengaluru: {
      authority: 'BBMP & BDA (Bengaluru Development Authority)',
      portal: 'bbmp.gov.in / B-Khata & BPS Online',
      steps: [
        { name: "Khata 'A' Extract & Title Verification", status: 'Cleared', duration: '3 Days', desc: 'Title deed, Encumbrance Certificate (EC 30 yrs), and revenue tax registration verification.', authorityCode: 'BBMP-REV-01' },
        { name: 'Architectural Plan Sanction & Scrutiny', status: 'In Progress (92%)', duration: '14 Days', desc: 'Building plan approval per BBMP Building Bye-Laws 2020 via AutoDCR portal.', authorityCode: 'BBMP-ENG-44' },
        { name: 'Commencement Certificate (CC)', status: 'Pending Foundation', duration: '7 Days', desc: 'Site engineer physical inspection post foundation plinth completion before super-structure.', authorityCode: 'BBMP-CC-12' },
        { name: 'BESCOM Power & BWSSB Water Line Link', status: 'Ready for filing', duration: '10 Days', desc: 'Permanent 3-phase 10kVA electrical load sanction & underground sewerage linkage.', authorityCode: 'BWSSB-SAN-08' },
        { name: 'Occupancy Certificate (OC)', status: 'Final Stage', duration: '15 Days', desc: 'Mandatory post-construction habitable certificate confirming zero setback deviations.', authorityCode: 'BBMP-OC-99' },
      ],
    },
    Hyderabad: {
      authority: 'GHMC & HMDA (Hyderabad Metropolitan Authority)',
      portal: 'tsbpass.telangana.gov.in (TS-bPASS)',
      steps: [
        { name: 'TS-bPASS Instant Building Permit', status: 'Instant Online Cleared', duration: '1 Day', desc: 'Single window self-certification for residential plots up to 500 sq.mtrs.', authorityCode: 'TSBPASS-RES-21' },
        { name: 'LRS Layout Regularisation Check', status: 'Cleared', duration: '2 Days', desc: 'Verification of approved layout master plan survey numbers.', authorityCode: 'HMDA-LRS-04' },
        { name: 'TSSPDCL Power & HMWSSB Water Connection', status: 'In Progress', duration: '8 Days', desc: 'Temporary construction meter to permanent domestic connection transition.', authorityCode: 'TSSPDCL-DOM-14' },
        { name: 'HMDA Final Occupancy Certificate', status: 'Final Stage', duration: '12 Days', desc: 'Post-completion structural integrity & rainwater percolation compliance.', authorityCode: 'HMDA-OC-50' },
      ],
    },
    Mumbai: {
      authority: 'BMC / MCGM (Brihanmumbai Municipal Corporation)',
      portal: 'autodcr.mcgm.gov.in',
      steps: [
        { name: 'IOD (Intimation of Disapproval)', status: 'In Progress', duration: '21 Days', desc: 'Initial sanction setting out mandatory civil & municipal safety conditions.', authorityCode: 'BMC-IOD-302' },
        { name: 'Commencement Certificate (CC)', status: 'Pending Plinth', duration: '10 Days', desc: 'Formal approval to initiate structural column casting.', authorityCode: 'BMC-CC-109' },
        { name: 'Fire Safety & Tree Authority NOC', status: 'Cleared', duration: '7 Days', desc: 'Residential villa setback clearance & tree preservation undertaking.', authorityCode: 'BMC-TREE-02' },
        { name: 'Full Occupancy Certificate (OC)', status: 'Final Stage', duration: '18 Days', desc: 'Stormwater drainage and municipal water pressure sign-off.', authorityCode: 'BMC-OC-88' },
      ],
    },
    Chennai: {
      authority: 'CMDA & Greater Chennai Corporation (GCC)',
      portal: 'cmdachennai.gov.in',
      steps: [
        { name: 'CMDA Planning Permission', status: 'Cleared', duration: '12 Days', desc: 'Master Plan zoning adherence and road width conformity.', authorityCode: 'CMDA-PP-77' },
        { name: 'GCC Building Licence', status: 'In Progress', duration: '10 Days', desc: 'Ward level municipal engineering construction license.', authorityCode: 'GCC-BL-33' },
        { name: 'TANGEDCO Power Grid & CMWSSB Metro Water', status: 'Ready', duration: '8 Days', desc: 'Underground conduit inspection and domestic meter installation.', authorityCode: 'CMWSSB-WTR-19' },
        { name: 'CMDA Completion Certificate (CC)', status: 'Final Stage', duration: '14 Days', desc: 'Mandatory verification before permanent EB connection energisation.', authorityCode: 'CMDA-CC-01' },
      ],
    },
    Pune: {
      authority: 'PMC / PCMC (Pune Municipal Corporation)',
      portal: 'pmc.gov.in / Building Permission Management System',
      steps: [
        { name: 'Building Permission (BP Sanction)', status: 'Cleared', duration: '10 Days', desc: 'AutoDCR CAD drawing scrutiny and FAR consumption certificate.', authorityCode: 'PMC-BP-412' },
        { name: 'Plinth Completion Certificate (CC)', status: 'In Progress', duration: '6 Days', desc: 'Zonal junior engineer physical foundation verification.', authorityCode: 'PMC-CC-19' },
        { name: 'MSEDCL Electricity & Water Supply Sanction', status: 'Ready', duration: '7 Days', desc: 'Domestic feeder line linkage and water meter sanction.', authorityCode: 'MSEDCL-PWR-05' },
        { name: 'Occupancy Certificate (OC)', status: 'Final Stage', duration: '12 Days', desc: 'Rainwater harvesting and solar water heater installation verification.', authorityCode: 'PMC-OC-71' },
      ],
    },
  };

  const currentChecklist = cityChecklists[selectedCity] || cityChecklists['Bengaluru'];

  const handleBookVisit = (title: string) => {
    setSelectedProjectTitle(title);
    setIsVisitModalOpen(true);
  };

  const filteredProjects = MOCK_NEARBY_PROJECTS.filter((p) => p.distanceKm <= distanceFilter);

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#FAF7F2] to-[#EDE0D0] p-6 sm:p-7 rounded-3xl border border-[#D9C5B2] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6B4226] text-white text-xs font-bold mb-2 shadow-2xs">
            <MapPin size={13} className="text-[#D4AF37]" />
            <span>Local Site Visits & Municipal Governance</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#3D2314] font-serif">
            Nearby Sample Homes & Municipal Sanctions
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5E54] mt-1 max-w-2xl">
            Inspect real finished villas in {selectedCity}, verify building bye-laws, calculate setbacks & statutory fees, and track end-to-end municipal sanctions.
          </p>
        </div>

        {/* City Selector Pills */}
        <div className="flex flex-wrap gap-1.5 bg-white/80 backdrop-blur-md p-1.5 rounded-2xl border border-[#D9C5B2] shadow-2xs">
          {['Bengaluru', 'Hyderabad', 'Mumbai', 'Chennai', 'Pune'].map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCity(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCity === c
                  ? 'bg-[#502C12] text-white shadow-2xs'
                  : 'text-[#6B5E54] hover:bg-[#F5EFE6] hover:text-[#3D2314]'
              }`}
            >
              📍 {c}
            </button>
          ))}
        </div>
      </div>

      {/* Main Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 border-b border-[#E8DFC8]">
        <button
          onClick={() => setActiveTab('sample_homes')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'sample_homes'
              ? 'bg-[#6B4226] text-white shadow-xs'
              : 'bg-white text-[#5C4A3E] border border-[#D9C5B2] hover:bg-[#F5EFE6]'
          }`}
        >
          <Building2 size={16} />
          <span>Nearby Sample Homes ({filteredProjects.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('sanctions_tracker')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'sanctions_tracker'
              ? 'bg-[#6B4226] text-white shadow-xs'
              : 'bg-white text-[#5C4A3E] border border-[#D9C5B2] hover:bg-[#F5EFE6]'
          }`}
        >
          <ShieldCheck size={16} />
          <span>Sanctions & Approvals Pipeline</span>
        </button>

        <button
          onClick={() => setActiveTab('bylaw_calculator')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'bylaw_calculator'
              ? 'bg-[#6B4226] text-white shadow-xs'
              : 'bg-white text-[#5C4A3E] border border-[#D9C5B2] hover:bg-[#F5EFE6]'
          }`}
        >
          <Calculator size={16} />
          <span>Setback & FAR Bylaw Calculator</span>
        </button>

        <button
          onClick={() => setActiveTab('fee_estimator')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'fee_estimator'
              ? 'bg-[#6B4226] text-white shadow-xs'
              : 'bg-white text-[#5C4A3E] border border-[#D9C5B2] hover:bg-[#F5EFE6]'
          }`}
        >
          <DollarSign size={16} />
          <span>Municipal Fee Estimator</span>
        </button>

        <button
          onClick={() => setActiveTab('noc_documents')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'noc_documents'
              ? 'bg-[#6B4226] text-white shadow-xs'
              : 'bg-white text-[#5C4A3E] border border-[#D9C5B2] hover:bg-[#F5EFE6]'
          }`}
        >
          <FileCheck size={16} />
          <span>NOC & Documents Checklist</span>
        </button>
      </div>

      {/* TAB 1: SAMPLE HOMES NEARBY */}
      {activeTab === 'sample_homes' && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white rounded-2xl border border-[#D9C5B2] shadow-2xs">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-[#6B4226]">Distance Radius:</span>
              <div className="flex gap-1">
                {[5, 10, 15, 25, 50].map((dist) => (
                  <button
                    key={dist}
                    onClick={() => setDistanceFilter(dist)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      distanceFilter === dist
                        ? 'bg-[#6B4226] text-white shadow-2xs'
                        : 'bg-[#F5EFE6] text-[#6B5E54] hover:bg-[#EDE0D0]'
                    }`}
                  >
                    &lt; {dist} km
                  </button>
                ))}
              </div>
            </div>

            <div className="text-xs text-[#8B5E3C] font-semibold">
              Showing <span className="font-bold text-[#3D2314]">{filteredProjects.length}</span> verified sites in {selectedCity}
            </div>
          </div>

          {/* Homes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#D9C5B2] hover:border-[#6B4226] hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div className="relative h-48 bg-[#EDE0D0] overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="px-3 py-1 rounded-full bg-[#3D2314]/90 backdrop-blur-xs text-white text-[10.5px] font-bold">
                      {proj.status}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#D4AF37] text-[#241A00] text-[10.5px] font-extrabold shadow-xs">
                      ★ 4.9
                    </span>
                  </div>

                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[#502C12] text-[10.5px] font-bold shadow-xs">
                    📍 {proj.distanceKm} km away
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-base text-[#3D2314] font-serif">{proj.title}</h3>
                    <p className="text-xs text-[#6B5E54] flex items-center gap-1">
                      <MapPin size={12} className="text-[#8B5E3C] shrink-0" />
                      <span>{proj.location}</span>
                    </p>
                    <div className="flex items-center gap-2 pt-1 text-xs">
                      <span className="font-bold text-[#6B4226] bg-[#F5EFE6] px-2 py-0.5 rounded-md">
                        {proj.bhk}
                      </span>
                      <span className="text-[#8B5E3C]">• Italian Marble &amp; Teak Woodwork</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#EDE0D0]">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#8B5E3C]">Contractor:</span>
                      <span className="font-bold text-[#3D2314]">BuildPro Turnkey Squad</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#8B5E3C]">Sanction Status:</span>
                      <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full text-[10.5px]">
                        Cleared (OC Issued)
                      </span>
                    </div>

                    <button
                      onClick={() => handleBookVisit(proj.title)}
                      className="w-full mt-2 py-2.5 bg-[#6B4226] hover:bg-[#502C12] text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Calendar size={14} className="text-[#D4AF37]" />
                      <span>Schedule On-Site Walkthrough</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: SANCTIONS & APPROVALS PIPELINE */}
      {activeTab === 'sanctions_tracker' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Pipeline Timeline */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#D9C5B2] shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-[#EDE0D0] pb-4">
              <div>
                <h2 className="font-serif text-lg font-bold text-[#3D2314]">
                  {selectedCity} Municipal Plan Sanction Pipeline
                </h2>
                <p className="text-xs text-[#8B5E3C] mt-0.5">
                  Authority: <strong className="text-[#6B4226]">{currentChecklist.authority}</strong> • Portal: {currentChecklist.portal}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
                85% Total Progress
              </span>
            </div>

            <div className="space-y-4">
              {currentChecklist.steps.map((st, idx) => {
                const isDone = st.status.includes('Cleared') || st.status.includes('Instant');
                const isInProgress = st.status.includes('Progress') || st.status.includes('Ready');
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border transition-all ${
                      isDone
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : isInProgress
                        ? 'bg-amber-50/60 border-amber-300 ring-1 ring-amber-300/30'
                        : 'bg-[#FAF8F5] border-[#E8DFC8]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                            isDone
                              ? 'bg-emerald-600 text-white'
                              : isInProgress
                              ? 'bg-amber-500 text-white animate-pulse'
                              : 'bg-[#D9C5B2] text-[#6B4226]'
                          }`}
                        >
                          {isDone ? <Check size={14} /> : idx + 1}
                        </div>
                        <div>
                          <h3 className="font-bold text-sm text-[#3D2314]">{st.name}</h3>
                          <span className="text-[10px] font-mono text-[#8B5E3C]">Docket Ref: {st.authorityCode}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <span className="text-[11px] text-[#6B5E54] flex items-center gap-1">
                          <Clock size={12} /> {st.duration}
                        </span>
                        <span
                          className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-full ${
                            isDone
                              ? 'bg-emerald-200 text-emerald-950'
                              : isInProgress
                              ? 'bg-amber-200 text-amber-950 font-extrabold'
                              : 'bg-[#EDE0D0] text-[#6B4226]'
                          }`}
                        >
                          {st.status}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-[#6B5E54] mt-2 ml-10 leading-relaxed">{st.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Liaison Officer & Fast Track Card */}
          <div className="space-y-6">
            <div className="bg-[#502C12] text-white rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#D4AF37]">
                <ShieldCheck size={24} />
                <h3 className="font-bold text-base font-serif">Dedicated Liaison Officer</h3>
              </div>
              <p className="text-xs text-[#EDE0D0] leading-relaxed">
                Our in-house registered architects &amp; municipal engineers handle end-to-end plan drafting, scrutiny submission, site inspections, and digital sanction delivery with zero hassle.
              </p>

              <div className="p-3.5 bg-white/10 rounded-2xl border border-white/15 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#EDE0D0]">Assigned Officer:</span>
                  <strong className="text-white">Ar. R. Venkatesh (BBMP/GHMC Reg.)</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#EDE0D0]">Estimated Cleared:</span>
                  <strong className="text-[#D4AF37]">12 Working Days</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#EDE0D0]">Guarantee:</span>
                  <strong className="text-emerald-300">100% Bye-Law Compliant</strong>
                </div>
              </div>

              <button
                onClick={() => alert(`Liaison officer assigned for ${selectedCity}! We will initiate document collection today.`)}
                className="w-full py-3 bg-[#D4AF37] hover:bg-[#C29D26] text-[#2A1808] font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
              >
                Request Turnkey Plan Sanction Filing
              </button>
            </div>

            {/* Quick Links Card */}
            <div className="bg-white rounded-3xl p-5 border border-[#D9C5B2] shadow-xs space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#8B5E3C]">
                Official Portals &amp; Bye-Laws
              </h4>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center justify-between p-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F5EFE6] cursor-pointer">
                  <span className="font-medium text-[#4A3121]">{selectedCity} Building Bye-Laws 2024</span>
                  <ExternalLink size={14} className="text-[#6B4226]" />
                </li>
                <li className="flex items-center justify-between p-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F5EFE6] cursor-pointer">
                  <span className="font-medium text-[#4A3121]">AutoDCR CAD Scrutiny Guidelines</span>
                  <ExternalLink size={14} className="text-[#6B4226]" />
                </li>
                <li className="flex items-center justify-between p-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F5EFE6] cursor-pointer">
                  <span className="font-medium text-[#4A3121]">Rainwater Harvesting Policy Form</span>
                  <Download size={14} className="text-[#6B4226]" />
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SETBACK & FAR BYLAW CALCULATOR */}
      {activeTab === 'bylaw_calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls Form */}
          <div className="bg-white rounded-3xl p-6 border border-[#D9C5B2] shadow-xs space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B4226] uppercase tracking-wider mb-1">
                <Ruler size={14} className="text-[#D4AF37]" />
                <span>Interactive Plot Parameters</span>
              </div>
              <h2 className="font-serif text-lg font-bold text-[#3D2314]">
                Plot Dimensions &amp; Road Width
              </h2>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between font-bold text-[#4A3121] mb-1">
                  <span>Plot Frontage / Width:</span>
                  <span className="text-[#6B4226] font-mono text-sm">{calcPlotWidth} ft</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={80}
                  value={calcPlotWidth}
                  onChange={(e) => setCalcPlotWidth(Number(e.target.value))}
                  className="w-full h-2 bg-[#EDE0D0] rounded-lg appearance-none cursor-pointer accent-[#6B4226]"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold text-[#4A3121] mb-1">
                  <span>Plot Depth / Length:</span>
                  <span className="text-[#6B4226] font-mono text-sm">{calcPlotLength} ft</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={120}
                  value={calcPlotLength}
                  onChange={(e) => setCalcPlotLength(Number(e.target.value))}
                  className="w-full h-2 bg-[#EDE0D0] rounded-lg appearance-none cursor-pointer accent-[#6B4226]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#4A3121] mb-1.5">Abutting Road Width</label>
                <div className="grid grid-cols-3 gap-2">
                  {[25, 30, 40].map((rw) => (
                    <button
                      key={rw}
                      type="button"
                      onClick={() => setCalcRoadWidth(rw)}
                      className={`py-2 rounded-xl font-bold border transition-all cursor-pointer ${
                        calcRoadWidth === rw
                          ? 'bg-[#6B4226] text-white border-[#6B4226]'
                          : 'bg-[#FAF8F5] text-[#6B5E54] border-[#D9C5B2] hover:bg-[#EDE0D0]'
                      }`}
                    >
                      {rw} ft Road
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#4A3121] mb-1.5">Planned Floors</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: 2, label: 'G+1' },
                    { val: 3, label: 'G+2' },
                    { val: 4, label: 'G+3' },
                  ].map((fl) => (
                    <button
                      key={fl.val}
                      type="button"
                      onClick={() => setCalcFloors(fl.val)}
                      className={`py-2 rounded-xl font-bold border transition-all cursor-pointer ${
                        calcFloors === fl.val
                          ? 'bg-[#6B4226] text-white border-[#6B4226]'
                          : 'bg-[#FAF8F5] text-[#6B5E54] border-[#D9C5B2] hover:bg-[#EDE0D0]'
                      }`}
                    >
                      {fl.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#D9C5B2] text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-[#8B5E3C]">Total Plot Area:</span>
                <strong className="text-[#3D2314]">{totalPlotAreaSqFt.toLocaleString()} sq.ft ({totalPlotAreaSqMtr} m²)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B5E3C]">Applicable Bylaw:</span>
                <strong className="text-[#6B4226]">{selectedCity} Municipal Code</strong>
              </div>
            </div>
          </div>

          {/* Results Display (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-[#D9C5B2] shadow-xs text-center">
                <span className="text-[10px] uppercase font-bold text-[#8B5E3C]">Permissible FAR</span>
                <div className="text-xl font-bold text-[#6B4226] mt-0.5">{bylawData.far}</div>
                <span className="text-[10.5px] text-[#6B5E54]">Floor Area Ratio</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#D9C5B2] shadow-xs text-center">
                <span className="text-[10px] uppercase font-bold text-[#8B5E3C]">Max Built-up</span>
                <div className="text-xl font-bold text-[#3D2314] mt-0.5">{bylawData.permissibleBuiltUp}</div>
                <span className="text-[10.5px] text-[#6B5E54]">sq.ft carpet + walls</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#D9C5B2] shadow-xs text-center">
                <span className="text-[10px] uppercase font-bold text-[#8B5E3C]">Ground Footprint</span>
                <div className="text-xl font-bold text-[#3D2314] mt-0.5">{bylawData.groundCoveragePct}%</div>
                <span className="text-[10.5px] text-[#6B5E54]">{bylawData.groundFootprint} sq.ft max</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#D9C5B2] shadow-xs text-center">
                <span className="text-[10px] uppercase font-bold text-[#8B5E3C]">Rainwater Cistern</span>
                <div className="text-xl font-bold text-emerald-800 mt-0.5">{bylawData.rwhTankCapacityLitres} L</div>
                <span className="text-[10.5px] text-[#6B5E54]">Mandatory Storage</span>
              </div>
            </div>

            {/* Visual Setback Diagram Box */}
            <div className="bg-white rounded-3xl p-6 border border-[#D9C5B2] shadow-xs space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-base font-bold text-[#3D2314]">
                    Mandatory Setback Clearance Envelope
                  </h3>
                  <p className="text-xs text-[#8B5E3C]">
                    Minimum clear distance required between building wall and plot boundary
                  </p>
                </div>
                <span className="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                  Zero Setback Violation Guarantee
                </span>
              </div>

              {/* Setback schematic box */}
              <div className="p-6 bg-[#FAF7F2] rounded-2xl border-2 border-dashed border-[#D9C5B2] flex flex-col items-center justify-center relative min-h-[220px]">
                <div className="text-[11px] font-bold text-[#6B4226] mb-2">
                  ▲ REAR SETBACK: {bylawData.rearSetbackFt} ft
                </div>

                <div className="w-full max-w-md flex items-center justify-between gap-4">
                  <div className="text-[11px] font-bold text-[#6B4226] -rotate-90">
                    SIDE 1: {bylawData.sideSetback1Ft} ft
                  </div>

                  <div className="flex-1 h-32 bg-white rounded-xl border-2 border-[#502C12] flex flex-col items-center justify-center p-3 text-center shadow-inner">
                    <span className="text-xs font-bold text-[#502C12]">ALLOWED BUILDING ENVELOPE</span>
                    <span className="text-[11px] text-[#8B5E3C] mt-1">
                      Max Ground Coverage: {bylawData.groundFootprint} sq.ft
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md mt-1">
                      Max Height: {bylawData.maxPermissibleHeight}
                    </span>
                  </div>

                  <div className="text-[11px] font-bold text-[#6B4226] rotate-90">
                    SIDE 2: {bylawData.sideSetback2Ft} ft
                  </div>
                </div>

                <div className="text-[11px] font-bold text-[#6B4226] mt-2">
                  ▼ FRONT SETBACK (Facing Road): {bylawData.frontSetbackFt} ft
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: MUNICIPAL STATUTORY FEE ESTIMATOR */}
      {activeTab === 'fee_estimator' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#D9C5B2] shadow-xs space-y-5">
            <div>
              <h2 className="font-serif text-lg font-bold text-[#3D2314]">
                {selectedCity} Statutory Government Fee Estimation
              </h2>
              <p className="text-xs text-[#8B5E3C] mt-0.5">
                Official calculation for {bylawData.permissibleBuiltUp} sq.ft built-up residential villa
              </p>
            </div>

            <div className="divide-y divide-[#EDE0D0] text-xs">
              <div className="py-3 flex justify-between items-center">
                <div>
                  <div className="font-bold text-[#4A3121]">Building Plan Scrutiny Fee</div>
                  <div className="text-[11px] text-[#8B5E3C]">AutoDCR software examination &amp; digital scrutiny</div>
                </div>
                <span className="font-mono text-sm font-bold text-[#3D2314]">₹{planScrutinyFee.toLocaleString()}</span>
              </div>

              <div className="py-3 flex justify-between items-center">
                <div>
                  <div className="font-bold text-[#4A3121]">Municipal Betterment / Infrastructure Cess</div>
                  <div className="text-[11px] text-[#8B5E3C]">Road widening and street infrastructure development levy</div>
                </div>
                <span className="font-mono text-sm font-bold text-[#3D2314]">₹{bettermentCharge.toLocaleString()}</span>
              </div>

              <div className="py-3 flex justify-between items-center">
                <div>
                  <div className="font-bold text-[#4A3121]">Building &amp; Other Construction Workers (BOCW) Labour Cess</div>
                  <div className="text-[11px] text-[#8B5E3C]">1% Statutory Government Labour Welfare Trust fund</div>
                </div>
                <span className="font-mono text-sm font-bold text-[#3D2314]">₹{labourCess.toLocaleString()}</span>
              </div>

              <div className="py-3 flex justify-between items-center">
                <div>
                  <div className="font-bold text-[#4A3121]">Water &amp; Underground Drainage Deposit (BWSSB / HMDA / BMC)</div>
                  <div className="text-[11px] text-[#8B5E3C]">Meter connection and sewer line linkage security deposit</div>
                </div>
                <span className="font-mono text-sm font-bold text-[#3D2314]">₹{waterSanitaryDeposit.toLocaleString()}</span>
              </div>

              <div className="py-4 flex justify-between items-center bg-[#FAF7F2] p-4 rounded-2xl">
                <div>
                  <div className="font-bold text-sm text-[#502C12]">Total Estimated Statutory Sanction Fee</div>
                  <div className="text-[11px] text-[#8B5E3C]">Directly payable via Government Treasury Challan</div>
                </div>
                <span className="font-mono text-lg font-bold text-[#6B4226]">₹{totalSanctionFee.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FAF8F5] rounded-3xl p-6 border border-[#D9C5B2] shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="font-serif text-base font-bold text-[#3D2314]">Turnkey Sanction Package</h3>
              <p className="text-xs text-[#6B5E54] leading-relaxed">
                Includes all architectural CAD drawings, structural engineer stability certificate, online docket submission, officer follow-up, and hardcopy delivery.
              </p>
              <div className="p-3 bg-white rounded-xl border border-[#D9C5B2] space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#8B5E3C]">Service Fee:</span>
                  <strong className="text-[#3D2314]">₹24,999 All-inclusive</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8B5E3C]">Timeline:</span>
                  <strong className="text-emerald-800">14 Business Days</strong>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert('Turnkey Sanction Package added to your Project Budget!')}
              className="w-full py-3 bg-[#6B4226] hover:bg-[#502C12] text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
            >
              Add Turnkey Sanction Service
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: NOC & DOCUMENTS CHECKLIST */}
      {activeTab === 'noc_documents' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#D9C5B2] shadow-xs space-y-4">
            <h2 className="font-serif text-lg font-bold text-[#3D2314]">
              Mandatory Sanction Documentation Checklist
            </h2>
            <p className="text-xs text-[#8B5E3C]">
              Ensure all legal title deeds and technical stability certificates are ready before municipal submission.
            </p>

            <div className="space-y-3 pt-2">
              {[
                { title: 'Registered Sale Deed / Title Document', desc: 'Proof of absolute ownership and lineage deed.', ready: true },
                { title: 'Encumbrance Certificate (Form 15, past 30 years)', desc: 'Demonstrating zero legal encumbrance or mortgages on the plot.', ready: true },
                { title: "Khata Certificate & Latest 'A' Khata Extract", desc: 'Municipal property tax assessment ledger registration.', ready: true },
                { title: 'Latest Property Tax Paid Receipt (Challan)', desc: 'Current financial year municipal tax receipt copy.', ready: true },
                { title: 'Registered Architect CAD Sanction Drawings', desc: 'Scaled key plan, floor plans, sections, elevation & setbacks in DXF format.', ready: true },
                { title: 'Structural Engineer Stability Certificate & Soil Test Report', desc: 'Soil Bearing Capacity (SBC) verification and seismic zone design undertaking.', ready: false },
                { title: 'Rainwater Harvesting Undertaking Affidavit', desc: 'Notarised affidavit committing to mandatory ground percolation installation.', ready: false },
              ].map((doc, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E8DFC8] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${doc.ready ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-900'}`}>
                      {doc.ready ? <Check size={13} /> : '!'}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#3D2314]">{doc.title}</div>
                      <div className="text-[11px] text-[#6B5E54]">{doc.desc}</div>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${doc.ready ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'}`}>
                    {doc.ready ? 'Document Ready' : 'Pending Upload'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#FAF8F5] rounded-3xl p-6 border border-[#D9C5B2] shadow-xs space-y-4">
            <h3 className="font-serif text-base font-bold text-[#3D2314]">Download Draft Templates</h3>
            <p className="text-xs text-[#6B5E54]">
              Pre-approved municipal affidavit and owner indemnity templates formatted for {selectedCity}.
            </p>

            <div className="space-y-2">
              <button
                onClick={() => alert('Downloaded: Owner Indemnity Bond Template')}
                className="w-full p-2.5 rounded-xl bg-white border border-[#D9C5B2] hover:bg-[#F5EFE6] text-xs font-bold text-[#4A3121] flex items-center justify-between cursor-pointer"
              >
                <span>Owner Indemnity Bond Draft</span>
                <Download size={14} className="text-[#6B4226]" />
              </button>

              <button
                onClick={() => alert('Downloaded: Rainwater Harvesting Affidavit Template')}
                className="w-full p-2.5 rounded-xl bg-white border border-[#D9C5B2] hover:bg-[#F5EFE6] text-xs font-bold text-[#4A3121] flex items-center justify-between cursor-pointer"
              >
                <span>RWH Affidavit Template</span>
                <Download size={14} className="text-[#6B4226]" />
              </button>

              <button
                onClick={() => alert('Downloaded: Structural Engineer Undertaking Template')}
                className="w-full p-2.5 rounded-xl bg-white border border-[#D9C5B2] hover:bg-[#F5EFE6] text-xs font-bold text-[#4A3121] flex items-center justify-between cursor-pointer"
              >
                <span>Structural Stability Undertaking</span>
                <Download size={14} className="text-[#6B4226]" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Site Visit Booking Modal */}
      {isVisitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FFF9EF] border border-[#D5C3B9] w-full max-w-md rounded-3xl shadow-2xl overflow-hidden p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#E7E2D9]">
              <div className="flex items-center gap-2">
                <MapPin size={22} className="text-[#6B4226]" />
                <h3 className="font-bold text-base text-[#3D2314]">Book Sample Home Visit</h3>
              </div>
              <button
                onClick={() => setIsVisitModalOpen(false)}
                className="text-xs font-bold text-[#83746C] hover:text-[#502C12] cursor-pointer"
              >
                Close
              </button>
            </div>

            <p className="text-xs text-[#6B5E54]">
              Visit <strong className="text-[#3D2314]">{selectedProjectTitle}</strong> to inspect structural finishes, Italian marble laying quality, and woodwork in person.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#4A3121] mb-1">Select Preferred Date</label>
                <input
                  type="date"
                  defaultValue="2026-08-30"
                  className="w-full px-3 py-2 bg-white border border-[#D5C3B9] rounded-xl focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#4A3121] mb-1">Time Slot</label>
                <select className="w-full px-3 py-2 bg-white border border-[#D5C3B9] rounded-xl focus:outline-none">
                  <option>Morning (10:00 AM - 12:00 PM)</option>
                  <option>Afternoon (2:00 PM - 4:00 PM)</option>
                  <option>Evening (4:30 PM - 6:30 PM)</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => {
                alert(`Site visit booked for ${selectedProjectTitle}! Location map sent to your WhatsApp.`);
                setIsVisitModalOpen(false);
              }}
              className="w-full py-3.5 bg-[#6B4226] hover:bg-[#502C12] text-white font-bold text-xs rounded-2xl shadow-lg transition-colors cursor-pointer"
            >
              Confirm Site Visit &amp; Send WhatsApp Location
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
