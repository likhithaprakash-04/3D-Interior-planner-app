import React from 'react';
import { Sparkles, Gift, Crown, ArrowRight, Layers, Flame } from 'lucide-react';
import { UserSubscriptionState, SmallDesignOption } from '../types';

interface FreeTrialBadgeBannerProps {
  subscription: UserSubscriptionState;
  onOpenSubscriptionModal: () => void;
  onOpenSmallDesignTrialHub: () => void;
  compact?: boolean;
}

export const FreeTrialBadgeBanner: React.FC<FreeTrialBadgeBannerProps> = ({
  subscription,
  onOpenSubscriptionModal,
  onOpenSmallDesignTrialHub,
  compact = false,
}) => {
  const isTrial = subscription.tier === 'free_trial';
  const remainingCredits = Math.max(0, subscription.trialSmallDesignsQuota - subscription.trialSmallDesignsUsed);

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-[#EDE0D0] border border-[#D9C5B2] shadow-xs">
        <div className="w-5 h-5 rounded-full bg-[#6B4226] text-[#D4AF37] flex items-center justify-center shrink-0">
          <Sparkles size={11} />
        </div>
        <div className="text-[11px] font-bold text-[#4A3121]">
          {isTrial ? (
            <span>
              Free Trial Active: <strong className="text-[#6B4226]">{remainingCredits}</strong> Small Design Credits
            </span>
          ) : (
            <span className="text-emerald-800">👑 Pro Villa Member</span>
          )}
        </div>
        <button
          onClick={isTrial ? onOpenSmallDesignTrialHub : onOpenSubscriptionModal}
          className="text-[10px] font-bold text-[#6B4226] underline hover:text-[#502C12] ml-1 cursor-pointer"
        >
          {isTrial ? 'Try Small Designs' : 'Manage'}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-[#FAF7F2] via-[#F5EFE6] to-[#EDE0D0] p-3.5 sm:p-4 rounded-2xl border border-[#D9C5B2] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#6B4226] text-white flex items-center justify-center shrink-0 shadow-xs">
          {isTrial ? <Gift size={18} className="text-[#D4AF37]" /> : <Crown size={18} className="text-[#D4AF37]" />}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#4A3121]">
              {isTrial ? '14-Day Free Trial: Small Design Options' : 'Design Pro Villa Plan'}
            </span>
            {isTrial && (
              <span className="text-[9.5px] font-extrabold px-2 py-0.2 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                {subscription.trialDaysRemaining}d left
              </span>
            )}
          </div>
          <p className="text-[11px] text-[#8B5E3C] mt-0.5">
            {isTrial
              ? `You have ${remainingCredits} of ${subscription.trialSmallDesignsQuota} free small design generations remaining (1 BHK, 2 BHK, kitchen & pooja niches).`
              : 'Unlimited 4K 3D interior & exterior renders and full architect video sessions are unlocked.'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {isTrial && (
          <button
            onClick={onOpenSmallDesignTrialHub}
            className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#FAF7F2] text-[#6B4226] border border-[#D9C5B2] text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
          >
            <Layers size={13} className="text-[#D4AF37]" />
            <span>Small Design Library</span>
          </button>
        )}
        <button
          onClick={onOpenSubscriptionModal}
          className="px-3.5 py-1.5 rounded-xl bg-[#6B4226] hover:bg-[#502C12] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
        >
          {isTrial ? (
            <>
              <Crown size={13} className="text-[#D4AF37]" />
              <span>Upgrade Plan</span>
            </>
          ) : (
            <span>Manage Plan</span>
          )}
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
};
