import { UserRole, ActiveTab } from '../types';

export type Permission =
  | 'view_dashboard'
  | 'edit_bhk_requirements'
  | 'edit_site_measurement'
  | 'view_3d_visualizer'
  | 'manage_structural_engineering'
  | 'customize_interior_exterior'
  | 'approve_customisation_tickets'
  | 'submit_customisation_ticket'
  | 'manage_materials_quality_logs'
  | 'view_budget_boq'
  | 'authorize_payments'
  | 'manage_approvals_permits'
  | 'manage_architect_schedule'
  | 'book_architect_consultation'
  | 'upload_blueprints_cad'
  | 'upload_site_photos'
  | 'export_cad_bim';

export interface RoleConfig {
  role: UserRole;
  title: string;
  shortTitle: string;
  badgeLabel: string;
  tagline: string;
  description: string;
  primaryColor: string;
  badgeClasses: string;
  avatar: string;
  defaultName: string;
  defaultEmail: string;
  permissions: Permission[];
}

export const ROLE_CONFIGS: Record<UserRole, RoleConfig> = {
  customer: {
    role: 'customer',
    title: 'Homeowner / Client',
    shortTitle: 'Customer',
    badgeLabel: 'Homeowner',
    tagline: 'Personalized Home Design & Dream Villa Builder',
    description:
      'Full access to room visualizers, Vastu alignment, interior/exterior finish studios, customisation requests, and budget tracking.',
    primaryColor: '#6B4226',
    badgeClasses: 'bg-[#FDF6E2] text-[#8B5E3C] border-[#D4AF37]/50',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    defaultName: 'Priya Sharma',
    defaultEmail: 'priya.sharma@example.com',
    permissions: [
      'view_dashboard',
      'edit_bhk_requirements',
      'view_3d_visualizer',
      'customize_interior_exterior',
      'submit_customisation_ticket',
      'view_budget_boq',
      'authorize_payments',
      'book_architect_consultation',
      'upload_site_photos',
    ],
  },
  architect: {
    role: 'architect',
    title: 'Licensed Architect & Designer',
    shortTitle: 'Architect',
    badgeLabel: 'Licensed Architect',
    tagline: 'CAD/BIM Engineering, Vastu Review & Technical Sign-Off',
    description:
      'Authorized to approve customisation tickets, modify structural layers, review Vastu calculations, manage client consultations, and export CAD files.',
    primaryColor: '#312E81',
    badgeClasses: 'bg-[#EEF2FF] text-[#3730A3] border-[#818CF8]/50',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    defaultName: 'Ar. Rohan Deshmukh (COA Reg: CA/2018/89421)',
    defaultEmail: 'rohan.architect@buildmyhome3d.com',
    permissions: [
      'view_dashboard',
      'edit_bhk_requirements',
      'edit_site_measurement',
      'view_3d_visualizer',
      'manage_structural_engineering',
      'customize_interior_exterior',
      'approve_customisation_tickets',
      'submit_customisation_ticket',
      'manage_materials_quality_logs',
      'view_budget_boq',
      'manage_approvals_permits',
      'manage_architect_schedule',
      'upload_blueprints_cad',
      'export_cad_bim',
    ],
  },
  contractor: {
    role: 'contractor',
    title: 'Civil Contractor & Site Lead',
    shortTitle: 'Contractor',
    badgeLabel: 'Site Lead / Contractor',
    tagline: 'Structural Execution, Material Quality Logs & Site Milestones',
    description:
      'Authorized to record NABL material batch test logs, verify site measurements, track labor/materials BOQ, and sign off on construction stage milestones.',
    primaryColor: '#065F46',
    badgeClasses: 'bg-[#ECFDF5] text-[#065F46] border-[#34D399]/50',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    defaultName: 'Er. Suresh Kumar (Lead Site Engineer)',
    defaultEmail: 'suresh.contractor@buildmyhome3d.com',
    permissions: [
      'view_dashboard',
      'edit_site_measurement',
      'view_3d_visualizer',
      'manage_structural_engineering',
      'submit_customisation_ticket',
      'manage_materials_quality_logs',
      'view_budget_boq',
      'manage_approvals_permits',
      'upload_site_photos',
      'upload_blueprints_cad',
    ],
  },
  admin: {
    role: 'admin',
    title: 'System Administrator',
    shortTitle: 'Admin',
    badgeLabel: 'System Admin',
    tagline: 'Platform Governance & Full System Control',
    description: 'Unrestricted administrative access to all client, architect, and contractor modules.',
    primaryColor: '#991B1B',
    badgeClasses: 'bg-[#FEF2F2] text-[#991B1B] border-[#F87171]/50',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    defaultName: 'Admin Operations',
    defaultEmail: 'admin@buildmyhome3d.com',
    permissions: [
      'view_dashboard',
      'edit_bhk_requirements',
      'edit_site_measurement',
      'view_3d_visualizer',
      'manage_structural_engineering',
      'customize_interior_exterior',
      'approve_customisation_tickets',
      'submit_customisation_ticket',
      'manage_materials_quality_logs',
      'view_budget_boq',
      'authorize_payments',
      'manage_approvals_permits',
      'manage_architect_schedule',
      'book_architect_consultation',
      'upload_blueprints_cad',
      'upload_site_photos',
      'export_cad_bim',
    ],
  },
};

/**
 * Check if the given role has a specific permission
 */
export function hasPermission(role: UserRole | undefined, permission: Permission): boolean {
  if (!role) return false;
  const config = ROLE_CONFIGS[role] || ROLE_CONFIGS.customer;
  return config.permissions.includes(permission);
}

/**
 * Get display info for a role
 */
export function getRoleConfig(role: UserRole | undefined): RoleConfig {
  if (!role || !ROLE_CONFIGS[role]) {
    return ROLE_CONFIGS.customer;
  }
  return ROLE_CONFIGS[role];
}

/**
 * Role-based navigation badge metadata
 */
export function getRoleTabBadges(role: UserRole): Partial<Record<ActiveTab, { label: string; color: string }>> {
  switch (role) {
    case 'architect':
      return {
        customisation: { label: 'Approvals', color: 'bg-indigo-100 text-indigo-800' },
        visualizer3d: { label: 'CAD/BIM', color: 'bg-indigo-100 text-indigo-800' },
        architect: { label: 'Consults', color: 'bg-indigo-100 text-indigo-800' },
        approvals: { label: 'NOC Docs', color: 'bg-indigo-100 text-indigo-800' },
      };
    case 'contractor':
      return {
        materials: { label: 'Batch Logs', color: 'bg-emerald-100 text-emerald-800' },
        measurement: { label: 'Site Scan', color: 'bg-emerald-100 text-emerald-800' },
        budget: { label: 'BOQ Rates', color: 'bg-emerald-100 text-emerald-800' },
        approvals: { label: 'Inspections', color: 'bg-emerald-100 text-emerald-800' },
      };
    case 'customer':
    default:
      return {
        vastu: { label: '96% Vastu', color: 'bg-[#F5EFE6] text-[#6B4226]' },
        architect: { label: 'Live Call', color: 'bg-amber-100 text-amber-800' },
        interior: { label: '3D Studio', color: 'bg-[#F5EFE6] text-[#6B4226]' },
      };
  }
}
