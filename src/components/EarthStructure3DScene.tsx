import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Sparkles,
  Layers,
  Check,
  X,
  Shield,
  Info,
  ArrowUpRight,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  Eye,
  Box,
  Palette,
  Maximize2,
  Compass,
} from 'lucide-react';

export type ViewMode = 'perspective' | 'structure' | 'plan' | 'plinth' | 'cutaway';

export type TimeOfDay = 'dawn' | 'noon' | 'golden' | 'twilight';

export interface TimeOfDayPreset {
  id: TimeOfDay;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  skyColor: string;
  sunPosition: [number, number, number];
  sunColor: string;
  sunIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  interiorLightIntensity: number;
  fireGlowIntensity: number;
  shadowOpacity: number;
}

export const TIME_OF_DAY_PRESETS: Record<TimeOfDay, TimeOfDayPreset> = {
  dawn: {
    id: 'dawn',
    label: 'Morning Dawn',
    sublabel: '06:45 AM • Soft Rose & Lavender Haze',
    icon: <Sunrise size={16} />,
    skyColor: '#D1C2BA',
    sunPosition: [12, 4, 8],
    sunColor: '#FFE0C8',
    sunIntensity: 1.6,
    ambientColor: '#E6D7E8',
    ambientIntensity: 1.1,
    interiorLightIntensity: 0.8,
    fireGlowIntensity: 0.5,
    shadowOpacity: 0.4,
  },
  noon: {
    id: 'noon',
    label: 'High Noon',
    sublabel: '12:30 PM • Crisp Architectural Daylight',
    icon: <Sun size={16} />,
    skyColor: '#D8C3AC',
    sunPosition: [4, 18, 2],
    sunColor: '#FFFDF5',
    sunIntensity: 2.8,
    ambientColor: '#FFF8EC',
    ambientIntensity: 1.4,
    interiorLightIntensity: 0.3,
    fireGlowIntensity: 0.2,
    shadowOpacity: 0.75,
  },
  golden: {
    id: 'golden',
    label: 'Golden Hour',
    sublabel: '05:15 PM • Warm Amber Ray Filtering',
    icon: <Sunset size={16} />,
    skyColor: '#CFA888',
    sunPosition: [14, 6, 10],
    sunColor: '#FF9E43',
    sunIntensity: 3.2,
    ambientColor: '#FFDDB3',
    ambientIntensity: 1.3,
    interiorLightIntensity: 1.6,
    fireGlowIntensity: 1.2,
    shadowOpacity: 0.65,
  },
  twilight: {
    id: 'twilight',
    label: 'Twilight',
    sublabel: '07:45 PM • Deep Indigo & Accent Glow',
    icon: <Moon size={16} />,
    skyColor: '#2B2E3B',
    sunPosition: [-6, 3, -8],
    sunColor: '#6B8CBA',
    sunIntensity: 0.4,
    ambientColor: '#2B3248',
    ambientIntensity: 0.55,
    interiorLightIntensity: 3.2,
    fireGlowIntensity: 2.8,
    shadowOpacity: 0.3,
  },
};

export interface MaterialOption {
  id: string;
  name: string;
  color: string;
  roughness: number;
  metalness: number;
  pricePerSqFt: string;
  tag: string;
  description: string;
}

export const FLOOR_MATERIALS: MaterialOption[] = [
  {
    id: 'burnt-cotto',
    name: 'Burnt Cotto',
    color: '#9E472A',
    roughness: 0.82,
    metalness: 0.04,
    pricePerSqFt: '₹320/sq.ft',
    tag: 'Fired Clay Terracotta',
    description: 'Traditional kiln-fired earthen tile with artisanal color variation and high thermal porosity.',
  },
  {
    id: 'roman-travertine',
    name: 'Honed Roman Travertine',
    color: '#D4C4A8',
    roughness: 0.45,
    metalness: 0.12,
    pricePerSqFt: '₹680/sq.ft',
    tag: 'Porous Limestone',
    description: 'Cross-cut beige Italian travertine honed with matte micro-cement fill.',
  },
  {
    id: 'river-sand-plaster',
    name: 'River Sand Plaster',
    color: '#BAA792',
    roughness: 0.9,
    metalness: 0.02,
    pricePerSqFt: '₹240/sq.ft',
    tag: 'Natural Earthen Screed',
    description: 'Hydraulic lime and sieved Cauvery river sand floor with wax protective topcoat.',
  },
  {
    id: 'fluted-concrete',
    name: 'Fluted Concrete',
    color: '#6E7278',
    roughness: 0.7,
    metalness: 0.1,
    pricePerSqFt: '₹290/sq.ft',
    tag: 'Architectural Micro-Topping',
    description: 'Polymer-modified cast concrete with brushed linear texture for modern brutalist aesthetic.',
  },
  {
    id: 'dark-slate',
    name: 'Dark Slate',
    color: '#2F3337',
    roughness: 0.78,
    metalness: 0.18,
    pricePerSqFt: '₹440/sq.ft',
    tag: 'Kund Black Natural Cleft',
    description: 'Hand-split dense metamorphic slate offering deep dark contrast and cool underfoot feel.',
  },
];

