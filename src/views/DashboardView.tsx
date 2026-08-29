import React, { useState } from 'react';
import { UserProfile, PlotDetails, BHKRequirements, ActiveTab, FloorPlan, InteriorRoomType, UserSubscriptionState, UserRole } from '../types';
import { RoleBadge } from '../components/RoleBadge';
import { getRoleConfig, ROLE_CONFIGS } from '../utils/rbac';
import { useI18n } from '../context/I18nContext';
import { FloorPlan2DModal } from '../components/FloorPlan2DModal';
import { AIStyleMatchModal } from '../components/AIStyleMatchModal';
import { AIBudgetGuardianModal } from '../components/AIBudgetGuardianModal';
import { AIShoppingListModal } from '../components/AIShoppingListModal';
import { FreeTrialBadgeBanner } from '../components/FreeTrialBadgeBanner';
import {
  Compass,
  Building2,
  Video,
  Wallet,
  Sparkles,
  Layers,
  HardHat,
  ShieldCheck,
  Armchair,
  ArrowRight,
  Sparkle,
  CheckCircle2,
  Maximize2,
  Ruler,
  Clock,
  Check,
  ChevronRight,
  Eye,
  Sliders,
  MapPin,
  ChevronLeft,
  Wrench,
  ShieldAlert,
  FileCheck,
  User,
  ExternalLink,
  FileText,
  Palette,
  TrendingDown,
  FileSpreadsheet,
  Gift,
  Crown,
  PenTool,
} from 'lucide-react';
import goldenVillaHero from '../assets/images/villa_exterior_golden_hour_1787843796246.jpg';
import poojaPanorama from '../assets/images/pooja_room_360_panorama_1787812217675.jpg';
import livingPanorama from '../assets/images/living_room_360_panorama_1787812234024.jpg';
import kitchenPanorama from '../assets/images/kitchen_360_panorama_1787812257725.jpg';
import masterBedPanorama from '../assets/images/master_bed_360_panorama_1787812293034.jpg';
import balconyPanorama from '../assets/images/balcony_360_panorama_1787812273135.jpg';
import kidsPanorama from '../assets/images/kids_room_360_panorama_1787812471034.jpg';

