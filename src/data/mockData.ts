import {
  UserProfile,
  PlotDetails,
  BHKRequirements,
  FloorPlan,
  InteriorItemOption,
  MaterialGrade,
  PaymentMilestone,
  CustomisationTicket,
  ArchitectProfile,
  NearbySampleHome,
  ReviewItem,
  ReferenceImage,
  VastuZoneInfo,
  InteriorRoomType,
  WalkthroughHotspot,
} from '../types';

import poojaPanorama from '../assets/images/pooja_room_360_panorama_1787812217675.jpg';
import livingPanorama from '../assets/images/living_room_360_panorama_1787812234024.jpg';
import kitchenPanorama from '../assets/images/kitchen_360_panorama_1787812257725.jpg';
import balconyPanorama from '../assets/images/balcony_360_panorama_1787812273135.jpg';
import masterBedPanorama from '../assets/images/master_bed_360_panorama_1787812293034.jpg';
import kidsPanorama from '../assets/images/kids_room_360_panorama_1787812471034.jpg';
import poojaMandirNiche from '../assets/images/pooja_mandir_niche_1787977573126.jpg';
import livingTraditional from '../assets/images/living_traditional_1787977620949.jpg';
import livingMinimalist from '../assets/images/living_minimalist_1787977651696.jpg';
import bathroomLuxury from '../assets/images/bathroom_luxury_1787977667536.jpg';

export const INITIAL_USER: UserProfile = {
  name: 'Rohan Sharma',
  phone: '+91 98765 43210',
  email: 'rohan.sharma@example.com',
  city: 'Bengaluru',
  siteAddress: 'Plot #42, Green Glen Layout, Bellandur, Bengaluru, Karnataka 560103',
  panNumber: 'ABCDE1234F',
  isPanVerified: true,
  role: 'customer',
  avatarUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCRPj4weFgorB3KKOfHn0bImNssfpceb17aMDxud-cdHk6yqn9QLamlJ5qh5C-4BXFH6UCF2DbtXfnc2mWODl0w2R42v6d8Zup-aCrt6EuLPGawf7cvgcQN7pZ_CR_13_z5TsJtvKB8Vq1enLIR3YAPA1cuEks-sZ2qfN4pm8IvPBj3t5AQPOKBxPJc8166I3PZ-UF2e88Dl7ybEW4WaG9RvytMy3GphRqDJRTe9NQqwqavJgTIoglXWA',
  preferredLanguage: 'en',
  isOfflineMode: false,
  budgetLimit: 5500000,
};

export const INITIAL_PLOT: PlotDetails = {
  lengthFt: 50,
  breadthFt: 30,
  totalAreaSqFt: 1500,
  facing: 'East',
  roadWidthFt: 30,
  city: 'Bengaluru',
  soilType: 'Red Soil',
  waterTableDepthFt: 45,
  surveyNumber: 'Sy. No. 104/2B',
};

export const INITIAL_BHK_REQUIREMENTS: BHKRequirements = {
  bhk: '3 BHK',
  floors: 'G+1',
  purpose: 'self-stay',
  budgetTier: 'Premium',
  vastuPreference: 'Strict Traditional',
  hasBasement: false,
};