export const WALL_MATERIALS: MaterialOption[] = [
  {
    id: 'river-sand-lime',
    name: 'River Sand Plaster',
    color: '#EFE5D8',
    roughness: 0.92,
    metalness: 0.01,
    pricePerSqFt: '₹140/sq.ft',
    tag: 'Breathable Earth Lime',
    description: 'Non-toxic breathable lime plaster that actively regulates indoor relative humidity.',
  },
  {
    id: 'fluted-concrete-wall',
    name: 'Fluted Concrete',
    color: '#82878D',
    roughness: 0.75,
    metalness: 0.08,
    pricePerSqFt: '₹310/sq.ft',
    tag: 'Vertical Formwork Relief',
    description: 'Board-formed ribbed concrete panels casting dramatic vertical shadow lines.',
  },
  {
    id: 'burnt-cotto-brick',
    name: 'Burnt Cotto Brick',
    color: '#8A3B22',
    roughness: 0.88,
    metalness: 0.02,
    pricePerSqFt: '₹260/sq.ft',
    tag: 'Exposed Wirecut Masonry',
    description: 'Deep crimson terracotta exposed brickwork with flush lime-pozzolana mortar joints.',
  },
  {
    id: 'roman-travertine-slab',
    name: 'Honed Roman Travertine',
    color: '#D8CAB4',
    roughness: 0.5,
    metalness: 0.1,
    pricePerSqFt: '₹720/sq.ft',
    tag: 'Bookmatched Stone Veneer',
    description: 'Large-format unfilled travertine slabs with subtle creamy striations.',
  },
  {
    id: 'dark-slate-cladding',
    name: 'Dark Slate Cladding',
    color: '#26292D',
    roughness: 0.85,
    metalness: 0.15,
    pricePerSqFt: '₹480/sq.ft',
    tag: 'Textured Feature Wall',
    description: 'Stacked thin-split charcoal slate strips creating a dramatic focal acoustic backdrop.',
  },
];

export interface HotspotInfo {
  id: string;
  title: string;
  category: 'Structural' | 'Material' | 'Lighting' | 'Joinery' | 'Daylight';
  position: [number, number, number];
  spec: string;
  dimensions: string;
  costImpact: string;
  leadTime: string;
  engineerNote: string;
}

