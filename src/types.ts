export type ActiveTab =
  | 'dashboard'
  | 'visualizer3d'
  | 'sketch'
  | 'measurement'
  | 'bhk'
  | 'floorplans'
  | 'vastu'
  | 'interior'
  | 'exterior'
  | 'walkthrough'
  | 'parking'
  | 'materials'
  | 'budget'
  | 'customisation'
  | 'approvals'
  | 'architect'
  | 'favourites'
  | 'references'
  | 'profile'
  | 'subscription';

export interface CustomerSketchElement {
  id: string;
  type: 'pen' | 'wall' | 'room' | 'door' | 'window' | 'stamp' | 'text' | 'dimension';
  points?: { x: number; y: number }[];
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  color: string;
  strokeWidth: number;
  label?: string;
  roomType?: string;
  stampIcon?: 'bed' | 'sofa' | 'pooja' | 'kitchen' | 'dining' | 'bath' | 'stairs' | 'compass' | 'car';
  sqFt?: number;
}

export interface CustomerSketchProject {
  id: string;
  title: string;
  plotDimensions: string;
  facing: string;
  totalEstimatedAreaSqFt: number;
  vastuScore: number;
  bhkEstimate: string;
  estimatedCostLakh: number;
  thumbnailUrl?: string;
  notes: string;
  elements: CustomerSketchElement[];
  createdAt: string;
  attachedToTicketId?: string;
}

export type SubscriptionTier = 'free_trial' | 'pro_homeowner' | 'architect_studio';

export interface SmallDesignOption {
  id: string;
  title: string;
  category: 'floorplan' | 'interior' | 'exterior' | 'vastu' | 'balcony';
  roomType: string;
  description: string;
  sqFtRange: string;
  renderImageUrl: string;
  isFreeTrialEligible: boolean;
  features: string[];
  estimatedCostINR: string;
  tag: string;
}

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: string;
  subtitle: string;
  badge?: string;
  priceMonthlyINR: number;
  priceYearlyINR: number;
  trialDurationDays: number;
  isTrialAvailable: boolean;
  highlighted?: boolean;
  smallDesignQuota: number; // e.g. 5 for free trial, unlimited (-1) for pro
  features: { text: string; included: boolean; isHighlight?: boolean }[];
  ctaLabel: string;
}

export interface UserSubscriptionState {
  tier: SubscriptionTier;
  planName: string;
  trialActive: boolean;
  trialDaysRemaining: number;
  trialStartDate: string;
  trialSmallDesignsQuota: number;
  trialSmallDesignsUsed: number;
  billingCycle: 'monthly' | 'yearly';
  renewalDate: string;
  status: 'active' | 'trialing' | 'expired' | 'cancelled';
  autoRenew: boolean;
}

export type UserRole = 'customer' | 'architect' | 'contractor' | 'admin';

export type SupportedLanguage = 'en' | 'hi' | 'te' | 'ta' | 'kn';

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  city: string;
  siteAddress: string;
  panNumber?: string;
  isPanVerified?: boolean;
  role: UserRole;
  avatarUrl: string;
  preferredLanguage: SupportedLanguage;
  isOfflineMode: boolean;
  budgetLimit: number;
}

export interface PlotDetails {
  lengthFt: number;
  breadthFt: number;
  totalAreaSqFt: number;
  facing: 'East' | 'North' | 'West' | 'South' | 'North-East';
  roadWidthFt: number;
  city: string;
  soilType: 'Red Soil' | 'Black Cotton' | 'Sandy Loam' | 'Rocky' | 'Clayey Loam (Hard Stiff)' | string;
  waterTableDepthFt: number;
  surveyNumber?: string;
}

export interface BHKRequirements {
  bhk: '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK' | '5 BHK Luxury Villa';
  floors: 'G' | 'G+1' | 'G+2' | 'G+3';
  purpose: 'self-stay' | 'rental' | 'resale' | 'vacation-home';
  budgetTier: 'Economy' | 'Standard' | 'Premium' | 'Luxury';
  vastuPreference: 'Strict Traditional' | 'Modern-Adapted' | 'Basic';
  hasBasement: boolean;
}

export interface FloorPlan {
  id: string;
  title: string;
  description?: string;
  plotDimensions?: string;
  bhk: string;
  floors: string;
  builtUpAreaSqFt: number;
  carpetAreaSqFt: number;
  facing: string;
  estimatedCost: number; // in INR
  vastuScore: number;
  imageThumbnail: string;
  blueprintSvgUrl: string;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  poojaRoom: boolean;
  carParks: number;
  features: string[];
  dimensions: {
    living: string;
    kitchen: string;
    masterBed: string;
    bed2: string;
    bed3?: string;
    pooja: string;
  };
}