export const MOCK_FLOOR_PLANS: FloorPlan[] = [
  {
    id: 'fp-101',
    title: 'Build Your 3D Home (East Facing Villa)',
    bhk: '3 BHK',
    floors: 'G+1 Duplex',
    builtUpAreaSqFt: 2250,
    carpetAreaSqFt: 1890,
    facing: 'East Facing (Surya Dwar)',
    estimatedCost: 4250000,
    vastuScore: 96,
    imageThumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDbP3fqHij1I7vX0zXYbDAuIxDftaHSJ1v96ZBUJOmzJ3MAN_K0ZTyYzCYht2AuXgtqSsrixU82zkhYmLIHkl8S16dBcrtspxwvHLNionlfz4wstjrjCp1q1FtucGegtU5upMSwJGcMV5G2TTj8s5-7QjpjX3HFUK8wGT0EsDSP7PiKPEUjKP4gcclrcZ2pUEEVKt3j4rSPyaX3vsdDv26V9PdA7feyF6zCsccCyg4E5tusa5dpjzvBN1CsHUah8iF9rN8',
    blueprintSvgUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC_BDqsoOnROVdTTmvofIegsnPlqgsKtOct4RRU6cPYMMw7YQGTNFf1yk-G8v22_z7o2Jffcuqe38csvbouYDuZEN_Oz1D8O90XozcWyEuQ96GbxwFRsLcPQjlwy8U0dE1mL07jyQIa_Bb49pvGQjKnDWJIwQs3EcCBJfzVa3bpJrgdX5oz-N1TggfzbP_kHsFgPJ0qASIqiUTIOuU5ozEiVhuRy7a_KXYfeyk92k7jitd59zV23o3nYA',
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    poojaRoom: true,
    carParks: 2,
    features: ['Pooja in North-East (Ishan)', 'Kitchen in South-East (Agni)', 'Master Bedroom in South-West (Nairuthi)', 'Double-Height Living Hall'],
    dimensions: {
      living: '18 x 15 ft',
      kitchen: '12 x 10 ft',
      masterBed: '16 x 14 ft',
      bed2: '14 x 12 ft',
      bed3: '13 x 11 ft',
      pooja: '8 x 6 ft',
    },
  },
  {
    id: 'fp-102',
    title: 'Anandam Contemporary Courtyard',
    bhk: '4 BHK Luxury Villa',
    floors: 'G+2 Triplex',
    builtUpAreaSqFt: 3400,
    carpetAreaSqFt: 2950,
    facing: 'North Facing (Kubera Dwar)',
    estimatedCost: 6850000,
    vastuScore: 92,
    imageThumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCINW28oASyDlbJTsBA_6G_eA1eXdQa6TFvJtBZ2diOWvdm3DHe6jEq6qEqpEU--GXj3-GUeBOhiHEZ21QpeN3YaqvvnRIHxiAUWxO9Z8vebaYtVPilM58cjqlsF-TfDVVk0sOlNa7UUrM3ll10eGx1dKSIwhVBPDD8z_mhK0ib3RpwOWroJCpCRZNZ76dxBkSddaJ2O9O5nCpjrK6_SyohVFevfADtgzmWpoTQwd4ZVaCOq3iVptfQrQ',
    blueprintSvgUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC_BDqsoOnROVdTTmvofIegsnPlqgsKtOct4RRU6cPYMMw7YQGTNFf1yk-G8v22_z7o2Jffcuqe38csvbouYDuZEN_Oz1D8O90XozcWyEuQ96GbxwFRsLcPQjlwy8U0dE1mL07jyQIa_Bb49pvGQjKnDWJIwQs3EcCBJfzVa3bpJrgdX5oz-N1TggfzbP_kHsFgPJ0qASIqiUTIOuU5ozEiVhuRy7a_KXYfeyk92k7jitd59zV23o3nYA',
    bedrooms: 4,
    bathrooms: 5,
    balconies: 3,
    poojaRoom: true,
    carParks: 2,
    features: ['Central Brahmasthan Sky Courtyard', 'Home Theatre Lounge', 'Private Lift Provision', 'EV Ready 2-Car Garage'],
    dimensions: {
      living: '22 x 18 ft',
      kitchen: '14 x 12 ft',
      masterBed: '18 x 16 ft',
      bed2: '16 x 14 ft',
      bed3: '15 x 13 ft',
      pooja: '10 x 8 ft',
    },
  },
  {
    id: 'fp-103',
    title: 'Sukhda Compact Urban Residence',
    bhk: '2 BHK',
    floors: 'G+1',
    builtUpAreaSqFt: 1550,
    carpetAreaSqFt: 1280,
    facing: 'North-East Facing',
    estimatedCost: 3100000,
    vastuScore: 94,
    imageThumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDm55nkPPafKROm44aMkKuR3bAue2Tp4icsLPSEczHvuJrPaaGEyALcyLTaGEj5Oo0WyM7_pXdogJ0-_4cXREjS6lI-sq8FNGnA40NSm_0fZuo3PnYdXjL3Q_e4omSrfBhPwOh0OUArjvtdXiGgq2j6ewa9UCUIeAySKHbHjaaSiXVpzpZJdECUMPT35HpAE9KNAzXrSTG9A2U_44JLfnJfgMTrFP8U82Aj9eORev1zNvLdr2fg9wDAq0Xb29Ee4YNE_6A',
    blueprintSvgUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC_BDqsoOnROVdTTmvofIegsnPlqgsKtOct4RRU6cPYMMw7YQGTNFf1yk-G8v22_z7o2Jffcuqe38csvbouYDuZEN_Oz1D8O90XozcWyEuQ96GbxwFRsLcPQjlwy8U0dE1mL07jyQIa_Bb49pvGQjKnDWJIwQs3EcCBJfzVa3bpJrgdX5oz-N1TggfzbP_kHsFgPJ0qASIqiUTIOuU5ozEiVhuRy7a_KXYfeyk92k7jitd59zV23o3nYA',
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    poojaRoom: true,
    carParks: 1,
    features: ['Optimal 30x40 Plot Fit', 'Modular Utility Balcony', 'Sunlit Cross-Ventilation', 'Low Maintenance Structure'],
    dimensions: {
      living: '15 x 13 ft',
      kitchen: '10 x 9 ft',
      masterBed: '14 x 12 ft',
      bed2: '12 x 11 ft',
      pooja: '6 x 5 ft',
    },
  },
  {
    id: 'fp-104',
    title: 'Rajvilas Heritage Haveli (5 BHK)',
    bhk: '5 BHK Luxury Villa',
    floors: 'G+2',
    builtUpAreaSqFt: 4800,
    carpetAreaSqFt: 4150,
    facing: 'East Facing',
    estimatedCost: 9800000,
    vastuScore: 98,
    imageThumbnail:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDbP3fqHij1I7vX0zXYbDAuIxDftaHSJ1v96ZBUJOmzJ3MAN_K0ZTyYzCYht2AuXgtqSsrixU82zkhYmLIHkl8S16dBcrtspxwvHLNionlfz4wstjrjCp1q1FtucGegtU5upMSwJGcMV5G2TTj8s5-7QjpjX3HFUK8wGT0EsDSP7PiKPEUjKP4gcclrcZ2pUEEVKt3j4rSPyaX3vsdDv26V9PdA7feyF6zCsccCyg4E5tusa5dpjzvBN1CsHUah8iF9rN8',
    blueprintSvgUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC_BDqsoOnROVdTTmvofIegsnPlqgsKtOct4RRU6cPYMMw7YQGTNFf1yk-G8v22_z7o2Jffcuqe38csvbouYDuZEN_Oz1D8O90XozcWyEuQ96GbxwFRsLcPQjlwy8U0dE1mL07jyQIa_Bb49pvGQjKnDWJIwQs3EcCBJfzVa3bpJrgdX5oz-N1TggfzbP_kHsFgPJ0qASIqiUTIOuU5ozEiVhuRy7a_KXYfeyk92k7jitd59zV23o3nYA',
    bedrooms: 5,
    bathrooms: 6,
    balconies: 4,
    poojaRoom: true,
    carParks: 3,
    features: ['Grand Traditional Jharokha Balcony', 'Dedicated Temple Sanctum', 'Terrace Pergola & Infinity Jacuzzi', 'Servant Quarters with Separate Entry'],
    dimensions: {
      living: '26 x 20 ft',
      kitchen: '16 x 14 ft',
      masterBed: '20 x 18 ft',
      bed2: '18 x 15 ft',
      bed3: '16 x 14 ft',
      pooja: '12 x 10 ft',
    },
  },
];

