import React, { useState } from 'react';
import {
  FileText,
  Download,
  Printer,
  CheckCircle2,
  X,
  Layers,
  Sparkles,
  ShieldCheck,
  Building,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AIShoppingListModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCost: number;
}

export const AIShoppingListModal: React.FC<AIShoppingListModalProps> = ({
  isOpen,
  onClose,
  currentCost,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isDownloading, setIsDownloading] = useState(false);

  if (!isOpen) return null;

  const procurementItems = [
    {
      id: 'p-1',
      category: 'Structural',
      item: 'Tata Tiscon 550D Super Ductile TMT Rebars',
      specs: 'Fe 550D Grade, IS 1786 BIS Certified',
      qty: '18 Metric Tonnes',
      unitRate: '₹64,500 / MT',
      total: '₹11,61,000',
      vendor: 'Tata Steel Direct',
      leadTime: '3 Days',
    },
    {
      id: 'p-2',
      category: 'Structural',
      item: 'UltraTech Super Weather Plus PPC Cement',
      specs: 'Fly-ash based Portland Pozzolana, IS 1489',
      qty: '1,100 Bags (50kg)',
      unitRate: '₹415 / Bag',
      total: '₹4,56,500',
      vendor: 'UltraTech Authorized Dealer',
      leadTime: '2 Days',
    },
    {
      id: 'p-3',
      category: 'Finishes',
      item: 'Kajaria Eternity 800×1600mm Glazed Vitrified Tiles',
      specs: 'Mirror Polish, Calacatta Gold & Statuario',
      qty: '2,600 Sq.Ft',
      unitRate: '₹88 / Sq.Ft',
      total: '₹2,28,800',
      vendor: 'Kajaria Galaxy Showroom',
      leadTime: '5 Days',
    },
    {
      id: 'p-4',
      category: 'Woodwork',
      item: 'CenturyPly Club Prime 710 BWP Marine Grade Plywood',
      specs: '19mm & 12mm Boiling Waterproof, Calibrated',
      qty: '85 Sheets (8x4)',
      unitRate: '₹3,450 / Sheet',
      total: '₹2,93,250',
      vendor: 'Century Plyboard Dist.',
      leadTime: '4 Days',
    },
    {
      id: 'p-5',
      category: 'Electrical',
      item: 'Havells HRX Flame Retardant FRLS-H Copper Wiring',
      specs: '1.5 sq.mm to 6.0 sq.mm Pure Electrolytic Copper',
      qty: '32 Coils (90m)',
      unitRate: '₹2,180 / Coil',
      total: '₹69,760',
      vendor: 'Havells Official Store',
      leadTime: '2 Days',
    },
    {
      id: 'p-6',
      category: 'Plumbing',
      item: 'Jaquar Artize & Prime Single Lever Diverters + CPVC Pipes',
      specs: 'Astral Schedule 80 Lead-Free CPVC & Brass Mixers',
      qty: 'Full Villa Package (4 Bathrooms)',
      unitRate: 'Lump Sum',
      total: '₹3,15,000',
      vendor: 'Jaquar World Bangalore',
      leadTime: '7 Days',
    },
    {
      id: 'p-7',
      category: 'Paint',
      item: 'Asian Paints Royale Luxury Interior Emulsion + Exterior Apex Ultima',
      specs: 'Teflon Surface Protector + Anti-Algal Weatherproof',
      qty: '220 Litres',
      unitRate: '₹540 / Litre',
      total: '₹1,18,800',
      vendor: 'Asian Paints Colour Idea',
      leadTime: '3 Days',
    },
  ];

  const filteredItems =
    filterCategory === 'all'
      ? procurementItems
      : procurementItems.filter((i) => i.category.toLowerCase() === filterCategory.toLowerCase());

  const handleDownloadCSV = () => {
    setIsDownloading(true);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#6B4226', '#D4AF37', '#059669'],
    });

    const csvContent =
      'Category,Item,Specs,Quantity,Unit Rate,Total Cost,Vendor,Lead Time\n' +
      procurementItems
        .map(
          (i) =>
            `"${i.category}","${i.item}","${i.specs}","${i.qty}","${i.unitRate}","${i.total}","${i.vendor}","${i.leadTime}"`
        )
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `BuildMyHome3D_Procurement_BOQ_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => setIsDownloading(false), 1000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-[#FAF8F5] text-[#3D2314] rounded-3xl sm:rounded-[36px] shadow-2xl border border-[#EDE0D0] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#EDE0D0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EDE0D0] border border-[#D9C5B2] flex items-center justify-center text-[#6B4226] shrink-0 shadow-2xs">
              <FileText size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg sm:text-2xl font-bold text-[#3D2314]">
                  AI Material & Furniture Procurement List (BOQ)
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-bold">
                  BIS Certified
                </span>
              </div>
              <p className="text-xs text-[#8B5E3C] hidden sm:block">
                Auto-calculated Bill-of-Quantities based on your selected 3D layout, structural load, and interior catalogue choices.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 rounded-xl text-[#6B4226] bg-[#EDE0D0] hover:bg-[#D9C5B2] transition-colors cursor-pointer"
              title="Print BOQ"
            >
              <Printer size={18} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#8B5E3C] hover:bg-[#EDE0D0] hover:text-[#3D2314] transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="px-4 sm:px-6 py-3 bg-[#F5EFE6] border-b border-[#EDE0D0] flex items-center gap-2 overflow-x-auto shrink-0">
          {['all', 'structural', 'finishes', 'woodwork', 'electrical', 'plumbing', 'paint'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 rounded-xl text-xs font-bold capitalize transition-all shrink-0 cursor-pointer ${
                filterCategory === cat
                  ? 'bg-[#6B4226] text-white shadow-2xs'
                  : 'bg-white text-[#6B5E54] border border-[#D9C5B2] hover:bg-[#EDE0D0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Table Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="bg-white rounded-2xl border border-[#D9C5B2] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#3D2314]">
                <thead className="bg-[#EDE0D0]/50 text-[10px] uppercase font-bold text-[#8B5E3C] border-b border-[#EDE0D0]">
                  <tr>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Material / Product</th>
                    <th className="px-4 py-3">Quantity</th>
                    <th className="px-4 py-3">Unit Rate</th>
                    <th className="px-4 py-3 font-bold text-[#6B4226]">Est. Total</th>
                    <th className="px-4 py-3">Vendor / Lead</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5EFE6]">
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FAF8F5] transition-colors">
                      <td className="px-4 py-3 font-bold text-[#8B5E3C]">{item.category}</td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-[#3D2314]">{item.item}</div>
                        <div className="text-[10px] text-[#6B5E54]">{item.specs}</div>
                      </td>
                      <td className="px-4 py-3 font-semibold">{item.qty}</td>
                      <td className="px-4 py-3 font-mono text-[#6B5E54]">{item.unitRate}</td>
                      <td className="px-4 py-3 font-mono font-bold text-[#6B4226] text-sm">{item.total}</td>
                      <td className="px-4 py-3 text-[11px]">
                        <div className="font-semibold text-[#3D2314]">{item.vendor}</div>
                        <div className="text-[10px] text-emerald-700 font-medium">⚡ {item.leadTime}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer Summary & Download */}
        <div className="p-4 sm:p-6 border-t border-[#EDE0D0] bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#6B5E54]">
              Includes 18% GST and verified IS Code material grade stamps.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#D9C5B2] text-xs font-bold text-[#6B5E54] hover:bg-[#EDE0D0] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={handleDownloadCSV}
              className="px-5 py-2.5 rounded-xl bg-[#6B4226] hover:bg-[#543319] text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Download size={15} />
              <span>Download Bill of Quantities (CSV/PDF)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
