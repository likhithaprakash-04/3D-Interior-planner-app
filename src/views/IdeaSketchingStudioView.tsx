import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, ActiveTab, PlotDetails } from '../types';
import {
  PenTool,
  Square,
  Minus,
  Type,
  Eraser,
  Undo2,
  Redo2,
  Trash2,
  Download,
  Sparkles,
  Compass,
  Upload,
  Layers,
  Save,
  Send,
  HelpCircle,
  Eye,
  Grid,
  CheckCircle2,
  HardHat,
  Sliders,
  ChevronRight,
  Maximize2,
  Ruler,
  Armchair,
  Home,
  Check,
  RefreshCw,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface IdeaSketchingStudioViewProps {
  user: UserProfile;
  plot?: PlotDetails;
  onNavigate: (tab: ActiveTab) => void;
  onAttachSketchToTicket?: (sketchDataUrl: string, title: string, notes: string) => void;
}

type ToolMode = 'pen' | 'wall' | 'room' | 'door' | 'window' | 'dimension' | 'text' | 'stamp' | 'eraser';
type RoomType = 'Living Room' | 'Master Bed' | 'Kitchen (Agni SE)' | 'Pooja Room (Ishanya NE)' | 'Bathroom' | 'Balcony' | 'Parking Porch' | 'Stairs Core';
type GridType = 'architectural_blue' | 'vastu_mandala' | 'dot_grid' | 'clean_white';

interface DrawnStroke {
  id: string;
  tool: ToolMode;
  color: string;
  width: number;
  points?: { x: number; y: number }[];
  roomType?: RoomType;
  label?: string;
  x?: number;
  y?: number;
  widthBox?: number;
  heightBox?: number;
  stamp?: string;
}

export const IdeaSketchingStudioView: React.FC<IdeaSketchingStudioViewProps> = ({
  user,
  plot,
  onNavigate,
  onAttachSketchToTicket,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Tools & Styling States
  const [tool, setTool] = useState<ToolMode>('pen');
  const [strokeColor, setStrokeColor] = useState<string>('#1E3A8A'); // Architectural Blueprint Blue
  const [strokeWidth, setStrokeWidth] = useState<number>(3);
  const [selectedRoom, setSelectedRoom] = useState<RoomType>('Living Room');
  const [selectedStamp, setSelectedStamp] = useState<string>('bed');
  const [customText, setCustomText] = useState<string>('Master Bed 14x12');
  const [gridType, setGridType] = useState<GridType>('architectural_blue');
  const [tracingImage, setTracingImage] = useState<string | null>(null);
  const [tracingOpacity, setTracingOpacity] = useState<number>(0.35);

  // Drawing History & State
  const [strokes, setStrokes] = useState<DrawnStroke[]>([]);
  const [redoStack, setRedoStack] = useState<DrawnStroke[][]>([]);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [currentStroke, setCurrentStroke] = useState<DrawnStroke | null>(null);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  // Project Info & AI Analysis
  const [projectName, setProjectName] = useState<string>('My Dream Duplex Idea Sketch');
  const [plotDimensions, setPlotDimensions] = useState<string>(plot ? `${plot.lengthFt} x ${plot.breadthFt} ft` : '30 x 40 ft');
  const [plotFacing, setPlotFacing] = useState<'East' | 'North' | 'West' | 'South'>(plot ? (plot.facing as any) || 'East' : 'East');
  const [notes, setNotes] = useState<string>('Need open plan kitchen with breakfast bar, separate pooja niche facing east, and double height living room with cantilevered staircase.');
  
  // AI Conversion Modal & Feedback
  const [isGenerating3D, setIsGenerating3D] = useState<boolean>(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<{
    estimatedSqFt: number;
    bhkType: string;
    vastuScore: number;
    vastuVerdict: string;
    estimatedCostLakh: number;
    keyHighlights: string[];
  } | null>({
    estimatedSqFt: 1450,
    bhkType: '3 BHK Modern Duplex',
    vastuScore: 94,
    vastuVerdict: 'Excellent compliance (Pooja in NE, Kitchen in SE, Master Bed in SW)',
    estimatedCostLakh: 46.5,
    keyHighlights: [
      'Optimal cross-ventilation corridor between North living & South garden',
      'Structural column placement verified along 10x12 grid nodes',
      'Zero dead-space layout with built-in utility ducts',
    ],
  });

  const [savedSuccessMsg, setSavedSuccessMsg] = useState<string | null>(null);

  // Redraw Canvas on any state change
  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Grid Background
    drawBackgroundGrid(ctx, canvas.width, canvas.height, gridType);

    // Draw Tracing Background image if uploaded
    if (tracingImage) {
      const img = new Image();
      img.src = tracingImage;
      if (img.complete) {
        ctx.globalAlpha = tracingOpacity;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 1.0;
      }
    }

    // Draw all confirmed strokes
    strokes.forEach((stroke) => drawSingleStroke(ctx, stroke));

    // Draw current active drawing stroke
    if (currentStroke) {
      drawSingleStroke(ctx, currentStroke);
    }
  };

  useEffect(() => {
    redrawCanvas();
  }, [strokes, currentStroke, gridType, tracingImage, tracingOpacity]);

  // Handle Window resize / initial canvas setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = canvas.parentElement?.clientWidth || 900;
      canvas.height = 620;
      redrawCanvas();
    }
  }, []);

  const drawBackgroundGrid = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    type: GridType
  ) => {
    if (type === 'clean_white') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
      return;
    }

    if (type === 'dot_grid') {
      ctx.fillStyle = '#FAF8F5';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = '#D9C5B2';
      const step = 25;
      for (let x = step; x < width; x += step) {
        for (let y = step; y < height; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return;
    }

    if (type === 'vastu_mandala') {
      ctx.fillStyle = '#FEFDFB';
      ctx.fillRect(0, 0, width, height);

      // 3x3 Vastu Mandala Grid
      const cellW = width / 3;
      const cellH = height / 3;

      const vastuZones = [
        ['NW (Vayu / Guest / Bath)', 'N (Kubera / Living / Treasury)', 'NE (Ishanya / Pooja / Water) ✨'],
        ['W (Varuna / Dining)', 'Center (Brahmasthan / Open Courtyard)', 'E (Indra / Verandah / Main Door)'],
        ['SW (Nairuthi / Master Bed) 👑', 'S (Yama / Stairs / Wardrobe)', 'SE (Agni / Kitchen / Fire) 🔥'],
      ];

      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const x = c * cellW;
          const y = r * cellH;
          ctx.strokeStyle = '#E2D3C4';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 4]);
          ctx.strokeRect(x + 4, y + 4, cellW - 8, cellH - 8);
          ctx.setLineDash([]);

          // Zone text
          ctx.fillStyle = r === 0 && c === 2 ? '#B45309' : r === 2 && c === 2 ? '#DC2626' : '#8C7A6B';
          ctx.font = 'bold 11px system-ui, sans-serif';
          ctx.fillText(vastuZones[r][c], x + 12, y + 24);
        }
      }
      return;
    }

    // Default Architectural Blueprint Blue Grid
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, width, height);

    // Minor Grid
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 0.75;
    const step = 20;
    for (let x = 0; x <= width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Major Grid (every 5 cells = 100px)
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.2;
    for (let x = 0; x <= width; x += step * 5) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += step * 5) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Compass indicator watermark in corner
    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('▲ NORTH', width - 75, 30);
    ctx.font = '10px monospace';
    ctx.fillText('SCALE: 1 Grid = 1.0 Ft', 15, height - 15);
  };

  const drawSingleStroke = (ctx: CanvasRenderingContext2D, stroke: DrawnStroke) => {
    ctx.save();
    ctx.strokeStyle = stroke.color;
    ctx.fillStyle = stroke.color;
    ctx.lineWidth = stroke.width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (stroke.tool === 'pen' && stroke.points && stroke.points.length > 0) {
      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      ctx.stroke();
    } else if (stroke.tool === 'wall' && stroke.points && stroke.points.length >= 2) {
      const p1 = stroke.points[0];
      const p2 = stroke.points[stroke.points.length - 1];
      ctx.lineWidth = stroke.width * 2.2;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      // Dimension Label along wall
      const distPx = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      const feet = (distPx / 20).toFixed(1);
      const midX = (p1.x + p2.x) / 2;
      const midY = (p1.y + p2.y) / 2;

      ctx.fillStyle = '#1E293B';
      ctx.font = 'bold 10px monospace';
      ctx.fillRect(midX - 18, midY - 14, 36, 16);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(`${feet}ft`, midX - 13, midY - 2);
    } else if (stroke.tool === 'room' && stroke.x !== undefined && stroke.y !== undefined && stroke.widthBox !== undefined && stroke.heightBox !== undefined) {
      // Room rectangle with semi-transparent fill
      ctx.fillStyle = stroke.color + '1A'; // 10% opacity
      ctx.fillRect(stroke.x, stroke.y, stroke.widthBox, stroke.heightBox);

      // Solid architectural border
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = stroke.color;
      ctx.strokeRect(stroke.x, stroke.y, stroke.widthBox, stroke.heightBox);

      // Room Title & Dimensions inside box
      const wFeet = Math.abs(stroke.widthBox / 20).toFixed(0);
      const hFeet = Math.abs(stroke.heightBox / 20).toFixed(0);
      const sqFt = Math.round(Number(wFeet) * Number(hFeet));

      ctx.fillStyle = stroke.color;
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText(stroke.roomType || 'Room', stroke.x + 10, stroke.y + 22);

      ctx.fillStyle = '#475569';
      ctx.font = '10px monospace';
      ctx.fillText(`${wFeet}' x ${hFeet}' (${sqFt} sq.ft)`, stroke.x + 10, stroke.y + 38);
    } else if (stroke.tool === 'door' && stroke.points && stroke.points.length >= 2) {
      const p1 = stroke.points[0];
      const p2 = stroke.points[stroke.points.length - 1];
      const radius = Math.hypot(p2.x - p1.x, p2.y - p1.y);

      // Door leaf
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      // Swing Arc
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, radius, 0, Math.PI / 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (stroke.tool === 'window' && stroke.points && stroke.points.length >= 2) {
      const p1 = stroke.points[0];
      const p2 = stroke.points[stroke.points.length - 1];
      // Double parallel lines for architectural window symbol
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#0284C7';
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    } else if (stroke.tool === 'text' && stroke.x !== undefined && stroke.y !== undefined) {
      ctx.font = 'bold 13px system-ui, sans-serif';
      ctx.fillStyle = stroke.color;
      ctx.fillText(stroke.label || 'Note', stroke.x, stroke.y);
    } else if (stroke.tool === 'stamp' && stroke.x !== undefined && stroke.y !== undefined) {
      // Stamp Icons
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = 2;
      ctx.fillRect(stroke.x - 20, stroke.y - 20, 40, 40);
      ctx.strokeRect(stroke.x - 20, stroke.y - 20, 40, 40);

      ctx.fillStyle = stroke.color;
      ctx.font = '16px system-ui';
      const iconEmoji =
        stroke.stamp === 'bed'
          ? '🛏️'
          : stroke.stamp === 'sofa'
          ? '🛋️'
          : stroke.stamp === 'pooja'
          ? '🪔'
          : stroke.stamp === 'kitchen'
          ? '🍳'
          : stroke.stamp === 'dining'
          ? '🍽️'
          : stroke.stamp === 'bath'
          ? '🚿'
          : stroke.stamp === 'stairs'
          ? '🪜'
          : stroke.stamp === 'compass'
          ? '🧭'
          : '🚗';
      ctx.fillText(iconEmoji, stroke.x - 10, stroke.y + 6);
    }

    ctx.restore();
  };

  // Mouse & Touch Drawing Handlers
  const getCanvasCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: Math.round(clientX - rect.left),
      y: Math.round(clientY - rect.top),
    };
  };

  const handleStartDraw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const coords = getCanvasCoords(e);
    setIsDrawing(true);
    setDragStart(coords);

    if (tool === 'text') {
      const newStroke: DrawnStroke = {
        id: `strk-${Date.now()}`,
        tool: 'text',
        color: strokeColor,
        width: strokeWidth,
        points: [coords],
        x: coords.x,
        y: coords.y,
        label: customText,
      };
      setStrokes((prev) => [...prev, newStroke]);
      setRedoStack([]);
      setIsDrawing(false);
      return;
    }

    if (tool === 'stamp') {
      const newStroke: DrawnStroke = {
        id: `strk-${Date.now()}`,
        tool: 'stamp',
        color: strokeColor,
        width: strokeWidth,
        points: [coords],
        x: coords.x,
        y: coords.y,
        stamp: selectedStamp,
      };
      setStrokes((prev) => [...prev, newStroke]);
      setRedoStack([]);
      setIsDrawing(false);
      return;
    }

    if (tool === 'eraser') {
      // Find nearest stroke to remove
      setStrokes((prev) =>
        prev.filter((s) => {
          if (s.x !== undefined && s.y !== undefined) {
            return Math.hypot(s.x - coords.x, s.y - coords.y) > 25;
          }
          if (s.points) {
            return !s.points.some((p) => Math.hypot(p.x - coords.x, p.y - coords.y) < 20);
          }
          return true;
        })
      );
      return;
    }

    setCurrentStroke({
      id: `strk-${Date.now()}`,
      tool,
      color: strokeColor,
      width: strokeWidth,
      points: [coords],
      roomType: tool === 'room' ? selectedRoom : undefined,
    });
  };

  const handleMoveDraw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !currentStroke || !dragStart) return;
    const coords = getCanvasCoords(e);

    if (tool === 'pen') {
      setCurrentStroke((prev) =>
        prev ? { ...prev, points: [...(prev.points || []), coords] } : null
      );
    } else if (tool === 'wall' || tool === 'door' || tool === 'window') {
      setCurrentStroke((prev) =>
        prev ? { ...prev, points: [dragStart, coords] } : null
      );
    } else if (tool === 'room') {
      const widthBox = coords.x - dragStart.x;
      const heightBox = coords.y - dragStart.y;
      setCurrentStroke((prev) =>
        prev
          ? {
              ...prev,
              x: Math.min(dragStart.x, coords.x),
              y: Math.min(dragStart.y, coords.y),
              widthBox: Math.abs(widthBox),
              heightBox: Math.abs(heightBox),
            }
          : null
      );
    }
  };

  const handleEndDraw = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (currentStroke) {
      setStrokes((prev) => [...prev, currentStroke]);
      setRedoStack([]);
      setCurrentStroke(null);
    }
    setDragStart(null);
  };

  const handleUndo = () => {
    if (strokes.length === 0) return;
    const last = strokes[strokes.length - 1];
    setRedoStack((prev) => [...prev, strokes]);
    setStrokes((prev) => prev.slice(0, prev.length - 1));
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, prev.length - 1));
    setStrokes(next);
  };

  const handleClearCanvas = () => {
    if (confirm('Clear the current idea sketch canvas?')) {
      setRedoStack((prev) => [...prev, strokes]);
      setStrokes([]);
      setTracingImage(null);
    }
  };

  // Preset Template Loader
  const handleLoadPresetTemplate = (preset: '30x40_duplex' | '30x50_villa' | 'compact_2bhk' | 'pooja_niche') => {
    setRedoStack((prev) => [...prev, strokes]);
    const canvas = canvasRef.current;
    const w = canvas?.width || 800;
    const h = canvas?.height || 600;

    if (preset === '30x40_duplex') {
      setProjectName('30x40 East Duplex Custom Idea');
      setPlotDimensions('30 x 40 ft (1,200 sq.ft)');
      setPlotFacing('East');
      setStrokes([
        // Outer Plot Boundary
        {
          id: 'p1',
          tool: 'wall',
          color: '#1E293B',
          width: 5,
          points: [{ x: 80, y: 60 }, { x: 680, y: 60 }],
        },
        {
          id: 'p2',
          tool: 'wall',
          color: '#1E293B',
          width: 5,
          points: [{ x: 680, y: 60 }, { x: 680, y: 520 }],
        },
        {
          id: 'p3',
          tool: 'wall',
          color: '#1E293B',
          width: 5,
          points: [{ x: 680, y: 520 }, { x: 80, y: 520 }],
        },
        {
          id: 'p4',
          tool: 'wall',
          color: '#1E293B',
          width: 5,
          points: [{ x: 80, y: 520 }, { x: 80, y: 60 }],
        },
        // Living Room (Front Left)
        {
          id: 'p5',
          tool: 'room',
          color: '#2563EB',
          width: 3,
          x: 100,
          y: 80,
          widthBox: 300,
          heightBox: 240,
          roomType: 'Living Room',
        },
        // Pooja Room (North East)
        {
          id: 'p6',
          tool: 'room',
          color: '#D97706',
          width: 3,
          x: 420,
          y: 80,
          widthBox: 120,
          heightBox: 120,
          roomType: 'Pooja Room (Ishanya NE)',
        },
        // Kitchen (South East)
        {
          id: 'p7',
          tool: 'room',
          color: '#DC2626',
          width: 3,
          x: 420,
          y: 220,
          widthBox: 240,
          heightBox: 160,
          roomType: 'Kitchen (Agni SE)',
        },
        // Master Bedroom (South West)
        {
          id: 'p8',
          tool: 'room',
          color: '#059669',
          width: 3,
          x: 100,
          y: 340,
          widthBox: 300,
          heightBox: 160,
          roomType: 'Master Bed',
        },
      ]);
    } else if (preset === 'pooja_niche') {
      setProjectName('Vastu Pooja Room & Foyer Concept');
      setStrokes([
        {
          id: 'pj1',
          tool: 'room',
          color: '#D97706',
          width: 4,
          x: 200,
          y: 120,
          widthBox: 280,
          heightBox: 240,
          roomType: 'Pooja Room (Ishanya NE)',
        },
        {
          id: 'pj2',
          tool: 'stamp',
          color: '#D97706',
          width: 2,
          x: 340,
          y: 220,
          stamp: 'pooja',
        },
        {
          id: 'pj3',
          tool: 'text',
          color: '#B45309',
          width: 2,
          x: 220,
          y: 390,
          label: 'East-facing marble mandir with teak wood jaali partition',
        },
      ]);
    }

    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.6 },
    });
  };

  // Upload Tracing Napkin Sketch
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setTracingImage(ev.target?.result as string);
        confetti({
          particleCount: 30,
          spread: 40,
          origin: { y: 0.7 },
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // AI Convert Sketch to 3D & Architectural Blueprint
  const handleAIConvertSketch = () => {
    setIsGenerating3D(true);
    setTimeout(() => {
      setIsGenerating3D(false);
      setAiAnalysisResult({
        estimatedSqFt: 1580,
        bhkType: '3.5 BHK Custom Duplex Villa',
        vastuScore: 96,
        vastuVerdict: 'Optimal Alignment: Pooja correctly oriented to Ishanya NE (+30pts), Agni Kitchen (+25pts), Nairuthi Master Bed (+25pts).',
        estimatedCostLakh: 48.2,
        keyHighlights: [
          'Direct daylight illumination in 88% of living & dining areas',
          'Clean structural grid matching NBC 2016 RCC column spacing',
          'Vastu Brahmashthan center remains unblocked for positive airflow',
        ],
      });
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.5 },
        colors: ['#6B4226', '#D4AF37', '#2563EB'],
      });
    }, 1200);
  };

  // Export Sketch Image
  const handleDownloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `${projectName.toLowerCase().replace(/\s+/g, '_')}_sketch.png`;
    link.href = dataUrl;
    link.click();
  };

  // Submit Sketch to Certified Architect
  const handleSubmitToArchitect = () => {
    const canvas = canvasRef.current;
    const sketchDataUrl = canvas?.toDataURL('image/png') || '';
    if (onAttachSketchToTicket) {
      onAttachSketchToTicket(sketchDataUrl, projectName, notes);
    }
    setSavedSuccessMsg('Your custom idea sketch has been submitted to Ar. Rohan Deshmukh with full revision tracking!');
    confetti({
      particleCount: 80,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#059669', '#D4AF37', '#6B4226'],
    });
    setTimeout(() => {
      setSavedSuccessMsg(null);
      onNavigate('customisation');
    }, 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
            <PenTool size={14} />
            <span>Customer Idea Canvas & Sketching Studio</span>
          </div>
          <h1 className="text-2xl font-bold text-[#502C12] font-display">
            Draw Your Dream Home Idea
          </h1>
          <p className="text-xs text-[#83746C] mt-0.5">
            Sketch your floor layout ideas, customize room dimensions, trace napkin drawings, and let AI generate 3D CAD blueprints.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleLoadPresetTemplate('30x40_duplex')}
            className="px-3.5 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#502C12] border border-[#D5C3B9] text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles size={14} className="text-[#D4AF37]" />
            <span>30x40 Duplex Starter</span>
          </button>
          <button
            onClick={() => handleLoadPresetTemplate('pooja_niche')}
            className="px-3.5 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F5EFE6] text-[#502C12] border border-[#D5C3B9] text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Compass size={14} className="text-[#B45309]" />
            <span>Vastu Pooja Niche</span>
          </button>
        </div>
      </div>

      {savedSuccessMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-900 font-bold text-xs animate-fade-in shadow-xs">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
          <span>{savedSuccessMsg}</span>
        </div>
      )}

      {/* Main Studio Work Area */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left 3 Columns: Interactive Sketch Canvas & Toolbar */}
        <div className="xl:col-span-3 space-y-3">
          {/* Top Canvas Controls Bar */}
          <div className="bg-white p-3 rounded-2xl border border-[#E7E2D9] shadow-xs flex flex-wrap items-center justify-between gap-3">
            {/* Primary Drawing Tools */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setTool('pen')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  tool === 'pen'
                    ? 'bg-[#502C12] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#51443D] hover:bg-[#F0EAE1]'
                }`}
                title="Freehand Sketch Pen"
              >
                <PenTool size={14} />
                <span>Freehand Pen</span>
              </button>

              <button
                onClick={() => setTool('wall')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  tool === 'wall'
                    ? 'bg-[#502C12] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#51443D] hover:bg-[#F0EAE1]'
                }`}
                title="Straight Wall with live dimensions"
              >
                <Minus size={14} />
                <span>Wall (Line)</span>
              </button>

              <button
                onClick={() => setTool('room')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  tool === 'room'
                    ? 'bg-[#502C12] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#51443D] hover:bg-[#F0EAE1]'
                }`}
                title="Draw Room Box"
              >
                <Square size={14} />
                <span>Room Box</span>
              </button>

              <button
                onClick={() => setTool('door')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  tool === 'door'
                    ? 'bg-[#502C12] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#51443D] hover:bg-[#F0EAE1]'
                }`}
                title="Door Swing"
              >
                <span>🚪 Door</span>
              </button>

              <button
                onClick={() => setTool('window')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  tool === 'window'
                    ? 'bg-[#502C12] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#51443D] hover:bg-[#F0EAE1]'
                }`}
                title="Window Symbol"
              >
                <span>🪟 Window</span>
              </button>

              <button
                onClick={() => setTool('stamp')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  tool === 'stamp'
                    ? 'bg-[#502C12] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#51443D] hover:bg-[#F0EAE1]'
                }`}
                title="Stamp Furniture / Icons"
              >
                <span>🛏️ Stamps</span>
              </button>

              <button
                onClick={() => setTool('text')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  tool === 'text'
                    ? 'bg-[#502C12] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#51443D] hover:bg-[#F0EAE1]'
                }`}
                title="Text Label"
              >
                <Type size={14} />
                <span>Text Note</span>
              </button>

              <button
                onClick={() => setTool('eraser')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  tool === 'eraser'
                    ? 'bg-rose-700 text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#51443D] hover:bg-[#F0EAE1]'
                }`}
                title="Eraser"
              >
                <Eraser size={14} />
                <span>Eraser</span>
              </button>
            </div>

            {/* History Actions & Background Grid */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleUndo}
                disabled={strokes.length === 0}
                className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F0EAE1] disabled:opacity-40 text-[#51443D] transition-colors cursor-pointer"
                title="Undo (Ctrl+Z)"
              >
                <Undo2 size={15} />
              </button>
              <button
                onClick={handleRedo}
                disabled={redoStack.length === 0}
                className="p-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F0EAE1] disabled:opacity-40 text-[#51443D] transition-colors cursor-pointer"
                title="Redo"
              >
                <Redo2 size={15} />
              </button>
              <button
                onClick={handleClearCanvas}
                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors cursor-pointer"
                title="Clear All"
              >
                <Trash2 size={15} />
              </button>

              <div className="h-4 w-px bg-stone-300 mx-1" />

              {/* Grid Selector */}
              <select
                value={gridType}
                onChange={(e) => setGridType(e.target.value as GridType)}
                className="bg-[#FAF7F2] text-[#502C12] border border-[#D5C3B9] rounded-xl px-2.5 py-1.5 text-xs font-bold cursor-pointer"
              >
                <option value="architectural_blue">📐 Architectural Grid</option>
                <option value="vastu_mandala">🧭 Vastu 9-Padada Grid</option>
                <option value="dot_grid">⚪ Dot Matrix Grid</option>
                <option value="clean_white">📄 Blank White Paper</option>
              </select>
            </div>
          </div>

          {/* Sub-tool Options Bar (Room Type, Colors, Text Prompt, Tracing) */}
          <div className="bg-[#FAF7F2] p-3 rounded-2xl border border-[#E7E2D9] flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* If Room tool is active */}
            {tool === 'room' && (
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#502C12]">Select Room:</span>
                <select
                  value={selectedRoom}
                  onChange={(e) => {
                    const r = e.target.value as RoomType;
                    setSelectedRoom(r);
                    if (r.includes('Pooja')) setStrokeColor('#D97706');
                    else if (r.includes('Kitchen')) setStrokeColor('#DC2626');
                    else if (r.includes('Master')) setStrokeColor('#059669');
                    else setStrokeColor('#2563EB');
                  }}
                  className="bg-white border border-[#D5C3B9] rounded-xl px-3 py-1 font-bold text-[#502C12]"
                >
                  <option value="Living Room">🛋️ Living Room</option>
                  <option value="Master Bed">👑 Master Bedroom (SW)</option>
                  <option value="Kitchen (Agni SE)">🔥 Modular Kitchen (SE)</option>
                  <option value="Pooja Room (Ishanya NE)">✨ Pooja Room (Ishanya NE)</option>
                  <option value="Bathroom">🚿 Bathroom / Toilet</option>
                  <option value="Balcony">🌿 Balcony / Sitout</option>
                  <option value="Parking Porch">🚗 Car Parking Porch</option>
                  <option value="Stairs Core">🪜 Staircase Core</option>
                </select>
              </div>
            )}

            {/* If Stamp tool is active */}
            {tool === 'stamp' && (
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#502C12]">Stamp Item:</span>
                <div className="flex items-center gap-1.5">
                  {[
                    { id: 'bed', label: '🛏️ Bed' },
                    { id: 'sofa', label: '🛋️ Sofa' },
                    { id: 'pooja', label: '🪔 Mandir' },
                    { id: 'kitchen', label: '🍳 Stove' },
                    { id: 'dining', label: '🍽️ Dining' },
                    { id: 'bath', label: '🚿 WC' },
                    { id: 'stairs', label: '🪜 Stairs' },
                    { id: 'car', label: '🚗 Car' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setSelectedStamp(st.id)}
                      className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-colors ${
                        selectedStamp === st.id
                          ? 'bg-[#502C12] text-white'
                          : 'bg-white text-[#51443D] hover:bg-stone-100 border border-stone-200'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* If Text tool is active */}
            {tool === 'text' && (
              <div className="flex items-center gap-2 flex-1 max-w-md">
                <span className="font-bold text-[#502C12] shrink-0">Annotation Text:</span>
                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="e.g. Master Bed 14x12 with Wardrobe Niche"
                  className="bg-white border border-[#D5C3B9] rounded-xl px-3 py-1 font-bold text-xs text-[#502C12] w-full"
                />
              </div>
            )}

            {/* Color Swatches & Stroke Width */}
            <div className="flex items-center gap-2 ml-auto">
              <span className="font-bold text-[#83746C] text-[11px]">Pen Color:</span>
              <div className="flex items-center gap-1">
                {[
                  { hex: '#1E3A8A', title: 'Blueprint Blue' },
                  { hex: '#1E293B', title: 'Dark Charcoal' },
                  { hex: '#059669', title: 'Vastu Green' },
                  { hex: '#D97706', title: 'Pooja Amber' },
                  { hex: '#DC2626', title: 'Kitchen Red' },
                  { hex: '#7C3AED', title: 'Royal Purple' },
                ].map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setStrokeColor(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`w-6 h-6 rounded-full transition-transform cursor-pointer ${
                      strokeColor === c.hex
                        ? 'ring-2 ring-[#502C12] ring-offset-1 scale-110'
                        : 'border border-black/20 hover:scale-105'
                    }`}
                    title={c.title}
                  />
                ))}
              </div>

              <div className="h-4 w-px bg-stone-300 mx-1" />

              {/* Stroke Width */}
              <div className="flex items-center gap-1">
                {[2, 4, 7].map((w) => (
                  <button
                    key={w}
                    onClick={() => setStrokeWidth(w)}
                    className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                      strokeWidth === w ? 'bg-[#502C12] text-white' : 'bg-white text-stone-600 border'
                    }`}
                  >
                    {w === 2 ? 'Thin' : w === 4 ? 'Med' : 'Thick'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Canvas Wrapper */}
          <div className="relative w-full rounded-3xl overflow-hidden shadow-xl border-2 border-[#D5C3B9] bg-white group cursor-crosshair">
            <canvas
              ref={canvasRef}
              onMouseDown={handleStartDraw}
              onMouseMove={handleMoveDraw}
              onMouseUp={handleEndDraw}
              onTouchStart={handleStartDraw}
              onTouchMove={handleMoveDraw}
              onTouchEnd={handleEndDraw}
              className="w-full h-[600px] block select-none touch-none"
            />

            {/* Tracing Underlay Overlay Controls */}
            {tracingImage && (
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2.5 rounded-2xl border border-stone-300 shadow-lg flex items-center gap-2 z-10 text-xs">
                <span className="font-bold text-[#502C12]">Tracing Opacity:</span>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={tracingOpacity}
                  onChange={(e) => setTracingOpacity(parseFloat(e.target.value))}
                  className="w-20 accent-[#6B4226]"
                />
                <button
                  onClick={() => setTracingImage(null)}
                  className="text-rose-600 font-bold hover:underline ml-1"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Quick Trace Upload Trigger Button at Bottom Left */}
            <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white backdrop-blur-md text-[#502C12] border border-stone-300 shadow-md font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                title="Upload a photo of your paper napkin sketch or architectural plan"
              >
                <Upload size={14} className="text-[#6B4226]" />
                <span>Trace Paper Sketch</span>
              </button>
            </div>

            {/* Bottom Right: Live Stamp / Drawing Status */}
            <div className="absolute bottom-4 right-4 z-10 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-white text-[11px] font-mono flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Active Tool: {tool.toUpperCase()}</span>
            </div>
          </div>

          {/* Bottom Canvas Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadPNG}
                className="px-4 py-2 rounded-2xl bg-white hover:bg-stone-50 border border-[#D5C3B9] text-[#502C12] font-bold text-xs shadow-xs flex items-center gap-2 transition-all cursor-pointer"
              >
                <Download size={14} className="text-[#6B4226]" />
                <span>Export Sketch PNG</span>
              </button>

              <button
                onClick={() => onNavigate('floorplans')}
                className="px-4 py-2 rounded-2xl bg-[#FAF7F2] hover:bg-[#F0EAE1] text-[#502C12] font-bold text-xs border border-[#D5C3B9] flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Armchair size={14} />
                <span>View Standard Catalogue Plans</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleAIConvertSketch}
                disabled={isGenerating3D}
                className="px-5 py-2.5 rounded-2xl bg-[#502C12] hover:bg-[#6B4226] text-white font-bold text-xs shadow-md flex items-center gap-2 transition-all cursor-pointer disabled:opacity-60 active:scale-98"
              >
                <Sparkles size={16} className="text-[#D4AF37]" />
                <span>{isGenerating3D ? 'AI Analyzing Sketch & Area...' : 'AI Convert to 3D Blueprint'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Idea Specification & Architect Review Panel */}
        <div className="space-y-5">
          {/* Project Details Form Card */}
          <div className="bg-white p-5 rounded-3xl border border-[#E7E2D9] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Home size={18} className="text-[#6B4226]" />
                <h3 className="font-bold text-sm text-[#1D1B16] font-display">Idea Details</h3>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                Custom Idea
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#83746C] font-semibold mb-1">Project / Idea Title</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#D5C3B9] rounded-xl p-2.5 font-bold text-[#502C12]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#83746C] font-semibold mb-1">Plot Dimensions</label>
                  <input
                    type="text"
                    value={plotDimensions}
                    onChange={(e) => setPlotDimensions(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#D5C3B9] rounded-xl p-2.5 font-bold text-[#502C12]"
                  />
                </div>
                <div>
                  <label className="block text-[#83746C] font-semibold mb-1">Plot Facing</label>
                  <select
                    value={plotFacing}
                    onChange={(e) => setPlotFacing(e.target.value as any)}
                    className="w-full bg-[#FAF7F2] border border-[#D5C3B9] rounded-xl p-2.5 font-bold text-[#502C12]"
                  >
                    <option value="East">East Facing (Surya)</option>
                    <option value="North">North Facing (Kubera)</option>
                    <option value="West">West Facing (Varuna)</option>
                    <option value="South">South Facing (Yama)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#83746C] font-semibold mb-1">Special Ideas & Customization Notes</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Want open pooja niche with east light, double-height ceiling in dining, ground floor elderly bedroom with zero-step bath..."
                  className="w-full bg-[#FAF7F2] border border-[#D5C3B9] rounded-xl p-2.5 font-medium text-[#502C12] resize-none"
                />
              </div>
            </div>
          </div>

          {/* AI Analysis & Cost Estimation Card */}
          {aiAnalysisResult && (
            <div className="bg-gradient-to-br from-[#FAF7F2] to-amber-50/40 p-5 rounded-3xl border border-[#D5C3B9] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[#D4AF37]" />
                  <h3 className="font-bold text-sm text-[#502C12] font-display">AI Blueprint Analysis</h3>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFE088] text-[#502C12]">
                  {aiAnalysisResult.bhkType}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="p-2.5 bg-white rounded-2xl border border-stone-200 shadow-2xs">
                  <span className="text-[10px] text-stone-500 font-semibold block">Total Carpet Area</span>
                  <span className="text-base font-bold text-[#502C12] font-display">{aiAnalysisResult.estimatedSqFt} sq.ft</span>
                </div>

                <div className="p-2.5 bg-white rounded-2xl border border-stone-200 shadow-2xs">
                  <span className="text-[10px] text-stone-500 font-semibold block">Vastu Score</span>
                  <span className="text-base font-bold text-emerald-700 font-display">{aiAnalysisResult.vastuScore}% Harmony</span>
                </div>
              </div>

              <div className="p-3 bg-white/80 rounded-2xl border border-stone-200">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-stone-500 font-semibold">Estimated Build Cost:</span>
                  <span className="font-bold text-[#502C12] text-sm font-display">
                    ₹{aiAnalysisResult.estimatedCostLakh.toFixed(2)} Lakh
                  </span>
                </div>
                <p className="text-[11px] text-stone-600 leading-snug">
                  {aiAnalysisResult.vastuVerdict}
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B5E3C]">AI Architectural Recommendations</span>
                {aiAnalysisResult.keyHighlights.map((hl, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[11px] text-[#51443D]">
                    <Check size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Submit to Certified Architect Card */}
          <div className="bg-[#502C12] text-white p-5 rounded-3xl shadow-xl space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-white/10 flex items-center justify-center text-[#D4AF37]">
                <HardHat size={20} />
              </div>
              <div>
                <h4 className="font-bold text-xs font-display text-white">Certified Architect Sign-Off</h4>
                <p className="text-[10px] text-stone-300">Ar. Rohan Deshmukh (COA #CA/2018/98421)</p>
              </div>
            </div>

            <p className="text-xs text-stone-200 leading-relaxed">
              Have your hand-drawn sketch turned into official CAD working drawings, municipal BBMP sanction files, and 3D structural twin.
            </p>

            <button
              onClick={handleSubmitToArchitect}
              className="w-full py-3 rounded-2xl bg-[#D4AF37] hover:bg-[#C5A059] text-[#502C12] font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <Send size={15} />
              <span>Submit Idea to Architect</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