export const INITIAL_FLOOR_PLANS = MOCK_FLOOR_PLANS;

export const INTERIOR_SWAP_ITEMS: InteriorItemOption[] = [
  // Furniture
  {
    id: 'fur-1',
    name: 'Nordic Cream Bouclé Sectional',
    category: 'Furniture',
    price: 68000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC6oODc7kZHLHbTo6SshNp92v4-yyjCHcpzV8lMJbvpw-TLfkQyCuMqmT0yvI-RlC7fayBqA4gmfFLFnF47ywIC8P-_xGcVYlvCf53mwyZtJ7dl1FX6wj3I3421HCEXmSzaZr6p91rW9WfasGk3t0EKIBT1dhvjlo-udqe9C2y_sFVuqlP0ywxbyQntV5aQlsOm1J3O3EfUPL0QmD5JadubRa5gjn09tizGGsUOaVIeBAFsoAWcVqhh6Q',
    description: 'High resilience foam with stain-resistant textured cream upholstery.',
  },
  {
    id: 'fur-2',
    name: 'Mid-Century Teak Armchair',
    category: 'Furniture',
    price: 24500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuASp05-W8LEGhAD-s9YAZ-B46hE2qeklCXBBDrSgun-aMdPw37DrWNgu2_FiqmArLCJpbIJu0GIvIZ5A6qrJv03zMDh1w_cIVhuzdiXTA7BNrei9djmd_GyajnKR56Bjh2G1E087cEHVt2vr-b0r20REGgAg5W1MNFNTizCBUT4esX_XAXPYzuHC9WLpzXE11eIn2VAKz9cNxVwa_dGzjg29aERzffKKNbWRrs5kXHP4HMf7RU86LHfAg',
    description: 'Solid CP teak wood frame with full-grain cognac leather cushion.',
  },
  {
    id: 'fur-3',
    name: 'Tempered Glass & Oak Coffee Table',
    category: 'Furniture',
    price: 18500,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBOG1EKrmRk0YrR5PxxAlejBrckSm8JMxenoWYRJEuA5vkX05t63S06w_HM1WY0AxSIq4P15hakuYb0xfWDuaAtgkB9Pa34izMWbpo6uJUCU1jrrVbM4y6LLwESbwwW-QPVuGgo6mlnEnTd7FtxQIEQVVRO9FW44BChK3bGTW2dc8eEJS-Jnc0TTzMu_xEujzqSKcJAcAhVd2si5b2a8iVKoO2dSy21Hbew2kxYuj4Npaz_GWkCqcyvg',
    description: '10mm beveled glass top with sculpted white oak under-shelf.',
  },
  {
    id: 'fur-4',
    name: 'Hand-Tufted Jute & Wool Rug',
    category: 'Furniture',
    price: 14200,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCLXj37EXNQRIUN1UpDYAu5mvs4B9RgMMIOTISCtyRJEAPE0vBTbC_5SZI01t8AZpBkZt7eIDdp90RfGQgIHw15LrhYiG8spudxbaS2kCsWOLxAoFw5XbodsecMoRVvOAJWDXqjYtZ2alCk68uyLNvyfmLmnClvcCmRpuclWCwMwDDeuxJJ18rRv9SQvhpM1_RuXLHJyeC23xEPjIuQcRV9P_v1xm-rwpTwNpZOQQPfwIxs1qmLlDSMGQ',
    description: 'Bhadohi hand-knotted 8x10 ft geometric textured earth rug.',
  },
  {
    id: 'fur-5',
    name: 'Walnut & Brass Fluted Console',
    category: 'Furniture',
    price: 32000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCDcQntYE9X_SGrjhF9xz3nwp8b25QFhtyS6EmVzSgXxJ-fRqb61q2Wa_ANfmHkQMtoFiSug6P7tJhQHibCo_etGM8g0tRLlqF3dRDPQvyRpvWJBRO0ayNxBQRtd0eqXRyqEIiCVm0tkjU7HDBeNAXhq0Zwv7kVPy8WPK6cT0Bl-RdgX_T6_Pa6MrrBKjyNvDMQZmp9yGghflYS_oRsm_9eMajypwD1gcpMuudl7gcFhCxPl_1emDUIYQ',
    description: 'Modern media credenza with wire-management ports and soft-close drawers.',
  },

  // Paint
  {
    id: 'pnt-1',
    name: 'Royale Warm Sand (L104)',
    category: 'Paint',
    price: 18000,
    imageUrl: '',
    colorHex: '#F2E8DC',
    description: 'Velvet smooth sheen, anti-fungal, zero VOC luxury emulsion.',
  },
  {
    id: 'pnt-2',
    name: 'Terracotta Earth (D118)',
    category: 'Paint',
    price: 19500,
    imageUrl: '',
    colorHex: '#C86D51',
    description: 'Warm traditional Indian clay tone with subtle mineral texture.',
  },
  {
    id: 'pnt-3',
    name: 'Olive Sage Whisper (M302)',
    category: 'Paint',
    price: 18500,
    imageUrl: '',
    colorHex: '#8C9A8E',
    description: 'Calming biotic green for bedrooms and meditation corners.',
  },
  {
    id: 'pnt-4',
    name: 'Kashmiri Saffron Ivory (K002)',
    category: 'Paint',
    price: 21000,
    imageUrl: '',
    colorHex: '#FFF2DB',
    description: 'High-luminance warmth certified for Vastu North-East illumination.',
  },

  // Flooring
  {
    id: 'flr-1',
    name: 'Italian Botticino Marble (Polished)',
    category: 'Flooring',
    price: 145000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuATin6RRhONz95vvieUiD2MCBVOzh7gEflKbpqN8FOWNo-80hIYTHjulVn688np7V2jDnqoMVH1zDa4o2Q2_V7MFf8NoykjMIQakmbBU5oYhPWgXx_71sPL6CUrQDgwH6XQzRK_TUVH1OUjT4dBZo8mhRt_xBKQszByTV4OskA2yIZCoactaJFeCABw47fHnJWJMESRi8BbAJB0wtv2-rDrhoS73Mcbc0QfgBlRF0b4lGAfNhMo1DcOHQ',
    description: 'Imported mirror-finish beige Italian marble slabs with mirror shine.',
  },
  {
    id: 'flr-2',
    name: 'Kajaria 4x2 ft Glazed Vitrified Tiles',
    category: 'Flooring',
    price: 65000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCOEq3j6OYEdDrKwCcWgru1kYowo4P8rsZG3IjjySZ0x-FTjkQrqMSkdv_RCrARHwCTmObpSXL4d5ePGp0OjGjAPK5GzGGvnBhjP8DTGFJx-GtwG7eFLEFqzXl59Cb47w4d53Ad0Q-FHid6awa7XrAuK3nBVQZJiwQNfGG8YxPxyx7GEVxjAj0HnDRfEKiS1FPLLeYs8hZe6lSnzb6tVBcJ5Vx0-Y_V4q2q871eWtbHNl4izh_l9HH2NA',
    description: 'High-traffic scratch resistant nano-polished porcelain tiles.',
  },
  {
    id: 'flr-3',
    name: 'Engineered Teak Herringbone Parquet',
    category: 'Flooring',
    price: 110000,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuATin6RRhONz95vvieUiD2MCBVOzh7gEflKbpqN8FOWNo-80hIYTHjulVn688np7V2jDnqoMVH1zDa4o2Q2_V7MFf8NoykjMIQakmbBU5oYhPWgXx_71sPL6CUrQDgwH6XQzRK_TUVH1OUjT4dBZo8mhRt_xBKQszByTV4OskA2yIZCoactaJFeCABw47fHnJWJMESRi8BbAJB0wtv2-rDrhoS73Mcbc0QfgBlRF0b4lGAfNhMo1DcOHQ',
    description: 'Multi-layer water-sealed genuine Burmese teak wood blocks.',
  },

  // Lighting
  {
    id: 'lit-1',
    name: 'Curved Brass Minimalist Chandelier',
    category: 'Lighting',
    price: 36000,
    imageUrl: '',
    description: '3000K warm diffuse glow with brushed brass finish.',
  },
  {
    id: 'lit-2',
    name: 'Recessed Architectural COB Spotlights (Set of 8)',
    category: 'Lighting',
    price: 18000,
    imageUrl: '',
    description: 'High CRI 95+ anti-glare focus lights for walls & art pieces.',
  },
  {
    id: 'lit-3',
    name: 'Smart RGBW Cove Mood Light Strips',
    category: 'Lighting',
    price: 12500,
    imageUrl: '',
    description: 'Continuous hidden perimeter illumination with voice/app automation.',
  },
];