interface DashboardViewProps {
  user: UserProfile;
  plot: PlotDetails;
  requirements: BHKRequirements;
  currentCost: number;
  selectedPlan: FloorPlan;
  subscription?: UserSubscriptionState;
  onOpenSubscriptionModal?: () => void;
  onOpenSmallDesignTrial?: () => void;
  onNavigate: (tab: ActiveTab) => void;
  onOpenRoom?: (room: InteriorRoomType) => void;
  onSwitchRole?: (role: UserRole) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  plot,
  requirements,
  currentCost,
  selectedPlan,
  subscription,
  onOpenSubscriptionModal,
  onOpenSmallDesignTrial,
  onNavigate,
  onOpenRoom,
  onSwitchRole,
}) => {
  const { t } = useI18n();
  const [is2DModalOpen, setIs2DModalOpen] = useState(false);
  const [isStyleMatchOpen, setIsStyleMatchOpen] = useState(false);
  const [isBudgetGuardianOpen, setIsBudgetGuardianOpen] = useState(false);
  const [isShoppingListOpen, setIsShoppingListOpen] = useState(false);

  const formattedCostLakhs = (currentCost / 100000).toFixed(1);
  const locationLabel = `${plot.city || user.city || 'Bengaluru'}`;
  const facingLabel = selectedPlan.facing || 'East Facing (Surya Dwar)';

  const handleRoomClick = (roomKey: InteriorRoomType) => {
    if (onOpenRoom) {
      onOpenRoom(roomKey);
    } else {
      onNavigate('interior');
    }
  };

  // Horizontal scrollable strip of small room thumbnail cards
  const roomThumbnails: Array<{
    id: string;
    name: string;
    roomKey: InteriorRoomType;
    image: string;
    vastuDirection: string;
  }> = [
    {
      id: 'thumb-living',
      name: 'Living Room',
      roomKey: 'Living Room',
      image: livingPanorama,
      vastuDirection: 'East Foyer',
    },
    {
      id: 'thumb-pooja',
      name: 'Pooja Room',
      roomKey: 'Pooja Room',
      image: poojaPanorama,
      vastuDirection: 'Ishan (NE)',
    },
    {
      id: 'thumb-kitchen',
      name: 'Modular Kitchen',
      roomKey: 'Modular Kitchen',
      image: kitchenPanorama,
      vastuDirection: 'Agni (SE)',
    },
    {
      id: 'thumb-master',
      name: 'Master Bedroom',
      roomKey: 'Master Bedroom',
      image: masterBedPanorama,
      vastuDirection: 'Nairutya (SW)',
    },
    {
      id: 'thumb-verandah',
      name: 'Verandah',
      roomKey: 'Balcony',
      image: balconyPanorama,
      vastuDirection: 'East Deck',
    },
    {
      id: 'thumb-kids',
      name: 'Kids Room',
      roomKey: 'Kids Room',
      image: kidsPanorama,
      vastuDirection: 'Vayu (NW)',
    },
  ];

  // 4 Services / Key Modules
  const serviceModules = [
    {
      id: 'vastu' as ActiveTab,
      title: 'Vastu Compliance',
      subtitle: 'Vedic Architecture',
      description: '96% alignment with Vedic cardinal orientations for peace, health & prosperity.',
      icon: <Compass size={22} className="text-[#8B5E3C]" />,
      badge: '96% Score',
    },
    {
      id: 'interior' as ActiveTab,
      title: '3D Interior Studio',
      subtitle: 'Real-time Finishes',
      description: 'Interactive room visualizer with modular furniture, wall textures & lighting.',
      icon: <Armchair size={22} className="text-[#8B5E3C]" />,
      badge: 'Live Studio',
    },
    {
      id: 'materials' as ActiveTab,
      title: 'Material Grade',
      subtitle: 'Structural Quality',
      description: 'Tested Tata Tiscon steel, UltraTech cement, CP teak & Kajaria vitrified tiles.',
      icon: <Layers size={22} className="text-[#8B5E3C]" />,
      badge: 'Tier-1 Certified',
    },
    {
      id: 'architect' as ActiveTab,
      title: 'Architect Consultation',
      subtitle: 'Expert Reviews',
      description: 'Book 1-on-1 consultations for plan modifications, structural load & sanctioning.',
      icon: <HardHat size={22} className="text-[#8B5E3C]" />,
      badge: 'Live 1-on-1',
    },
  ];

  // 3 Room Showcase items
  const roomShowcase = [
    {
      title: 'Living Room — Modern Elegance',
      subtitle: 'Double-Height Foyer & Teak Paneling',
      image: livingPanorama,
      badge: 'East-Facing Foyer',
      roomKey: 'Living Room',
      description: 'Sunlit living sanctuary designed with expansive glass, fluted oak panels and warm mood cove lighting.',
    },
    {
      title: 'Kitchen — Modular & Vastu-Aligned',
      subtitle: 'South-East (Agni) Sanctum',
      image: kitchenPanorama,
      badge: 'Agni Direction (SE)',
      roomKey: 'Modular Kitchen',
      description: 'Ergonomic acrylic island layout with quartz countertops, soft-close Blum hardware and chimney ducting.',
    },
    {
      title: 'Pooja Room — North-East Sanctuary',
      subtitle: 'Ishan Corner Sacred Space',
      image: poojaPanorama,
      badge: 'Ishan Corner (NE)',
      roomKey: 'Pooja Room',
      description: 'Marble jaali work with carved teak doors, brass bell insets, and divine dawn sunlight exposure.',
    },
  ];

  const currentRole = user?.role || 'customer';
  const roleConfig = getRoleConfig(currentRole);

  return (
    <div id="dashboard-view-container" className="space-y-6 sm:space-y-8 pb-12 w-full max-w-full overflow-x-hidden">
      
      {/* 0. ROLE-BASED ACCESS CONTROL (RBAC) - 4 INTERACTIVE ROLE OPTIONS */}
      <section
        id="rbac-role-switcher-section"
        className="rounded-3xl p-5 sm:p-6 bg-white border border-[#D9C5B2] shadow-xs space-y-4.5 transition-all"
      >
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#EDE0D0]">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EDE0D0] text-[#6B4226] text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={13} className="text-[#D4AF37]" />
                <span>Role Switcher (RBAC)</span>
              </span>
              <span className="text-[11px] font-semibold text-[#8B5E3C] hidden sm:inline">
                • 4 Workspaces
              </span>
            </div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-[#4A3121]">
              Switch User Role &amp; Workspace
            </h2>
            <p className="text-xs text-[#8B5E3C]">
              Select any of the 4 persona options below to instantly switch tools, permissions, and specialized workflows.
            </p>
          </div>

          {/* Current Active Status Pill */}
          <div className="flex items-center gap-2 self-start sm:self-auto bg-[#FAF7F2] px-3.5 py-1.5 rounded-2xl border border-[#D9C5B2] shadow-2xs">
            <span className="text-[11px] font-semibold text-[#8B5E3C]">Current:</span>
            <RoleBadge role={currentRole} size="sm" />
          </div>
        </div>

        {/* 4 Interactive Role Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* 1. Homeowner (Customer) */}
          {(() => {
            const isSelected = currentRole === 'customer';
            return (
              <button
                key="role-customer"
                type="button"
                onClick={() => onSwitchRole && onSwitchRole('customer')}
                className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative group ${
                  isSelected
                    ? 'bg-[#FAF6F0] border-[#6B4226] ring-2 ring-[#6B4226] shadow-md'
                    : 'bg-[#FCFAF7] border-[#E2D6C6] hover:bg-white hover:border-[#8B5E3C] hover:shadow-xs'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#D9C5B2] flex items-center justify-center text-[#6B4226] shadow-2xs group-hover:scale-105 transition-transform">
                      <User size={20} className="text-[#6B4226]" />
                    </div>
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#6B4226] text-white text-[10px] font-bold shadow-2xs">
                        <Check size={11} strokeWidth={3} />
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#EDE0D0] text-[#6B4226] group-hover:bg-[#6B4226] group-hover:text-white transition-colors">
                        Switch Role
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#4A3121]">
                      1. Homeowner
                    </h3>
                    <p className="text-[11px] font-semibold text-[#8B5E3C]">
                      Villa Owner &amp; Family
                    </p>
                  </div>

                  <p className="text-xs text-[#6B5E51] leading-relaxed line-clamp-2">
                    Explore 3D interior finishes, Vastu compliance, custom floor plans &amp; budget wallet.
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EDE0D0]/80 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[#6B4226]">Client Mode</span>
                  <span className="text-[10px] font-semibold text-[#8B5E3C]">9 Permissions</span>
                </div>
              </button>
            );
          })()}

          {/* 2. Licensed Architect */}
          {(() => {
            const isSelected = currentRole === 'architect';
            return (
              <button
                key="role-architect"
                type="button"
                onClick={() => onSwitchRole && onSwitchRole('architect')}
                className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative group ${
                  isSelected
                    ? 'bg-[#EEF2FF] border-[#3730A3] ring-2 ring-[#3730A3] shadow-md'
                    : 'bg-[#FCFAF7] border-[#E2D6C6] hover:bg-white hover:border-[#818CF8] hover:shadow-xs'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#C7D2FE] flex items-center justify-center text-[#3730A3] shadow-2xs group-hover:scale-105 transition-transform">
                      <HardHat size={20} className="text-[#3730A3]" />
                    </div>
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#3730A3] text-white text-[10px] font-bold shadow-2xs">
                        <Check size={11} strokeWidth={3} />
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#E0E7FF] text-[#3730A3] group-hover:bg-[#3730A3] group-hover:text-white transition-colors">
                        Switch Role
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#1E1B4B]">
                      2. Architect
                    </h3>
                    <p className="text-[11px] font-semibold text-[#4338CA]">
                      COA Reg: CA/2018/89421
                    </p>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                    CAD/BIM engineering tools, structural twin models &amp; ticket approval authority.
                  </p>
                </div>

                <div className="pt-2 border-t border-[#C7D2FE]/70 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[#3730A3]">COA Verified</span>
                  <span className="text-[10px] font-semibold text-[#6366F1]">14 Permissions</span>
                </div>
              </button>
            );
          })()}

          {/* 3. Site Contractor */}
          {(() => {
            const isSelected = currentRole === 'contractor';
            return (
              <button
                key="role-contractor"
                type="button"
                onClick={() => onSwitchRole && onSwitchRole('contractor')}
                className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative group ${
                  isSelected
                    ? 'bg-[#ECFDF5] border-[#065F46] ring-2 ring-[#065F46] shadow-md'
                    : 'bg-[#FCFAF7] border-[#E2D6C6] hover:bg-white hover:border-[#34D399] hover:shadow-xs'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#A7F3D0] flex items-center justify-center text-[#065F46] shadow-2xs group-hover:scale-105 transition-transform">
                      <Wrench size={20} className="text-[#065F46]" />
                    </div>
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#065F46] text-white text-[10px] font-bold shadow-2xs">
                        <Check size={11} strokeWidth={3} />
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#D1FAE5] text-[#065F46] group-hover:bg-[#065F46] group-hover:text-white transition-colors">
                        Switch Role
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#064E3B]">
                      3. Contractor
                    </h3>
                    <p className="text-[11px] font-semibold text-[#047857]">
                      Site Lead &amp; IS Quality
                    </p>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                    NABL material batch test logs, site measurements, BOQ &amp; milestone sign-offs.
                  </p>
                </div>

                <div className="pt-2 border-t border-[#A7F3D0]/70 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[#065F46]">Site Execution</span>
                  <span className="text-[10px] font-semibold text-[#10B981]">11 Permissions</span>
                </div>
              </button>
            );
          })()}

          {/* 4. System Admin */}
          {(() => {
            const isSelected = currentRole === 'admin';
            return (
              <button
                key="role-admin"
                type="button"
                onClick={() => onSwitchRole && onSwitchRole('admin')}
                className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative group ${
                  isSelected
                    ? 'bg-[#FEF2F2] border-[#991B1B] ring-2 ring-[#991B1B] shadow-md'
                    : 'bg-[#FCFAF7] border-[#E2D6C6] hover:bg-white hover:border-[#F87171] hover:shadow-xs'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#FECACA] flex items-center justify-center text-[#991B1B] shadow-2xs group-hover:scale-105 transition-transform">
                      <ShieldAlert size={20} className="text-[#991B1B]" />
                    </div>
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#991B1B] text-white text-[10px] font-bold shadow-2xs">
                        <Check size={11} strokeWidth={3} />
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#991B1B] group-hover:bg-[#991B1B] group-hover:text-white transition-colors">
                        Switch Role
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#7F1D1D]">
                      4. Admin
                    </h3>
                    <p className="text-[11px] font-semibold text-[#B91C1C]">
                      Platform Governance
                    </p>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                    Unrestricted access across all client, architect, and contractor modules.
                  </p>
                </div>

                <div className="pt-2 border-t border-[#FECACA]/70 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[#991B1B]">Full Access</span>
                  <span className="text-[10px] font-semibold text-[#EF4444]">All 16 Perms</span>
                </div>
              </button>
            );
          })()}
        </div>

        {/* Active Role Info & Contextual Actions Strip */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={user?.avatarUrl || roleConfig.avatar}
              alt={user?.name || roleConfig.defaultName}
              className="w-10 h-10 rounded-full object-cover border-2 border-[#D4AF37] shadow-2xs shrink-0"
            />
            <div>
              <div className="text-xs font-bold text-[#4A3121] flex items-center gap-2">
                <span>{user?.name || roleConfig.defaultName}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EDE0D0] text-[#6B4226]">
                  {roleConfig.title}
                </span>
              </div>
              <p className="text-[11px] text-[#8B5E3C]">
                {roleConfig.description}
              </p>
            </div>
          </div>

          {/* Dynamic Quick Actions according to active role */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#EDE0D0]">
            {currentRole === 'architect' && (
              <>
                <button
                  onClick={() => onNavigate('customisation')}
                  className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileCheck size={13} />
                  <span>Review Tickets (2)</span>
                </button>
                <button
                  onClick={() => onNavigate('visualizer3d')}
                  className="px-3 py-1.5 rounded-xl bg-[#3730A3] hover:bg-[#312E81] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Building2 size={13} />
                  <span>Structural Model</span>
                </button>
              </>
            )}

            {currentRole === 'contractor' && (
              <>
                <button
                  onClick={() => onNavigate('materials')}
                  className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Layers size={13} />
                  <span>Batch Testing Logs</span>
                </button>
                <button
                  onClick={() => onNavigate('budget')}
                  className="px-3 py-1.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Wallet size={13} />
                  <span>Milestone Invoices</span>
                </button>
              </>
            )}

            {currentRole === 'admin' && (
              <>
                <button
                  onClick={() => onNavigate('profile')}
                  className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-900 border border-red-200 text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldAlert size={13} />
                  <span>Audit Permissions</span>
                </button>
                <button
                  onClick={() => onNavigate('visualizer3d')}
                  className="px-3 py-1.5 rounded-xl bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Sliders size={13} />
                  <span>All 3D Studios</span>
                </button>
              </>
            )}

            {currentRole === 'customer' && (
              <>
                <button
                  onClick={() => onNavigate('subscription')}
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#EDE0D0] text-[#6B4226] border border-[#D9C5B2] text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Gift size={13} className="text-[#D4AF37]" />
                  <span>Trial Plans</span>
                </button>
                <button
                  onClick={() => onNavigate('architect')}
                  className="px-3 py-1.5 rounded-xl bg-[#6B4226] hover:bg-[#543319] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <HardHat size={13} />
                  <span>Book Architect</span>
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FREE TRIAL / SUBSCRIPTION BANNER */}
      {subscription && onOpenSubscriptionModal && onOpenSmallDesignTrial && (
        <FreeTrialBadgeBanner
          subscription={subscription}
          onOpenSubscriptionModal={onOpenSubscriptionModal}
          onOpenSmallDesignTrialHub={onOpenSmallDesignTrial}
        />
      )}

      {/* 1. HERO SECTION: Full-Width Banner with Exterior Render, Headline, Subtext, & CTAs */}
      <section
        id="hero-banner-section"
        className="relative rounded-3xl sm:rounded-[36px] overflow-hidden border border-[#D9C5B2] shadow-lg shadow-[#6B4226]/10 min-h-[480px] sm:min-h-[520px] flex flex-col justify-end p-6 sm:p-10 lg:p-12 text-white bg-[#2A1810]"
      >
        {/* Background Image with warm golden-hour render */}
        <div className="absolute inset-0 z-0">
          <img
            src={goldenVillaHero}
            alt="Shanti Villa Exterior Render"
            className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
          />
          {/* Multi-layered luxury gradient overlay for maximum legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D120C] via-[#1D120C]/70 to-[#1D120C]/30" />
          <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#1D120C]/40 to-[#1D120C]/80" />
        </div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 space-y-4 sm:space-y-6 max-w-4xl">
          {/* Top Badges */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span
              id="hero-facing-badge"
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D4AF37] text-white text-xs font-black uppercase tracking-wider shadow-sm"
            >
              <Compass size={14} className="text-white" />
              {facingLabel}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold border border-white/30">
              <CheckCircle2 size={13} className="text-[#D4AF37]" />
              96% Vastu Score
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-[#E8D8C8] text-xs font-medium border border-white/10">
              <MapPin size={13} className="text-[#D4AF37]" />
              {locationLabel}
            </span>
          </div>

          {/* Main Headline */}
          <div className="space-y-2">
            <h1
              id="hero-project-headline"
              className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.15] drop-shadow-md"
            >
              Build Your 3D Home
            </h1>
            <p
              id="hero-subtext-details"
              className="text-[#E8D8C8] text-sm sm:text-base font-normal max-w-2xl leading-relaxed"
            >
              Interactive 3D architectural visualization, customized Vastu-compliant layouts, and real-time construction budget planning for your dream home.
            </p>
          </div>

          {/* Action CTAs: 3D, Walkthrough, and 2D Floor Plan */}
          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              id="btn-hero-explore-3d"
              onClick={() => onNavigate('visualizer3d')}
              className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 rounded-xl bg-[#6B4226] hover:bg-[#543319] text-white font-bold text-sm sm:text-base transition-all shadow-md hover:shadow-lg shadow-[#6B4226]/30 hover:scale-[1.02] active:scale-[0.98] border border-[#8B5E3C]/40 cursor-pointer"
            >
              <Building2 size={18} className="text-[#D4AF37]" />
              Explore in 3D
            </button>

            <button
              id="btn-hero-walkthrough"
              onClick={() => onNavigate('walkthrough')}
              className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-bold text-sm sm:text-base transition-all border border-white/30 hover:border-white/50 shadow-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Video size={18} className="text-[#D4AF37]" />
              Watch 360° Walkthrough
            </button>

            <button
              id="btn-hero-sketch"
              onClick={() => onNavigate('sketch')}
              className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-500 hover:from-amber-400 hover:to-amber-500 text-[#2A1810] font-black text-sm sm:text-base transition-all shadow-md hover:scale-[1.02] active:scale-[0.98] border border-amber-200 cursor-pointer"
            >
              <PenTool size={18} className="text-[#2A1810]" />
              Sketch Your Idea
            </button>

            <button
              id="btn-hero-2d-floorplan"
              onClick={() => setIs2DModalOpen(true)}
              className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 rounded-xl bg-[#FAF7F2]/90 hover:bg-[#FAF7F2] text-[#2A1810] font-bold text-sm sm:text-base transition-all shadow-md hover:scale-[1.02] active:scale-[0.98] border border-amber-300 cursor-pointer"
            >
              <Ruler size={18} className="text-[#2A1810]" />
              View 2D Floor Plan
            </button>
          </div>
        </div>
      </section>

      {/* AI ARCHITECTURAL INTELLIGENCE TOOLKIT STRIP */}
      <section id="ai-intelligence-toolkit" className="p-4 sm:p-5 rounded-3xl bg-white border border-[#D9C5B2] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-[#8B5E3C] shadow-2xs">
              <Sparkles size={16} className="text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-[#3D2314]">
                AI Architectural Suite & Smart Assist
              </h3>
              <p className="text-[11px] text-[#8B5E3C]">
                Instant style extraction, cost optimization guardian, and BOQ procurement generator
              </p>
            </div>
          </div>

          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
            3 AI Engines Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {/* Tool 1: AI Style Match */}
          <button
            id="btn-ai-style-match"
            type="button"
            onClick={() => setIsStyleMatchOpen(true)}
            className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EDE0D0] hover:border-[#6B4226] hover:bg-[#F5EFE6] transition-all text-left group cursor-pointer shadow-2xs flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 shrink-0">
                <Palette size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-[#3D2314] group-hover:text-[#6B4226]">
                  AI Style Match
                </h4>
                <p className="text-[11px] text-[#8B5E3C] line-clamp-1">
                  Upload Pinterest & auto-match catalogue
                </p>
              </div>
            </div>
            <ArrowRight size={14} className="text-[#8B5E3C] group-hover:translate-x-1 transition-transform shrink-0" />
          </button>

          {/* Tool 2: AI Budget Guardian */}
          <button
            id="btn-ai-budget-guardian"
            type="button"
            onClick={() => setIsBudgetGuardianOpen(true)}
            className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EDE0D0] hover:border-emerald-600 hover:bg-emerald-50/40 transition-all text-left group cursor-pointer shadow-2xs flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-800 shrink-0">
                <TrendingDown size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-[#3D2314] group-hover:text-emerald-900">
                  AI Budget Guardian
                </h4>
                <p className="text-[11px] text-[#8B5E3C] line-clamp-1">
                  Smart swaps to save ₹1.64L on finishes
                </p>
              </div>
            </div>
            <ArrowRight size={14} className="text-[#8B5E3C] group-hover:translate-x-1 transition-transform shrink-0" />
          </button>

          {/* Tool 3: AI Shopping List BOQ */}
          <button
            id="btn-ai-shopping-list"
            type="button"
            onClick={() => setIsShoppingListOpen(true)}
            className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EDE0D0] hover:border-[#6B4226] hover:bg-[#F5EFE6] transition-all text-left group cursor-pointer shadow-2xs flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-800 shrink-0">
                <FileSpreadsheet size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-[#3D2314] group-hover:text-[#6B4226]">
                  Procurement BOQ List
                </h4>
                <p className="text-[11px] text-[#8B5E3C] line-clamp-1">
                  Auto-generate downloadable bill of materials
                </p>
              </div>
            </div>
            <ArrowRight size={14} className="text-[#8B5E3C] group-hover:translate-x-1 transition-transform shrink-0" />
          </button>
        </div>
      </section>

      {/* 2. ROOM GALLERY STRIP: Horizontal Scrollable Strip of Small Room Thumbnail Cards */}
      <section id="room-gallery-strip-section" className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#EDE0D0] border border-[#D9C5B2] flex items-center justify-center text-[#6B4226] shadow-xs">
              <Armchair size={16} />
            </div>
            <div>
              <h2 className="font-serif text-base sm:text-lg font-bold text-[#4A3121] leading-tight">
                Interactive Room Gallery
              </h2>
              <p className="text-[11px] sm:text-xs text-[#8B5E3C]">
                Select any room to launch directly into the 3D Interior Studio
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('interior')}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#6B4226] hover:text-[#4A3121] transition-colors cursor-pointer"
          >
            <span>Open Studio</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Scrollable Gallery Strip */}
        <div className="relative">
          <div
            id="room-thumbnails-strip"
            className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 px-1 no-scrollbar scroll-smooth"
          >
            {roomThumbnails.map((thumb) => (
              <button
                key={thumb.id}
                id={`room-thumb-btn-${thumb.roomKey.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleRoomClick(thumb.roomKey)}
                className="w-[108px] sm:w-[120px] shrink-0 rounded-2xl bg-white border border-[#D9C5B2] hover:border-[#6B4226] p-1.5 shadow-xs hover:shadow-md transition-all duration-200 group text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#6B4226]/40 hover:-translate-y-0.5 active:translate-y-0"
              >
                {/* Thumbnail Image Container */}
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#2A1810]">
                  <img
                    src={thumb.image}
                    alt={thumb.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute bottom-1 right-1 p-1 rounded-md bg-black/50 backdrop-blur-xs text-white/90 group-hover:bg-[#6B4226] group-hover:text-white transition-colors">
                    <Eye size={10} />
                  </span>
                </div>

                {/* Card Text Information */}
                <div className="pt-2 pb-0.5 px-1">
                  <p className="text-xs font-bold text-[#4A3121] group-hover:text-[#6B4226] transition-colors truncate">
                    {thumb.name}
                  </p>
                  <p className="text-[10px] font-semibold text-[#8B5E3C] truncate">
                    {thumb.vastuDirection}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES / MODULES ROW (4 Icon Cards Summarizing Key Modules) */}
      <section id="services-modules-section" className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#4A3121]">
              Architectural Modules & Precision
            </h2>
            <p className="text-xs sm:text-sm text-[#8B5E3C]">
              Comprehensive digital twin design tailored for turnkey execution
            </p>
          </div>
          <button
            onClick={() => onNavigate('floorplans')}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#6B4226] hover:text-[#4A3121] transition-colors cursor-pointer"
          >
            <span>View All Modules</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {serviceModules.map((module) => (
            <div
              key={module.id}
              id={`service-card-${module.id}`}
              onClick={() => onNavigate(module.id)}
              className="p-5 rounded-2xl bg-white border border-[#EDE0D0] hover:border-[#8B5E3C] shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#F5EFE6] border border-[#D9C5B2] flex items-center justify-center group-hover:bg-[#EDE0D0] transition-colors">
                    {module.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F5EFE6] text-[#6B4226] border border-[#D9C5B2]">
                    {module.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-base font-bold text-[#4A3121] group-hover:text-[#6B4226] transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-[11px] font-bold text-[#8B5E3C] uppercase tracking-wider mb-1.5">
                    {module.subtitle}
                  </p>
                  <p className="text-xs text-[#6B5E51] leading-relaxed line-clamp-2">
                    {module.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-3 border-t border-[#F0E6D8] flex items-center justify-between text-xs font-bold text-[#6B4226] group-hover:text-[#4A3121]">
                <span>Launch Studio</span>
                <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ROOM SHOWCASE ROW (3 Luxury Image Cards Labeled by Room) */}
      <section id="room-showcase-section" className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#4A3121]">
              Curated Room Showcase
            </h2>
            <p className="text-xs sm:text-sm text-[#8B5E3C]">
              Vastu-aligned sanctuaries rendered with bespoke interior craftsmanship
            </p>
          </div>
          <button
            onClick={() => onNavigate('interior')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B4226] hover:text-[#4A3121] transition-colors cursor-pointer"
          >
            <span>Explore 3D Studio</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {roomShowcase.map((room, idx) => (
            <div
              key={idx}
              id={`room-card-${idx}`}
              onClick={() => onNavigate('interior')}
              className="rounded-3xl bg-white border border-[#EDE0D0] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col"
            >
              {/* Room Image with Badge */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#2A1810]">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#F5EFE6] text-[11px] font-bold border border-white/20">
                  {room.badge}
                </span>
                <span className="absolute bottom-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm text-[#4A3121] group-hover:bg-[#6B4226] group-hover:text-white transition-colors shadow-sm">
                  <Eye size={16} />
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-lg font-bold text-[#4A3121] group-hover:text-[#6B4226] transition-colors leading-snug">
                    {room.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#8B5E3C]">
                    {room.subtitle}
                  </p>
                  <p className="text-xs text-[#6B5E51] leading-relaxed pt-1">
                    {room.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F0E6D8] flex items-center justify-between text-xs font-bold text-[#6B4226]">
                  <span>Customize in Studio</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. STATS STRIP (Horizontal Row of 3 Prominent Stats) */}
      <section
        id="stats-strip-section"
        className="rounded-2xl sm:rounded-3xl bg-[#EDE0D0] border border-[#D9C5B2] p-6 sm:p-8 shadow-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#D9C5B2]">
          {/* Stat 1 */}
          <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
            <div className="flex items-center gap-1.5 text-[#D4AF37] mb-1">
              <Sparkles size={18} />
              <span className="text-xs font-bold uppercase tracking-wider text-[#6B4226]">Vedic Compliance</span>
            </div>
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#4A3121] tracking-tight">
              96%
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#8B5E3C] mt-1">
              Vastu Harmony Score
            </p>
            <p className="text-[11px] text-[#6B5E51] mt-0.5">
              Ishan Mandir & Surya Agni Kitchen
            </p>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
            <div className="flex items-center gap-1.5 text-[#6B4226] mb-1">
              <Building2 size={18} />
              <span className="text-xs font-bold uppercase tracking-wider text-[#6B4226]">Structure Phase</span>
            </div>
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#4A3121] tracking-tight">
              G+1 Duplex
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#8B5E3C] mt-1">
              Architectural Framework
            </p>
            <p className="text-[11px] text-[#6B5E51] mt-0.5">
              3 BHK • 2,250 sq.ft Built-Up Area
            </p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center text-center px-4 pt-4 sm:pt-0">
            <div className="flex items-center gap-1.5 text-[#6B4226] mb-1">
              <Wallet size={18} />
              <span className="text-xs font-bold uppercase tracking-wider text-[#6B4226]">Turnkey BOQ</span>
            </div>
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#4A3121] tracking-tight">
              ₹{formattedCostLakhs}L
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#8B5E3C] mt-1">
              Project Wallet Budget
            </p>
            <p className="text-[11px] text-[#6B5E51] mt-0.5">
              Civil, Structural & Premium Finishes
            </p>
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA BANNER: Final Full-Width Strip */}
      <section
        id="closing-cta-section"
        className="rounded-3xl bg-gradient-to-r from-[#6B4226] to-[#4A3121] text-white p-8 sm:p-10 lg:p-12 shadow-lg shadow-[#6B4226]/15 border border-[#8B5E3C] relative overflow-hidden"
      >
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#D4AF37]/10 rounded-full blur-xl -ml-20 -mb-20 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F5EFE6] text-xs font-bold uppercase tracking-wider">
              <Sparkle size={13} className="text-[#D4AF37]" />
              Start Your Journey
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Let's Build Your Dream Home
            </h2>
            <p className="text-sm sm:text-base text-[#E8D8C8] leading-relaxed">
              Customize floor plans, choose premium materials, and experience your future sanctuary in immersive 3D before groundbreaking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              id="btn-closing-customisation"
              onClick={() => onNavigate('customisation')}
              className="px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#c49f2e] text-[#1D120C] font-bold text-sm sm:text-base transition-all shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center gap-2"
            >
              <span>Start Customisation</span>
              <ArrowRight size={16} />
            </button>
            <button
              id="btn-closing-budget"
              onClick={() => onNavigate('budget')}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base transition-all border border-white/20 cursor-pointer"
            >
              View BOQ Details
            </button>
          </div>
        </div>
      </section>

      {/* Modals */}
      <FloorPlan2DModal
        isOpen={is2DModalOpen}
        onClose={() => setIs2DModalOpen(false)}
        selectedPlan={selectedPlan}
        onNavigateToFloorPlans={() => onNavigate('floorplans')}
      />

      <AIStyleMatchModal
        isOpen={isStyleMatchOpen}
        onClose={() => setIsStyleMatchOpen(false)}
        onApplyStyle={(styleName) => {
          onNavigate('interior');
        }}
      />

      <AIBudgetGuardianModal
        isOpen={isBudgetGuardianOpen}
        onClose={() => setIsBudgetGuardianOpen(false)}
        currentCost={currentCost}
        budgetLimit={user.budgetLimit || 5000000}
        onApplySwap={(swap) => {
          // Applied swap
        }}
      />

      <AIShoppingListModal
        isOpen={isShoppingListOpen}
        onClose={() => setIsShoppingListOpen(false)}
        currentCost={currentCost}
      />
    </div>
  );
};