export const HOTSPOTS_DATA: HotspotInfo[] = [
  {
    id: 'hs-roof-beam',
    title: 'Primary Teak Rafter Truss',
    category: 'Structural',
    position: [-2.5, 4.2, -1.8],
    spec: 'Grade A Burmese Teak wood (Tectona grandis), kiln-dried 12% moisture',
    dimensions: '200mm × 300mm section, 7.2m clear span',
    costImpact: '₹4,850 / running ft',
    leadTime: '3 Weeks',
    engineerNote: 'High flexural strength (MOR > 95 MPa). Treated with organic neem oil & polyurethane matte sealer.',
  },
  {
    id: 'hs-column-post',
    title: 'Load-Bearing Timber Column',
    category: 'Structural',
    position: [1.8, 1.8, -0.5],
    spec: 'Solid Sal/Teak Timber Post with concealed MS internal core flitch plate',
    dimensions: '250mm × 250mm solid square post',
    costImpact: '₹18,500 / column unit',
    leadTime: '2 Weeks',
    engineerNote: 'Carries tributary dead+live load of 42 kN. Anchor bolted into M25 grade RCC plinth footing.',
  },
  {
    id: 'hs-fireplace',
    title: 'Linear Basalt Hearth & Fireplace',
    category: 'Joinery',
    position: [-1.2, 0.6, -4.6],
    spec: 'Flamed Charcoal Basalt clad over refractory fireclay chamber with bio-ethanol burner',
    dimensions: '1800mm (W) × 450mm (D) × 900mm (H)',
    costImpact: '₹68,000 complete unit',
    leadTime: '10 Days',
    engineerNote: 'Zero-emission clean burn. Insulated with ceramic wool refractory backing.',
  },
  {
    id: 'hs-floor',
    title: 'Floor Slab & Material Finish',
    category: 'Material',
    position: [0.8, -1.3, 0.8],
    spec: 'Real-time architectural specification with 3mm brass expansion joint dividers',
    dimensions: 'Seamless full room layout (640 sq.ft)',
    costImpact: '₹240 - ₹680 / sq.ft based on selection',
    leadTime: 'Immediate from warehouse',
    engineerNote: 'Self-leveling screed underlayment with perimeter acoustic isolation foam.',
  },
  {
    id: 'hs-pendant',
    title: 'Halo Brass Pendant Chandelier',
    category: 'Lighting',
    position: [-0.6, 3.2, -2.2],
    spec: 'Brushed Brass ring chandelier with 2700K warm diffused LED strip',
    dimensions: '1200mm Diameter ring',
    costImpact: '₹34,000',
    leadTime: '5 Days',
    engineerNote: 'DALI dimmable, CRI 95+, 3200 lumens total output.',
  },
  {
    id: 'hs-clerestory',
    title: 'Slotted Architectural Louvers',
    category: 'Daylight',
    position: [3.4, 2.2, -3.2],
    spec: 'Solid wood staggered sun louvers for passive thermal draft and light dispersal',
    dimensions: '75mm × 150mm individual fins',
    costImpact: '₹1,200 / sq.ft facade area',
    leadTime: '10 Days',
    engineerNote: 'Reduces direct solar heat gain by 42% while preserving ambient natural daylight.',
  },
  {
    id: 'hs-wall-finish',
    title: 'Feature Wall Plaster & Masonry',
    category: 'Material',
    position: [-4.5, 1.8, -6.6],
    spec: 'Architectural breathable substrate configured for acoustic and thermal mass',
    dimensions: '14.0m × 7.0m continuous surface',
    costImpact: '₹140 - ₹720 / sq.ft based on material',
    leadTime: '1 Week',
    engineerNote: 'Tested for vapor permeability (Sd < 0.1m) to eliminate moisture entrapment.',
  },
];

interface EarthStructure3DSceneProps {
  viewMode: ViewMode;
  timeOfDay: TimeOfDay;
  selectedFloor: MaterialOption;
  selectedWall: MaterialOption;
  isWireframeCutaway: boolean;
  onSelectFloor: (finish: MaterialOption) => void;
  onSelectWall: (finish: MaterialOption) => void;
  layers: {
    structure: boolean;
    lighting: boolean;
    furniture: boolean;
    glass: boolean;
  };
}