export const ROOM_RENDER_MAP: Record<InteriorRoomType, string> = {
  'Living Room': livingPanorama,
  'Master Bedroom': masterBedPanorama,
  'Modular Kitchen': kitchenPanorama,
  'Pooja Room': poojaMandirNiche || poojaPanorama,
  'Kids Room': kidsPanorama,
  Bathroom: bathroomLuxury,
  Balcony: balconyPanorama,
  'Study & Office': livingMinimalist,
  'Dining Area': kitchenPanorama,
};

export const getRoomStyleRender = (room: InteriorRoomType, theme: string): string => {
  if (room === 'Pooja Room') {
    return poojaMandirNiche || poojaPanorama;
  }
  if (room === 'Bathroom') {
    return bathroomLuxury;
  }
  if (room === 'Living Room') {
    if (theme === 'Traditional') return livingTraditional;
    if (theme === 'Minimalist') return livingMinimalist;
    if (theme === 'Luxury Contemporary') return livingPanorama;
    return livingPanorama;
  }
  if (room === 'Master Bedroom') {
    return masterBedPanorama;
  }
  if (room === 'Modular Kitchen' || room === 'Dining Area') {
    return kitchenPanorama;
  }
  if (room === 'Balcony') {
    return balconyPanorama;
  }
  if (room === 'Kids Room') {
    return kidsPanorama;
  }
  if (room === 'Study & Office') {
    return livingMinimalist;
  }
  return ROOM_RENDER_MAP[room] || livingPanorama;
};

