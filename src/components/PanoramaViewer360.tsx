import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { WalkthroughHotspot } from '../types';
import { ArrowUp, ArrowRight, ArrowLeft, ArrowDown } from 'lucide-react';

interface PanoramaViewer360Props {
  imageUrl: string;
  isVrMode?: boolean;
  autoRotate?: boolean;
  zoom?: number;
  hotspots?: WalkthroughHotspot[];
  onHotspotClick?: (targetRoom: string) => void;
  className?: string;
}

export const PanoramaViewer360: React.FC<PanoramaViewer360Props> = ({
  imageUrl,
  isVrMode = false,
  autoRotate = false,
  zoom = 1,
  hotspots = [],
  onHotspotClick,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const textureLoaderRef = useRef<THREE.TextureLoader>(new THREE.TextureLoader());
  const reqIdRef = useRef<number | null>(null);

  // Interaction tracking refs
  const isUserInteractingRef = useRef(false);
  const onPointerDownPointerXRef = useRef(0);
  const onPointerDownPointerYRef = useRef(0);
  const onPointerDownLonRef = useRef(0);
  const onPointerDownLatRef = useRef(0);
  const lonRef = useRef(0);
  const latRef = useRef(0);
  const phiRef = useRef(0);
  const thetaRef = useRef(0);

  // Projected screen positions for 3D hotspots
  const [projectedHotspots, setProjectedHotspots] = useState<
    Array<WalkthroughHotspot & { x: number; y: number; visible: boolean }>
  >([]);

  // Setup Three.js scene
  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75 / zoom, width / height, 1, 1100);
    cameraRef.current = camera;

    const geometry = new THREE.SphereGeometry(500, 60, 40);
    geometry.scale(-1, 1, 1);

    const texture = textureLoaderRef.current.load(imageUrl);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;

    const material = new THREE.MeshBasicMaterial({ map: texture });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    meshRef.current = mesh;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    rendererRef.current = renderer;

    // Clear previous children
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // Animation Loop
    const animate = () => {
      reqIdRef.current = requestAnimationFrame(animate);

      if (autoRotate && !isUserInteractingRef.current) {
        lonRef.current += 0.08;
      }

      latRef.current = Math.max(-85, Math.min(85, latRef.current));
      phiRef.current = THREE.MathUtils.degToRad(90 - latRef.current);
      thetaRef.current = THREE.MathUtils.degToRad(lonRef.current);

      const targetX = 500 * Math.sin(phiRef.current) * Math.cos(thetaRef.current);
      const targetY = 500 * Math.cos(phiRef.current);
      const targetZ = 500 * Math.sin(phiRef.current) * Math.sin(thetaRef.current);

      if (cameraRef.current) {
        cameraRef.current.lookAt(targetX, targetY, targetZ);

        if (isVrMode) {
          // Render Left & Right Views
          const halfWidth = width / 2;
          renderer.setScissorTest(true);

          // Left eye
          renderer.setScissor(0, 0, halfWidth, height);
          renderer.setViewport(0, 0, halfWidth, height);
          cameraRef.current.aspect = halfWidth / height;
          cameraRef.current.updateProjectionMatrix();
          renderer.render(scene, cameraRef.current);

          // Right eye
          renderer.setScissor(halfWidth, 0, halfWidth, height);
          renderer.setViewport(halfWidth, 0, halfWidth, height);
          renderer.render(scene, cameraRef.current);

          renderer.setScissorTest(false);
        } else {
          renderer.setViewport(0, 0, width, height);
          cameraRef.current.aspect = width / height;
          cameraRef.current.updateProjectionMatrix();
          renderer.render(scene, cameraRef.current);
        }

        // Calculate 2D screen positions of hotspots (throttled)
        if (hotspots.length > 0 && !isVrMode) {
          const curW = containerRef.current?.clientWidth || width || 800;
          const curH = containerRef.current?.clientHeight || height || 600;
          const updated = hotspots.map((hs) => {
            // Map hotspot percentages to spherical theta/phi
            const hTheta = THREE.MathUtils.degToRad((hs.leftPercent / 100) * 360 - 180);
            const hPhi = THREE.MathUtils.degToRad((hs.topPercent / 100) * 180);

            const hVec = new THREE.Vector3(
              500 * Math.sin(hPhi) * Math.cos(hTheta),
              500 * Math.cos(hPhi),
              500 * Math.sin(hPhi) * Math.sin(hTheta)
            );

            // Check if in front of camera
            const camDir = new THREE.Vector3();
            cameraRef.current!.getWorldDirection(camDir);
            const toHotspot = hVec.clone().normalize();
            const dot = camDir.dot(toHotspot);

            hVec.project(cameraRef.current!);

            const screenX = ((hVec.x + 1) * curW) / 2;
            const screenY = ((-hVec.y + 1) * curH) / 2;

            return {
              ...hs,
              x: screenX,
              y: screenY,
              visible: dot > 0.3,
            };
          });
          setProjectedHotspots(updated);
        } else {
          setProjectedHotspots([]);
        }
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
  }, [imageUrl, isVrMode, autoRotate, zoom]);

  // Update FOV on zoom change
  useEffect(() => {
    if (cameraRef.current && containerRef.current) {
      const baseFov = isVrMode ? 85 : 75;
      cameraRef.current.fov = baseFov / zoom;
      cameraRef.current.updateProjectionMatrix();
    }
  }, [zoom, isVrMode]);

  // Texture change on imageUrl update
  useEffect(() => {
    if (meshRef.current) {
      textureLoaderRef.current.load(imageUrl, (newTex) => {
        newTex.colorSpace = THREE.SRGBColorSpace;
        newTex.minFilter = THREE.LinearFilter;
        if (meshRef.current) {
          (meshRef.current.material as THREE.MeshBasicMaterial).map = newTex;
          (meshRef.current.material as THREE.MeshBasicMaterial).needsUpdate = true;
        }
      });
    }
  }, [imageUrl]);

  // Mouse & Touch Pan Handling
  const handlePointerDown = (e: React.PointerEvent) => {
    isUserInteractingRef.current = true;
    onPointerDownPointerXRef.current = e.clientX;
    onPointerDownPointerYRef.current = e.clientY;
    onPointerDownLonRef.current = lonRef.current;
    onPointerDownLatRef.current = latRef.current;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isUserInteractingRef.current) return;
    lonRef.current =
      (onPointerDownPointerXRef.current - e.clientX) * 0.16 + onPointerDownLonRef.current;
    latRef.current =
      (e.clientY - onPointerDownPointerYRef.current) * 0.16 + onPointerDownLatRef.current;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isUserInteractingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }
  };

  return (
    <div
      className={`relative w-full h-full cursor-grab active:cursor-grabbing overflow-hidden ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <div ref={containerRef} className="w-full h-full" />

      {/* Floating 3D-projected Hotspot Pins */}
      {!isVrMode &&
        projectedHotspots.map((hs) => {
          if (!hs.visible) return null;
          return (
            <div
              key={hs.id}
              onClick={(e) => {
                e.stopPropagation();
                if (onHotspotClick) onHotspotClick(hs.targetRoom);
              }}
              style={{
                position: 'absolute',
                left: `${hs.x}px`,
                top: `${hs.y}px`,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-auto group cursor-pointer flex flex-col items-center z-10 transition-transform duration-150 hover:scale-110 select-none animate-in fade-in"
            >
              {/* Circular Arrow Button with Dark Brown Border (matching reference image) */}
              <div className="w-12 h-12 bg-white/95 rounded-full flex items-center justify-center shadow-2xl border-2 border-[#543319] text-[#543319] hover:bg-[#543319] hover:text-[#FFE088] transition-colors shadow-[#543319]/25">
                {hs.direction === 'up' && <ArrowUp size={22} className="stroke-[2.5]" />}
                {hs.direction === 'forward' && <ArrowRight size={22} className="stroke-[2.5]" />}
                {hs.direction === 'left' && <ArrowLeft size={22} className="stroke-[2.5]" />}
                {hs.direction === 'right' && <ArrowRight size={22} className="stroke-[2.5]" />}
              </div>

              {/* Label Pill Underneath (e.g. Kitchen & Dining) */}
              <div className="mt-1.5 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[11px] font-bold text-[#4A2E18] shadow-md border border-[#D5C8B8] opacity-95 group-hover:opacity-100 whitespace-nowrap">
                {hs.label}
              </div>
            </div>
          );
        })}
    </div>
  );
};