export const EarthStructure3DScene: React.FC<EarthStructure3DSceneProps> = ({
  viewMode,
  timeOfDay,
  selectedFloor,
  selectedWall,
  isWireframeCutaway,
  onSelectFloor,
  onSelectWall,
  layers,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  // Mesh & Light References
  const floorMeshRef = useRef<THREE.Mesh | null>(null);
  const backWallMeshRef = useRef<THREE.Mesh | null>(null);
  const leftWallMeshRef = useRef<THREE.Mesh | null>(null);
  const ceilingMeshRef = useRef<THREE.Mesh | null>(null);

  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);
  const interiorLightRef = useRef<THREE.PointLight | null>(null);
  const fireGlowLightRef = useRef<THREE.PointLight | null>(null);
  const fireMeshRef = useRef<THREE.Mesh | null>(null);

  const structureGroupRef = useRef<THREE.Group | null>(null);
  const furnitureGroupRef = useRef<THREE.Group | null>(null);
  const lightingGroupRef = useRef<THREE.Group | null>(null);
  const glassGroupRef = useRef<THREE.Group | null>(null);
  const wireframeHelperGroupRef = useRef<THREE.Group | null>(null);

  const reqIdRef = useRef<number | null>(null);

  // Mouse drag Orbit Controls state
  const isDraggingRef = useRef(false);
  const isPanningRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const cameraAnglesRef = useRef({ theta: 0.65, phi: 0.35, radius: 10.5 });
  const targetLookAtRef = useRef(new THREE.Vector3(0, 1.2, -1.8));

  // Projected hotspots state
  const [projectedHotspots, setProjectedHotspots] = useState<
    Array<HotspotInfo & { screenX: number; screenY: number; visible: boolean }>
  >([]);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotInfo | null>(null);

  // Camera preset transitions according to viewMode
  useEffect(() => {
    if (viewMode === 'perspective') {
      cameraAnglesRef.current = { theta: 0.62, phi: 0.38, radius: 10.2 };
      targetLookAtRef.current.set(0, 1.4, -1.8);
    } else if (viewMode === 'structure') {
      cameraAnglesRef.current = { theta: 0.95, phi: 0.55, radius: 12.0 };
      targetLookAtRef.current.set(0, 2.0, -1.5);
    } else if (viewMode === 'plan') {
      cameraAnglesRef.current = { theta: 0, phi: 0.05, radius: 11.5 };
      targetLookAtRef.current.set(0, 0, -1.5);
    } else if (viewMode === 'plinth') {
      cameraAnglesRef.current = { theta: 0.45, phi: 0.82, radius: 9.5 };
      targetLookAtRef.current.set(0, -0.4, -1.5);
    } else if (viewMode === 'cutaway') {
      cameraAnglesRef.current = { theta: 1.15, phi: 0.42, radius: 13.0 };
      targetLookAtRef.current.set(-0.5, 1.8, -2.0);
    }
  }, [viewMode]);

  // Update Daylight / Time of Day Lighting & Atmosphere
  useEffect(() => {
    const preset = TIME_OF_DAY_PRESETS[timeOfDay];
    if (!preset || !sceneRef.current) return;

    // Background Sky Color
    sceneRef.current.background = new THREE.Color(preset.skyColor);

    // Directional Sun Light
    if (sunLightRef.current) {
      sunLightRef.current.color.set(preset.sunColor);
      sunLightRef.current.intensity = preset.sunIntensity;
      sunLightRef.current.position.set(
        preset.sunPosition[0],
        preset.sunPosition[1],
        preset.sunPosition[2]
      );
    }

    // Ambient Light
    if (ambientLightRef.current) {
      ambientLightRef.current.color.set(preset.ambientColor);
      ambientLightRef.current.intensity = preset.ambientIntensity;
    }

    // Interior Pendant Glow Light
    if (interiorLightRef.current) {
      interiorLightRef.current.intensity = preset.interiorLightIntensity;
    }

    // Fireplace Hearth Glow
    if (fireGlowLightRef.current) {
      fireGlowLightRef.current.intensity = preset.fireGlowIntensity;
    }

    // Fire mesh emissive
    if (fireMeshRef.current) {
      const mat = fireMeshRef.current.material as THREE.MeshBasicMaterial;
      mat.color.set(timeOfDay === 'twilight' ? '#FFA726' : '#FF7B29');
    }
  }, [timeOfDay]);

  // Update Floor material in real-time
  useEffect(() => {
    if (floorMeshRef.current) {
      const mat = floorMeshRef.current.material as THREE.MeshStandardMaterial;
      mat.color.set(selectedFloor.color);
      mat.roughness = selectedFloor.roughness;
      mat.metalness = selectedFloor.metalness;
      mat.needsUpdate = true;
    }
  }, [selectedFloor]);

  // Update Wall materials in real-time
  useEffect(() => {
    [backWallMeshRef.current, leftWallMeshRef.current].forEach((wallMesh) => {
      if (wallMesh) {
        const mat = wallMesh.material as THREE.MeshStandardMaterial;
        mat.color.set(selectedWall.color);
        mat.roughness = selectedWall.roughness;
        mat.metalness = selectedWall.metalness;
        mat.needsUpdate = true;
      }
    });
  }, [selectedWall]);

  // Update Wireframe Cutaway Mode across all meshes
  useEffect(() => {
    if (!sceneRef.current) return;

    const setMeshWireframe = (obj: THREE.Object3D) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => {
              (m as THREE.MeshStandardMaterial).wireframe = isWireframeCutaway;
            });
          } else {
            (mesh.material as THREE.MeshStandardMaterial).wireframe = isWireframeCutaway;
          }
        }
      }
      obj.children.forEach(setMeshWireframe);
    };

    if (structureGroupRef.current) setMeshWireframe(structureGroupRef.current);
    if (furnitureGroupRef.current) setMeshWireframe(furnitureGroupRef.current);
    if (floorMeshRef.current) {
      (floorMeshRef.current.material as THREE.MeshStandardMaterial).wireframe = isWireframeCutaway;
    }
  }, [isWireframeCutaway]);

  // Update Layer visibilities
  useEffect(() => {
    if (structureGroupRef.current) structureGroupRef.current.visible = layers.structure;
    if (furnitureGroupRef.current) furnitureGroupRef.current.visible = layers.furniture;
    if (lightingGroupRef.current) lightingGroupRef.current.visible = layers.lighting;
    if (glassGroupRef.current) glassGroupRef.current.visible = layers.glass;
  }, [layers]);

  // Initialize Three.js Scene
  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    const currentPreset = TIME_OF_DAY_PRESETS[timeOfDay];

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(currentPreset.skyColor);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    rendererRef.current = renderer;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // ==========================================
    // LIGHTING SYSTEM
    // ==========================================
    const ambientLight = new THREE.AmbientLight(
      currentPreset.ambientColor,
      currentPreset.ambientIntensity
    );
    scene.add(ambientLight);
    ambientLightRef.current = ambientLight;

    const sunLight = new THREE.DirectionalLight(
      currentPreset.sunColor,
      currentPreset.sunIntensity
    );
    sunLight.position.set(
      currentPreset.sunPosition[0],
      currentPreset.sunPosition[1],
      currentPreset.sunPosition[2]
    );
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.bias = -0.0001;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 50;
    sunLight.shadow.camera.left = -10;
    sunLight.shadow.camera.right = 10;
    sunLight.shadow.camera.top = 10;
    sunLight.shadow.camera.bottom = -10;
    scene.add(sunLight);
    sunLightRef.current = sunLight;

    const interiorWarmLight = new THREE.PointLight(
      '#FFB86B',
      currentPreset.interiorLightIntensity,
      14
    );
    interiorWarmLight.position.set(-0.6, 3.2, -2.2);
    scene.add(interiorWarmLight);
    interiorLightRef.current = interiorWarmLight;

    const fireGlow = new THREE.PointLight(
      '#FF7043',
      currentPreset.fireGlowIntensity,
      6
    );
    fireGlow.position.set(-1.2, -0.1, -4.2);
    scene.add(fireGlow);
    fireGlowLightRef.current = fireGlow;

    // ==========================================
    // 1. FLOOR SLAB & BRASS INLAYS
    // ==========================================
    const floorGeo = new THREE.BoxGeometry(14, 0.4, 14);
    const floorMat = new THREE.MeshStandardMaterial({
      color: selectedFloor.color,
      roughness: selectedFloor.roughness,
      metalness: selectedFloor.metalness,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.set(0, -1.5, -2);
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);
    floorMeshRef.current = floorMesh;

    // Decorative Brass Inlay Strip lines
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#C5A059',
      metalness: 0.85,
      roughness: 0.2,
    });
    for (let b = -4; b <= 4; b += 2.5) {
      const brassInlay = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.02, 0.04), brassMat);
      brassInlay.position.set(0, -1.29, b - 2);
      scene.add(brassInlay);
    }

    // Sub-Plinth foundation layer (for plinth mode)
    const plinthGeo = new THREE.BoxGeometry(14.4, 0.6, 14.4);
    const plinthMat = new THREE.MeshStandardMaterial({ color: '#4A3322', roughness: 0.95 });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.set(0, -2.0, -2);
    scene.add(plinthMesh);

    // ==========================================
    // 2. TIMBER ROOF & STRUCTURAL RAFTERS
    // ==========================================
    const structureGroup = new THREE.Group();
    structureGroupRef.current = structureGroup;
    scene.add(structureGroup);

    // Wood Material (Rich Dark Timber/Teak)
    const timberMat = new THREE.MeshStandardMaterial({
      color: '#341C0E',
      roughness: 0.6,
      metalness: 0.1,
    });

    const wallMat = new THREE.MeshStandardMaterial({
      color: selectedWall.color,
      roughness: selectedWall.roughness,
      metalness: selectedWall.metalness,
    });

    // Slanted Ceiling Roof Slab
    const ceilingGeo = new THREE.BoxGeometry(14, 0.3, 14);
    const ceilingMesh = new THREE.Mesh(ceilingGeo, wallMat);
    ceilingMesh.position.set(0, 5.2, -2);
    ceilingMesh.rotation.z = -0.16; // Slanted pitch roof
    ceilingMesh.castShadow = true;
    ceilingMesh.receiveShadow = true;
    structureGroup.add(ceilingMesh);
    ceilingMeshRef.current = ceilingMesh;

    // Heavy Slanted Timber Rafter Beams
    const beamCount = 6;
    for (let i = 0; i < beamCount; i++) {
      const zOffset = -7 + i * 2.1;
      const rafterGeo = new THREE.BoxGeometry(14, 0.45, 0.25);
      const rafterMesh = new THREE.Mesh(rafterGeo, timberMat);
      rafterMesh.position.set(0, 4.8 - i * 0.08, zOffset);
      rafterMesh.rotation.z = -0.16;
      rafterMesh.castShadow = true;
      structureGroup.add(rafterMesh);
    }

    // Heavy Ridge Beams
    const ridgeBeamGeo = new THREE.BoxGeometry(0.35, 0.55, 14);
    const ridgeBeam = new THREE.Mesh(ridgeBeamGeo, timberMat);
    ridgeBeam.position.set(-2.5, 4.2, -2);
    structureGroup.add(ridgeBeam);

    // Vertical Timber Columns
    const colPositions: [number, number, number][] = [
      [1.8, 1.8, -0.5],
      [1.8, 1.8, -4.5],
      [-5.2, 1.4, -0.5],
      [-5.2, 1.4, -4.5],
      [5.5, 2.2, -1.0],
    ];

    colPositions.forEach(([cx, cy, cz]) => {
      const colGeo = new THREE.BoxGeometry(0.3, 6.8, 0.3);
      const colMesh = new THREE.Mesh(colGeo, timberMat);
      colMesh.position.set(cx, cy, cz);
      colMesh.castShadow = true;
      structureGroup.add(colMesh);
    });

    // Wall Louver Fins (Angled horizontal wooden fins on the right wall)
    for (let j = 0; j < 5; j++) {
      const louverGeo = new THREE.BoxGeometry(0.2, 0.25, 6);
      const louverMesh = new THREE.Mesh(louverGeo, timberMat);
      louverMesh.position.set(4.8, 0.5 + j * 0.75, -2.8);
      louverMesh.rotation.x = 0.12;
      structureGroup.add(louverMesh);
    }

    // Rear Feature Wall (Customizable Wall Material)
    const backWallGeo = new THREE.BoxGeometry(14, 7, 0.4);
    const backWall = new THREE.Mesh(backWallGeo, wallMat.clone());
    backWall.position.set(0, 2.0, -7);
    backWall.receiveShadow = true;
    structureGroup.add(backWall);
    backWallMeshRef.current = backWall;

    // Left Feature Wall (Customizable Wall Material)
    const leftWallGeo = new THREE.BoxGeometry(0.4, 7, 14);
    const leftWall = new THREE.Mesh(leftWallGeo, wallMat.clone());
    leftWall.position.set(-6.8, 2.0, -2);
    leftWall.receiveShadow = true;
    structureGroup.add(leftWall);
    leftWallMeshRef.current = leftWall;

    // ==========================================
    // 3. FURNITURE & HEARTH
    // ==========================================
    const furnitureGroup = new THREE.Group();
    furnitureGroupRef.current = furnitureGroup;
    scene.add(furnitureGroup);

    // Black Accent Fireplace Wall Box
    const fireplaceMat = new THREE.MeshStandardMaterial({ color: '#181513', roughness: 0.9 });
    const fireplaceWallGeo = new THREE.BoxGeometry(3.6, 3.8, 0.6);
    const fireplaceWall = new THREE.Mesh(fireplaceWallGeo, fireplaceMat);
    fireplaceWall.position.set(-1.2, 0.6, -4.8);
    fireplaceWall.receiveShadow = true;
    fireplaceWall.castShadow = true;
    furnitureGroup.add(fireplaceWall);

    // Fireplace Chamber Glow Mesh
    const fireGlowMat = new THREE.MeshBasicMaterial({ color: '#FF7B29' });
    const fireMesh = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.4, 0.3), fireGlowMat);
    fireMesh.position.set(-1.2, -0.3, -4.45);
    furnitureGroup.add(fireMesh);
    fireMeshRef.current = fireMesh;

    // Modern Sectional Sofa (Beige Modular Low-Profile)
    const sofaMat = new THREE.MeshStandardMaterial({ color: '#E5DFD5', roughness: 0.85 });
    const sofaAccentMat = new THREE.MeshStandardMaterial({ color: '#1B4D3E', roughness: 0.7 });

    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.6, 1.8), sofaMat);
    sofaBase.position.set(0.6, -0.95, -2.4);
    sofaBase.castShadow = true;
    sofaBase.receiveShadow = true;
    furnitureGroup.add(sofaBase);

    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.9, 0.5), sofaMat);
    sofaBack.position.set(0.6, -0.3, -3.1);
    sofaBack.castShadow = true;
    furnitureGroup.add(sofaBack);

    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.3), sofaAccentMat);
    cushion.position.set(1.4, -0.4, -2.8);
    cushion.rotation.y = -0.2;
    furnitureGroup.add(cushion);

    // Low Architectural Coffee Table
    const tableMat = new THREE.MeshStandardMaterial({ color: '#CBB296', roughness: 0.7 });
    const coffeeTable = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 1.2), tableMat);
    coffeeTable.position.set(-0.6, -1.05, -0.8);
    coffeeTable.castShadow = true;
    coffeeTable.receiveShadow = true;
    furnitureGroup.add(coffeeTable);

    // Red Terracotta Cup / Vase on Coffee Table
    const cupMat = new THREE.MeshStandardMaterial({ color: '#BA2D0B', roughness: 0.6 });
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 0.35, 16), cupMat);
    cup.position.set(-0.6, -0.65, -0.8);
    cup.castShadow = true;
    furnitureGroup.add(cup);

    // ==========================================
    // 4. LIGHTING FIXTURES
    // ==========================================
    const lightingGroup = new THREE.Group();
    lightingGroupRef.current = lightingGroup;
    scene.add(lightingGroup);

    // Brass Circular Pendant Ring Lamp
    const brassLampMat = new THREE.MeshStandardMaterial({
      color: '#D4AF37',
      metalness: 0.8,
      roughness: 0.2,
    });
    const pendantRing = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.04, 16, 48), brassLampMat);
    pendantRing.rotation.x = Math.PI / 2;
    pendantRing.position.set(-0.6, 3.2, -2.2);
    lightingGroup.add(pendantRing);

    const wireMat = new THREE.MeshBasicMaterial({ color: '#222222' });
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.8), wireMat);
    wire.position.set(-0.6, 4.1, -2.2);
    lightingGroup.add(wire);

    // ==========================================
    // 5. GLASS ENVELOPE & EXTERIOR GARDEN TREE
    // ==========================================
    const glassGroup = new THREE.Group();
    glassGroupRef.current = glassGroup;
    scene.add(glassGroup);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#FFFFFF',
      transmission: 0.9,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 1.5,
    });
    const glassWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 6.5), glassMat);
    glassWall.rotation.y = -Math.PI / 2;
    glassWall.position.set(5.9, 1.8, -2);
    glassGroup.add(glassWall);

    const foliageMat = new THREE.MeshStandardMaterial({ color: '#1B4D3E', roughness: 0.8 });
    const treeTrunkMat = new THREE.MeshStandardMaterial({ color: '#4A2E1B', roughness: 0.9 });

    const treeTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 6), treeTrunkMat);
    treeTrunk.position.set(8.5, 0.5, -3.5);
    glassGroup.add(treeTrunk);

    const foliage1 = new THREE.Mesh(new THREE.SphereGeometry(2.4, 16, 16), foliageMat);
    foliage1.position.set(8.5, 3.2, -3.5);
    foliage1.scale.set(1, 1.4, 1);
    glassGroup.add(foliage1);

    // ==========================================
    // ANIMATION & PROJECTION LOOP
    // ==========================================
    let frameCount = 0;
    const animate = () => {
      reqIdRef.current = requestAnimationFrame(animate);

      // Spherical coordinates to Cartesian camera position
      const { theta, phi, radius } = cameraAnglesRef.current;
      const x = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.cos(theta);

      camera.position.set(x, y, z);
      camera.lookAt(targetLookAtRef.current);

      renderer.render(scene, camera);

      frameCount++;
      // Only recalculate and update hotspot state once every 6 frames to avoid React render churn
      if (frameCount % 6 === 0) {
        const curW = containerRef.current?.clientWidth || width || 800;
        const curH = containerRef.current?.clientHeight || height || 600;
        const projected = HOTSPOTS_DATA.map((hs) => {
          const pos3D = new THREE.Vector3(...hs.position);

          const camDir = new THREE.Vector3();
          camera.getWorldDirection(camDir);
          const toPt = pos3D.clone().sub(camera.position).normalize();
          const dot = camDir.dot(toPt);

          pos3D.project(camera);

          const sX = ((pos3D.x + 1) * curW) / 2;
          const sY = ((-pos3D.y + 1) * curH) / 2;

          return {
            ...hs,
            screenX: sX,
            screenY: sY,
            visible: dot > 0.15 && sX > 20 && sX < curW - 20 && sY > 20 && sY < curH - 20,
          };
        });

        setProjectedHotspots(projected);
      }
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const newW = containerRef.current.clientWidth;
      const newH = containerRef.current.clientHeight;
      cameraRef.current.aspect = newW / newH;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (reqIdRef.current) cancelAnimationFrame(reqIdRef.current);
      if (rendererRef.current?.domElement && container.contains(rendererRef.current.domElement)) {
        container.removeChild(rendererRef.current.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Orbit dragging mouse handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - previousMousePositionRef.current.x;
    const deltaY = e.clientY - previousMousePositionRef.current.y;
    previousMousePositionRef.current = { x: e.clientX, y: e.clientY };

    cameraAnglesRef.current.theta -= deltaX * 0.006;
    cameraAnglesRef.current.phi = Math.max(
      0.08,
      Math.min(Math.PI / 2 - 0.03, cameraAnglesRef.current.phi - deltaY * 0.005)
    );
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // safe ignore
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    cameraAnglesRef.current.radius = Math.max(
      4.8,
      Math.min(20.0, cameraAnglesRef.current.radius + e.deltaY * 0.01)
    );
  };

  return (
    <div
      className="relative w-full h-full cursor-grab active:cursor-grabbing overflow-hidden select-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onWheel={handleWheel}
    >
      <div ref={containerRef} className="w-full h-full" />

      {/* 3D Hotspot Plus Badges */}
      {projectedHotspots.map((hs) => {
        if (!hs.visible) return null;
        const isSelected = selectedHotspot?.id === hs.id;
        return (
          <div
            key={hs.id}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedHotspot(hs);
            }}
            style={{
              position: 'absolute',
              left: `${hs.screenX}px`,
              top: `${hs.screenY}px`,
              transform: 'translate(-50%, -50%)',
            }}
            className="pointer-events-auto group cursor-pointer flex items-center justify-center z-20 transition-transform active:scale-90"
          >
            <div
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-white shadow-xl transition-all ${
                isSelected
                  ? 'bg-[#005C53] ring-4 ring-[#005C53]/40 scale-125'
                  : 'bg-[#0B685F] hover:bg-[#004D40] hover:scale-115 ring-2 ring-white/80'
              }`}
              title={hs.title}
            >
              <span className="text-base sm:text-lg leading-none font-sans font-bold select-none">+</span>
            </div>

            {/* Hover Tooltip */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 px-2.5 py-1 bg-[#1A1816]/90 backdrop-blur-md rounded-lg text-white text-[11px] font-semibold whitespace-nowrap shadow-lg border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {hs.title}
            </div>
          </div>
        );
      })}

      {/* Hotspot Detailed Inspector Card Modal */}
      {selectedHotspot && (
        <div className="absolute top-16 right-4 sm:right-6 w-80 sm:w-96 bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-2xl border border-[#D5C8B8] text-[#3D2314] z-40 animate-in fade-in zoom-in-95 pointer-events-auto">
          <div className="flex items-start justify-between pb-3 border-b border-[#EDE4D9]">
            <div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#0B685F]/10 text-[#0B685F]">
                {selectedHotspot.category}
              </span>
              <h3 className="text-lg font-bold font-serif text-[#3D2314] mt-1 leading-tight">
                {selectedHotspot.title}
              </h3>
            </div>
            <button
              onClick={() => setSelectedHotspot(null)}
              className="p-1.5 rounded-full text-[#8C7D72] hover:bg-[#EFE7DD] hover:text-[#3D2314] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          <div className="space-y-3 py-3 text-xs">
            <div>
              <span className="font-bold text-[#6B5E54]">Specification:</span>
              <p className="text-[#3D2314] font-medium mt-0.5">{selectedHotspot.spec}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-[#F7F3EE] p-2.5 rounded-2xl border border-[#EBE1D5]">
              <div>
                <span className="text-[10px] font-bold text-[#6B5E54] uppercase">Section Size</span>
                <div className="font-bold text-[#3D2314]">{selectedHotspot.dimensions}</div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#6B5E54] uppercase">Estimated Rate</span>
                <div className="font-bold text-[#543319]">{selectedHotspot.costImpact}</div>
              </div>
            </div>

            <div>
              <span className="font-bold text-[#6B5E54]">Lead Time:</span>
              <span className="ml-1.5 font-semibold text-[#0B685F]">{selectedHotspot.leadTime}</span>
            </div>

            <div className="bg-[#FAF7F2] p-2.5 rounded-xl border border-[#DCD0C0]">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#543319]">
                <Shield size={13} />
                <span>Structural Engineer's Note</span>
              </div>
              <p className="text-[11px] text-[#6B5E54] mt-1 leading-relaxed">
                {selectedHotspot.engineerNote}
              </p>
            </div>
          </div>

          <div className="pt-2 flex gap-2">
            <button
              onClick={() => alert(`Added "${selectedHotspot.title}" specification to your project cost sheet!`)}
              className="flex-1 py-2.5 bg-[#543319] hover:bg-[#3D2314] text-white rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span>Add to Spec Sheet</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