export const ROOM_HOTSPOTS_MAP: Record<InteriorRoomType, WalkthroughHotspot[]> = {
  'Living Room': [
    { id: 'hs-1', targetRoom: 'Modular Kitchen', label: 'Kitchen & Dining', topPercent: 38, leftPercent: 32, direction: 'up' },
    { id: 'hs-2', targetRoom: 'Balcony', label: 'Verandah / Patio', topPercent: 58, leftPercent: 68, direction: 'forward' },
    { id: 'hs-3', targetRoom: 'Pooja Room', label: 'Pooja Mandir (NE)', topPercent: 44, leftPercent: 82, direction: 'right' },
    { id: 'hs-4', targetRoom: 'Master Bedroom', label: 'Master Suite (SW)', topPercent: 52, leftPercent: 18, direction: 'left' },
  ],
  'Pooja Room': [
    { id: 'hs-p1', targetRoom: 'Living Room', label: 'Living Hall & Foyer', topPercent: 50, leftPercent: 20, direction: 'left' },
    { id: 'hs-p2', targetRoom: 'Dining Area', label: 'Dining Space', topPercent: 48, leftPercent: 78, direction: 'right' },
  ],
  'Balcony': [
    { id: 'hs-b1', targetRoom: 'Living Room', label: 'Living Hall', topPercent: 50, leftPercent: 25, direction: 'left' },
    { id: 'hs-b2', targetRoom: 'Master Bedroom', label: 'Master Bedroom', topPercent: 50, leftPercent: 75, direction: 'right' },
  ],
  'Modular Kitchen': [
    { id: 'hs-k1', targetRoom: 'Dining Area', label: 'Dining Area', topPercent: 48, leftPercent: 28, direction: 'left' },
    { id: 'hs-k2', targetRoom: 'Living Room', label: 'Living Hall', topPercent: 48, leftPercent: 72, direction: 'right' },
  ],
  'Master Bedroom': [
    { id: 'hs-m1', targetRoom: 'Balcony', label: 'Private Balcony', topPercent: 50, leftPercent: 30, direction: 'left' },
    { id: 'hs-m2', targetRoom: 'Living Room', label: 'Main Hall', topPercent: 50, leftPercent: 70, direction: 'right' },
  ],
  'Kids Room': [
    { id: 'hs-kd1', targetRoom: 'Living Room', label: 'Living Room', topPercent: 50, leftPercent: 50, direction: 'up' },
  ],
  'Bathroom': [
    { id: 'hs-bt1', targetRoom: 'Master Bedroom', label: 'Master Bedroom', topPercent: 50, leftPercent: 50, direction: 'up' },
  ],
  'Study & Office': [
    { id: 'hs-so1', targetRoom: 'Living Room', label: 'Living Room', topPercent: 50, leftPercent: 50, direction: 'up' },
  ],
  'Dining Area': [
    { id: 'hs-da1', targetRoom: 'Modular Kitchen', label: 'Kitchen', topPercent: 50, leftPercent: 30, direction: 'left' },
    { id: 'hs-da2', targetRoom: 'Living Room', label: 'Living Room', topPercent: 50, leftPercent: 70, direction: 'right' },
  ],
};

export const INITIAL_HOTSPOTS: WalkthroughHotspot[] = ROOM_HOTSPOTS_MAP['Living Room'];

export const VASTU_ZONES_DATA: VastuZoneInfo[] = [
  { id: 'v-1', direction: 'North-East (Ishan)', room: 'Pooja Room & Mandir', element: 'Water (Jal)', ruler: 'Lord Shiva & Jupiter', suitability: 'Pooja Room, Underground Water Tank, Main Gate', status: 'compliant', score: 100 },
  { id: 'v-2', direction: 'South-East (Agni)', room: 'Modular Kitchen (Hob)', element: 'Fire (Agni)', ruler: 'Lord Agni & Venus', suitability: 'Kitchen Hob, Inverter / Electric Meter, Geyser', status: 'compliant', score: 98 },
  { id: 'v-3', direction: 'South-West (Nairutya)', room: 'Master Bedroom Suite', element: 'Earth (Prithvi)', ruler: 'Lord Nairuthi & Rahu', suitability: 'Master Bedroom, Head of Family, Heavy Wardrobes', status: 'compliant', score: 100 },
  { id: 'v-4', direction: 'North-West (Vayu)', room: 'Guest Bedroom & Store', element: 'Air (Vayu)', ruler: 'Lord Vayu & Moon', suitability: 'Guest Room, Finished Goods, Septic Tank, Parking', status: 'minor-dosha', score: 92 },
  { id: 'v-5', direction: 'East (Surya)', room: 'Living Hall & Balcony', element: 'Solar (Sun)', ruler: 'Lord Indra', suitability: 'Living Room, Balcony, Main Entrance, Children Study', status: 'compliant', score: 95 },
  { id: 'v-6', direction: 'North (Kubera)', room: 'Foyer & Financial Safe', element: 'Water / Wealth', ruler: 'Lord Kubera & Mercury', suitability: 'Locker / Safe, Open Green Lawn, Foyer, Office Desk', status: 'compliant', score: 96 },
  { id: 'v-7', direction: 'South (Yama)', room: 'Staircase & Storage', element: 'Earth / Fire', ruler: 'Lord Yama & Mars', suitability: 'Bedrooms, High Walls, Heavy Storage, Overhead Tank', status: 'compliant', score: 90 },
  { id: 'v-8', direction: 'West (Varuna)', room: 'Children Study Room', element: 'Air / Space', ruler: 'Lord Varuna & Saturn', suitability: 'Dining Room, Children Bedroom, Study Table facing East', status: 'minor-dosha', score: 88 },
  { id: 'v-9', direction: 'Center (Brahmasthan)', room: 'Open Sky Courtyard', element: 'Space (Akash)', ruler: 'Lord Brahma', suitability: 'Open Courtyard, Light Flooring, Free from Pillars', status: 'compliant', score: 95 },
];

export const VASTU_DIRECTION_DATA = VASTU_ZONES_DATA;