export type InteriorRoomType =
  | 'Living Room'
  | 'Master Bedroom'
  | 'Modular Kitchen'
  | 'Pooja Room'
  | 'Kids Room'
  | 'Bathroom'
  | 'Balcony'
  | 'Study & Office'
  | 'Dining Area';

export type InteriorTheme = 'Modern' | 'Traditional' | 'Minimalist' | 'Luxury Contemporary';

export interface InteriorItemOption {
  id: string;
  name: string;
  category: 'Furniture' | 'Paint' | 'Flooring' | 'Lighting';
  price: number;
  imageUrl: string;
  colorHex?: string;
  description: string;
}

export interface InteriorRoomState {
  room: InteriorRoomType;
  theme: InteriorTheme;
  selectedFurniture: string; // item id
  selectedPaint: string;
  selectedFlooring: string;
  selectedLighting: string;
  lightingType: 'Warm (3000K)' | 'Natural (4000K)' | 'Cool (6000K)';
  lightingIntensity: number; // 0 - 100
  isFullyFurnished: boolean;
  renderImageUrl: string;
}

export interface ExteriorConfig {
  viewAngle: 'Front' | 'Side' | 'Back' | 'Top';
  paintColor: string;
  paintGrade: 'Standard Weathercoat' | 'Royale Weatherproof' | 'Textured Italian Stucco';
  claddingType: 'Teak Wood Slats' | 'Natural Slate Stone' | 'Exposed Red Brick' | 'None';
  compoundWall: boolean;
  compoundWallType: 'Modern Louvered' | 'Stone Masonry' | 'Classic Brick & Jali';
  slidingGate: boolean;
  gateType: 'Laser Cut Sliding Metal' | 'Teak Wood & Steel' | 'Wrought Iron Classic';
  landscaping: boolean;
  landscapingType: 'Minimal Lawn & Palm' | 'Tropical Zen Garden' | 'Vedic Herb & Flowering';
  exteriorLighting: boolean;
  roofType: 'Terrace with Pergola' | 'Mangalore Sloped Tile' | 'Modern Flat Concrete' | 'Green Roof';
  renderImageUrl: string;
}

export interface WalkthroughHotspot {
  id: string;
  targetRoom: InteriorRoomType | 'Patio' | 'Front Elevation';
  label: string;
  topPercent: number;
  leftPercent: number;
  direction: 'up' | 'forward' | 'left' | 'right';
}

export interface MaterialGrade {
  id: string;
  category: string;
  brand: string;
  grade: string;
  isCode: string;
  testResults: string;
  description: string;
  tier?: 'Standard' | 'Premium' | 'Luxury';
  warrantyYears?: number;
  costDeltaPerSqFt?: number;
}

export type MaterialGradeItem = MaterialGrade;

export interface PaymentMilestone {
  id: string;
  title: string;
  percentage: number;
  amount: number;
  status: 'completed' | 'due' | 'upcoming' | 'Completed' | 'Current Due' | 'Upcoming';
  expectedDate?: string;
  description?: string;
  deliverables?: string[];
}

export interface CustomisationTicket {
  id: string;
  title: string;
  description: string;
  status: 'under-review' | 'blueprint-revised' | 'approved' | 'Under Review' | 'Architect Approved' | 'Implemented';
  createdAt: string;
  assignedArchitect: string;
  estimatedExtraCost?: number;
  roomOrArea?: string;
}

export interface ArchitectProfile {
  id: string;
  name: string;
  coaNumber: string;
  coaRegistrationNo?: string;
  experienceYears: number;
  specialisation: string;
  specialization?: string[];
  rating: number;
  reviewsCount: number;
  completedProjects: number;
  avatarUrl: string;
  portfolioImages: string[];
  bio?: string;
  hourlyRate?: number;
  city?: string;
  availableDays?: string[];
}

export interface ReferenceImage {
  id: string;
  imageUrl: string;
  title: string;
  detectedStyle: string;
  detectedColors: string[];
  materials: string[];
}

export interface VastuZoneInfo {
  id?: string;
  direction: string;
  element: string;
  ruler: string;
  suitability: string;
  room?: string;
  status: 'Ideal' | 'Good' | 'Attention' | 'compliant' | 'minor-dosha' | 'critical-dosha';
  score: number;
  description?: string;
  remedy?: string;
}

export interface NearbySampleHome {
  id: string;
  title: string;
  location: string;
  city: string;
  distanceKm: number;
  bhk: string;
  plotSize?: string;
  completionYear?: string;
  image: string;
  imageUrl?: string;
  status: string;
  hasVirtualTour?: boolean;
  architectName?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  bhk: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
  housePhoto: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  suggestions?: string[];
  budgetAlert?: boolean;
}
