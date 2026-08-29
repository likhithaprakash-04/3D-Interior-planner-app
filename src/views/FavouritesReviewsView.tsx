import React, { useState } from 'react';
import { UserProfile, FloorPlan, ActiveTab } from '../types';
import { MOCK_FLOOR_PLANS, MOCK_REVIEWS } from '../data/mockData';
import {
  Heart,
  Star,
  Share2,
  Box,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

interface FavouritesReviewsViewProps {
  user: UserProfile;
  onSelectPlan: (plan: FloorPlan) => void;
  onNavigate: (tab: ActiveTab) => void;
}

export const FavouritesReviewsView: React.FC<FavouritesReviewsViewProps> = ({
  user,
  onSelectPlan,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'favourites' | 'reviews'>('favourites');
  const [savedPlans, setSavedPlans] = useState<FloorPlan[]>(MOCK_FLOOR_PLANS.slice(0, 2));

  const handleShareWhatsApp = (plan: FloorPlan) => {
    const text = encodeURIComponent(
      `Check out my custom 3D home design on BuildMyHome 3D!\nPlan: ${plan.title}\nBHK: ${plan.bhk} (${plan.floors})\nBuilt-up: ${plan.builtUpAreaSqFt} sq.ft\nVastu Score: ${plan.vastuScore}%\nEstimated Cost: ₹${(plan.estimatedCost / 100000).toFixed(1)}L`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E7E2D9] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE088]/30 text-[#735C00] text-xs font-bold mb-1">
            <Heart size={14} />
            <span>Saved Moodboard & Homeowner Feedback</span>
          </div>
          <h1 className="text-2xl font-bold text-[#502C12] font-display">
            Favourites & Verified Reviews
          </h1>
          <p className="text-xs text-[#83746C] mt-0.5">
            Access saved floor plans, share with family via WhatsApp, and read testimonials from verified Indian homeowners.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex bg-[#F5EFE6] p-1 rounded-2xl border border-[#D5C3B9]">
          <button
            onClick={() => setActiveTab('favourites')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'favourites'
                ? 'bg-[#502C12] text-white shadow-xs'
                : 'text-[#51443D] hover:text-[#502C12]'
            }`}
          >
            ❤️ Saved Plans ({savedPlans.length})
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'reviews'
                ? 'bg-[#502C12] text-white shadow-xs'
                : 'text-[#51443D] hover:text-[#502C12]'
            }`}
          >
            ⭐ Homeowner Reviews ({MOCK_REVIEWS.length})
          </button>
        </div>
      </div>

      {activeTab === 'favourites' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedPlans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E7E2D9] hover:border-[#6B4226] transition-all shadow-xs flex flex-col justify-between"
            >
              <div className="relative h-52 bg-[#EDE0D0]">
                <img
                  src={plan.imageThumbnail}
                  alt={plan.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#502C12]/90 backdrop-blur-xs text-white text-[11px] font-bold">
                    {plan.bhk}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#C5A059] text-[#241A00] text-[11px] font-bold shadow-xs">
                    ★ {plan.vastuScore}% Vastu
                  </span>
                </div>

                <button
                  onClick={() => handleShareWhatsApp(plan)}
                  className="absolute top-3 right-3 p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg transition-transform hover:scale-105"
                  title="Share on WhatsApp"
                >
                  <Share2 size={16} />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <h3 className="font-bold text-base text-[#502C12]">{plan.title}</h3>
                  <p className="text-xs text-[#83746C] mt-1">{plan.description}</p>

                  <div className="grid grid-cols-3 gap-2 py-2 mt-2 border-y border-[#E7E2D9] text-center text-xs">
                    <div>
                      <span className="text-[10px] text-[#83746C] block">Area</span>
                      <strong>{plan.builtUpAreaSqFt} sq.ft</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#83746C] block">Facing</span>
                      <strong>{plan.facing}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#83746C] block">Cost</span>
                      <strong className="text-[#6B4226]">₹{(plan.estimatedCost / 100000).toFixed(1)}L</strong>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onSelectPlan(plan);
                      onNavigate('interior');
                    }}
                    className="flex-1 py-2.5 bg-[#502C12] hover:bg-[#6B4226] text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Box size={14} /> Open in 3D Studio
                  </button>
                  <button
                    onClick={() => handleShareWhatsApp(plan)}
                    className="px-4 py-2.5 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                  >
                    <Share2 size={14} /> WhatsApp
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Verified Reviews Showcase */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 border border-[#E7E2D9] space-y-4 shadow-xs"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-12 h-12 rounded-full object-cover border border-[#D5C3B9]"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-[#502C12]">{rev.author}</h4>
                    <p className="text-xs text-[#83746C]">{rev.location} • {rev.bhk}</p>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 bg-[#FFE088]/40 px-2 py-1 rounded-lg">
                  <Star size={13} className="fill-[#C5A059] text-[#C5A059]" />
                  <span className="text-xs font-bold text-[#735C00]">{rev.rating}.0</span>
                </div>
              </div>

              <p className="text-xs text-[#4A3121] leading-relaxed italic">"{rev.comment}"</p>

              {/* Photo of Completed Villa */}
              <div className="rounded-2xl overflow-hidden h-40 bg-[#EDE0D0]">
                <img
                  src={rev.housePhoto}
                  alt="Completed house"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex justify-between items-center text-[11px] text-[#83746C] pt-2 border-t border-[#E7E2D9]">
                <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 size={13} /> Verified Build Completed
                </span>
                <span>{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