export const MOCK_MATERIAL_GRADES: MaterialGrade[] = [
  {
    id: 'mat-1',
    category: 'Steel',
    brand: 'Tata Tiscon',
    grade: 'Fe 550D Super Ductile',
    isCode: 'IS 1786:2008 Certified',
    testResults: 'Tensile Strength: 585 N/mm² (Pass)',
    description: 'Primary billet, earthquake resistant, corrosion resistant rib design with GreenPro Gold.',
  },
  {
    id: 'mat-2',
    category: 'Steel',
    brand: 'JSW Neosteel',
    grade: 'Fe 550D TMT',
    isCode: 'IS 1786 Certified',
    testResults: 'Elongation: 18.5% (Pass)',
    description: 'Pure iron ore, thermo-mechanically treated for high bond strength.',
  },
  {
    id: 'mat-3',
    category: 'Cement',
    brand: 'UltraTech Cement',
    grade: 'Super OPC 53 Grade',
    isCode: 'IS 12269 Certified',
    testResults: '28-Day Strength: 58.2 MPa (Pass)',
    description: 'High initial strength, water-repellent micro-particles for RCC slabs.',
  },
  {
    id: 'mat-4',
    category: 'Cement',
    brand: 'ACC Concrete Plus',
    grade: 'PPC Weather Resistant',
    isCode: 'IS 1489 Certified',
    testResults: '28-Day Strength: 42.5 MPa (Pass)',
    description: 'Engineered for smooth plastering and crack resistance.',
  },
  {
    id: 'mat-5',
    category: 'Bricks & Blocks',
    brand: 'Siporex / Aerocon',
    grade: 'AAC Autoclaved Aerated Blocks',
    isCode: 'IS 2185 (Part 3)',
    testResults: 'Compressive Strength: 4.2 N/mm²',
    description: 'Lightweight thermal insulating blocks, saves 30% air-conditioning electricity.',
  },
  {
    id: 'mat-6',
    category: 'Plumbing & Pipes',
    brand: 'Astral Pipes',
    grade: 'Silencio Low Noise CPVC',
    isCode: 'IS 15778 Certified',
    testResults: 'Burst Pressure: 32 Bar (Pass)',
    description: 'Lead-free, hot & cold water durable potable plumbing conduits.',
  },
  {
    id: 'mat-7',
    category: 'Electrical',
    brand: 'Havells / Polycab',
    grade: 'FR-LSH Low Smoke Halogen Flame Retardant',
    isCode: 'IS 694 Certified',
    testResults: 'Oxygen Index: >29% (Fireproof)',
    description: '99.97% electrolytic pure copper conductor wires for maximum home safety.',
  },
];

export const MATERIAL_GRADES = MOCK_MATERIAL_GRADES;

export const MOCK_PAYMENT_MILESTONES: PaymentMilestone[] = [
  {
    id: 'ms-1',
    title: 'Booking & Architectural Blueprint Sanction (10%)',
    percentage: 10,
    amount: 425000,
    status: 'completed',
    description: '2D working drawings, 3D model, soil survey report, municipal submission.',
  },
  {
    id: 'ms-2',
    title: 'Foundation & Plinth Beam Casting (20%)',
    percentage: 20,
    amount: 850000,
    status: 'completed',
    description: 'Excavation, anti-termite chemical barrier, footing cage, plinth beam concrete pour.',
  },
  {
    id: 'ms-3',
    title: 'Ground Floor RCC Slab Casting (20%)',
    percentage: 20,
    amount: 850000,
    status: 'due',
    description: 'Columns casting, formwork shuttering, Fe 550D rebar cage, M25 concrete curing.',
  },
  {
    id: 'ms-4',
    title: 'First Floor Slab & Red Brick Masonry (20%)',
    percentage: 20,
    amount: 850000,
    status: 'upcoming',
    description: 'First floor roof casting, red clay brick / AAC block wall partitions, lintels.',
  },
  {
    id: 'ms-5',
    title: 'Plastering, Electrical & Plumbing Lines (15%)',
    percentage: 15,
    amount: 637500,
    status: 'upcoming',
    description: 'Internal gypsum / sand plaster, concealed CPVC & conduit wiring, water proofing.',
  },
  {
    id: 'ms-6',
    title: 'Flooring, Painting & Modular Joinery (10%)',
    percentage: 10,
    amount: 425000,
    status: 'upcoming',
    description: 'Italian marble / vitrified tiles laying, Asian Paints Royale 3-coat, kitchen cabinets.',
  },
  {
    id: 'ms-7',
    title: 'Final Handover & Deep Cleaning (5%)',
    percentage: 5,
    amount: 212500,
    status: 'upcoming',
    description: 'Deep sanitary cleaning, Occupancy Certificate handover, key ceremony.',
  },
];

export const PAYMENT_MILESTONES = MOCK_PAYMENT_MILESTONES;

export const MOCK_CUSTOMISATION_TICKETS: CustomisationTicket[] = [
  {
    id: 'tick-1',
    title: 'Shift Pooja Room to North-East Ishanya Konam',
    description: 'Please realign the pooja mandir entrance to face West so prayer is offered facing East with marble jali screen.',
    status: 'approved',
    createdAt: '2 days ago',
    assignedArchitect: 'Ar. Ananya Deshmukh',
  },
  {
    id: 'tick-2',
    title: 'Add Double-Height 18ft Living Room Ceiling',
    description: 'Merge 1st floor cutout above living room for chandelier suspension and high clerestory windows.',
    status: 'blueprint-revised',
    createdAt: '1 day ago',
    assignedArchitect: 'Ar. Ananya Deshmukh',
  },
  {
    id: 'tick-3',
    title: 'Convert 4th Bedroom into Sound-Insulated Home Theatre',
    description: 'Add acoustic wall batten panelling, false ceiling cove lighting, and 7.1 speaker conduit box.',
    status: 'under-review',
    createdAt: '3 hours ago',
    assignedArchitect: 'Ar. Vikramaditya Rao',
  },
];

export const MOCK_ARCHITECTS: ArchitectProfile[] = [
  {
    id: 'arch-1',
    name: 'Ar. Ananya Deshmukh',
    coaNumber: 'CA/2012/58941',
    coaRegistrationNo: 'CA/2012/58941',
    experienceYears: 14,
    specialisation: 'Vastu Compliant Luxury Villas & Biophilic Design',
    rating: 4.9,
    reviewsCount: 128,
    completedProjects: 142,
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCAf4-B8bWcTc6sjsKoAShFl5J_vHhR2TsfHGp0yHzOVmRJ1jX3OasywouNap26NZa6JBMU4Gu4FP56UIz6HSxdrIrFaHcQKpGMpLi9_mhqaeKVrw1_ssxHGgH3SlGhFXTfbosYgpuqTZ-VAMh6pLqMhhFHg66_pc-N9vOH7cNBAAfwY4bHaJwxJGLkxNaYIQEI7WIsQEurGrsoLzSxPdebMAtnshgRQZN6kCeUaa6Wh6bzrEJ7gczw6w',
    portfolioImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDbP3fqHij1I7vX0zXYbDAuIxDftaHSJ1v96ZBUJOmzJ3MAN_K0ZTyYzCYht2AuXgtqSsrixU82zkhYmLIHkl8S16dBcrtspxwvHLNionlfz4wstjrjCp1q1FtucGegtU5upMSwJGcMV5G2TTj8s5-7QjpjX3HFUK8wGT0EsDSP7PiKPEUjKP4gcclrcZ2pUEEVKt3j4rSPyaX3vsdDv26V9PdA7feyF6zCsccCyg4E5tusa5dpjzvBN1CsHUah8iF9rN8',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCINW28oASyDlbJTsBA_6G_eA1eXdQa6TFvJtBZ2diOWvdm3DHe6jEq6qEqpEU--GXj3-GUeBOhiHEZ21QpeN3YaqvvnRIHxiAUWxO9Z8vebaYtVPilM58cjqlsF-TfDVVk0sOlNa7UUrM3ll10eGx1dKSIwhVBPDD8z_mhK0ib3RpwOWroJCpCRZNZ76dxBkSddaJ2O9O5nCpjrK6_SyohVFevfADtgzmWpoTQwd4ZVaCOq3iVptfQrQ',
    ],
  },
  {
    id: 'arch-2',
    name: 'Ar. Vikramaditya Rao',
    coaNumber: 'CA/2008/42110',
    coaRegistrationNo: 'CA/2008/42110',
    experienceYears: 18,
    specialisation: 'Modern Minimalist G+3, Basements & EV Infrastructure',
    rating: 4.85,
    reviewsCount: 215,
    completedProjects: 230,
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCRPj4weFgorB3KKOfHn0bImNssfpceb17aMDxud-cdHk6yqn9QLamlJ5qh5C-4BXFH6UCF2DbtXfnc2mWODl0w2R42v6d8Zup-aCrt6EuLPGawf7cvgcQN7pZ_CR_13_z5TsJtvKB8Vq1enLIR3YAPA1cuEks-sZ2qfN4pm8IvPBj3t5AQPOKBxPJc8166I3PZ-UF2e88Dl7ybEW4WaG9RvytMy3GphRqDJRTe9NQqwqavJgTIoglXWA',
    portfolioImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDm55nkPPafKROm44aMkKuR3bAue2Tp4icsLPSEczHvuJrPaaGEyALcyLTaGEj5Oo0WyM7_pXdogJ0-_4cXREjS6lI-sq8FNGnA40NSm_0fZuo3PnYdXjL3Q_e4omSrfBhPwOh0OUArjvtdXiGgq2j6ewa9UCUIeAySKHbHjaaSiXVpzpZJdECUMPT35HpAE9KNAzXrSTG9A2U_44JLfnJfgMTrFP8U82Aj9eORev1zNvLdr2fg9wDAq0Xb29Ee4YNE_6A',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDbP3fqHij1I7vX0zXYbDAuIxDftaHSJ1v96ZBUJOmzJ3MAN_K0ZTyYzCYht2AuXgtqSsrixU82zkhYmLIHkl8S16dBcrtspxwvHLNionlfz4wstjrjCp1q1FtucGegtU5upMSwJGcMV5G2TTj8s5-7QjpjX3HFUK8wGT0EsDSP7PiKPEUjKP4gcclrcZ2pUEEVKt3j4rSPyaX3vsdDv26V9PdA7feyF6zCsccCyg4E5tusa5dpjzvBN1CsHUah8iF9rN8',
    ],
  },
];

export const ARCHITECT_PROFILES = MOCK_ARCHITECTS;

export const MOCK_NEARBY_PROJECTS: NearbySampleHome[] = [
  {
    id: 'nb-1',
    title: 'The Terracotta Breeze Villa',
    location: 'Sarjapur Road, Bengaluru',
    city: 'Bengaluru',
    distanceKm: 3.4,
    bhk: '3 BHK Duplex (G+1)',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDbP3fqHij1I7vX0zXYbDAuIxDftaHSJ1v96ZBUJOmzJ3MAN_K0ZTyYzCYht2AuXgtqSsrixU82zkhYmLIHkl8S16dBcrtspxwvHLNionlfz4wstjrjCp1q1FtucGegtU5upMSwJGcMV5G2TTj8s5-7QjpjX3HFUK8wGT0EsDSP7PiKPEUjKP4gcclrcZ2pUEEVKt3j4rSPyaX3vsdDv26V9PdA7feyF6zCsccCyg4E5tusa5dpjzvBN1CsHUah8iF9rN8',
    status: 'Completed & Handed Over',
  },
  {
    id: 'nb-2',
    title: 'Aura Greenstone Mansion',
    location: 'Gachibowli Financial District, Hyderabad',
    city: 'Hyderabad',
    distanceKm: 5.8,
    bhk: '4 BHK Luxury Courtyard (G+2)',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCINW28oASyDlbJTsBA_6G_eA1eXdQa6TFvJtBZ2diOWvdm3DHe6jEq6qEqpEU--GXj3-GUeBOhiHEZ21QpeN3YaqvvnRIHxiAUWxO9Z8vebaYtVPilM58cjqlsF-TfDVVk0sOlNa7UUrM3ll10eGx1dKSIwhVBPDD8z_mhK0ib3RpwOWroJCpCRZNZ76dxBkSddaJ2O9O5nCpjrK6_SyohVFevfADtgzmWpoTQwd4ZVaCOq3iVptfQrQ',
    status: 'Finishing Stage (90%)',
  },
];

export const NEARBY_SAMPLE_HOMES = MOCK_NEARBY_PROJECTS;

export const MOCK_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Karthik & Sneha Iyer',
    location: 'Sarjapur, Bengaluru',
    bhk: '3 BHK Villa',
    rating: 5,
    date: 'July 2026',
    comment: 'The 3D walkthrough was 100% accurate to how our home was built. The Vastu engine helped us place our Pooja room in North-East effortlessly, and zero budget overruns!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    housePhoto:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDbP3fqHij1I7vX0zXYbDAuIxDftaHSJ1v96ZBUJOmzJ3MAN_K0ZTyYzCYht2AuXgtqSsrixU82zkhYmLIHkl8S16dBcrtspxwvHLNionlfz4wstjrjCp1q1FtucGegtU5upMSwJGcMV5G2TTj8s5-7QjpjX3HFUK8wGT0EsDSP7PiKPEUjKP4gcclrcZ2pUEEVKt3j4rSPyaX3vsdDv26V9PdA7feyF6zCsccCyg4E5tusa5dpjzvBN1CsHUah8iF9rN8',
  },
  {
    id: 'rev-2',
    author: 'Sunil Reddy',
    location: 'Jubilee Hills, Hyderabad',
    bhk: '4 BHK Duplex',
    rating: 5,
    date: 'June 2026',
    comment: 'We did live video calls with Ar. Ananya directly inside the app, and made real-time customisation tickets. The escrow milestone release gave us complete peace of mind.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    housePhoto:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCINW28oASyDlbJTsBA_6G_eA1eXdQa6TFvJtBZ2diOWvdm3DHe6jEq6qEqpEU--GXj3-GUeBOhiHEZ21QpeN3YaqvvnRIHxiAUWxO9Z8vebaYtVPilM58cjqlsF-TfDVVk0sOlNa7UUrM3ll10eGx1dKSIwhVBPDD8z_mhK0ib3RpwOWroJCpCRZNZ76dxBkSddaJ2O9O5nCpjrK6_SyohVFevfADtgzmWpoTQwd4ZVaCOq3iVptfQrQ',
  },
];

export const MOCK_REFERENCE_IMAGES: ReferenceImage[] = [
  {
    id: 'ref-1',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCINW28oASyDlbJTsBA_6G_eA1eXdQa6TFvJtBZ2diOWvdm3DHe6jEq6qEqpEU--GXj3-GUeBOhiHEZ21QpeN3YaqvvnRIHxiAUWxO9Z8vebaYtVPilM58cjqlsF-TfDVVk0sOlNa7UUrM3ll10eGx1dKSIwhVBPDD8z_mhK0ib3RpwOWroJCpCRZNZ76dxBkSddaJ2O9O5nCpjrK6_SyohVFevfADtgzmWpoTQwd4ZVaCOq3iVptfQrQ',
    title: 'Warm Contemporary Courtyard Villa',
    detectedStyle: 'Contemporary Biophilic',
    detectedColors: ['#F5EFE6', '#6B4226', '#C5A059', '#3D342F'],
    materials: ['Exposed Wirecut Brick', 'Teak Wood Battens', 'Kota Stone'],
  },
  {
    id: 'ref-2',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDbP3fqHij1I7vX0zXYbDAuIxDftaHSJ1v96ZBUJOmzJ3MAN_K0ZTyYzCYht2AuXgtqSsrixU82zkhYmLIHkl8S16dBcrtspxwvHLNionlfz4wstjrjCp1q1FtucGegtU5upMSwJGcMV5G2TTj8s5-7QjpjX3HFUK8wGT0EsDSP7PiKPEUjKP4gcclrcZ2pUEEVKt3j4rSPyaX3vsdDv26V9PdA7feyF6zCsccCyg4E5tusa5dpjzvBN1CsHUah8iF9rN8',
    title: 'Heritage Chettinad & Vedic Manor',
    detectedStyle: 'Traditional Vedic Manor',
    detectedColors: ['#805533', '#FFF2DB', '#A73B24', '#2E2218'],
    materials: ['Athangudi Handmade Tiles', 'Burma Teak Pillars', 'Clay Mangalore Roof Tiles'],
  },
];
