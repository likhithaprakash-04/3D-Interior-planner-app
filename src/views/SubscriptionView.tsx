import React, { useState } from 'react';
import {
  Sparkles,
  Zap,
  Check,
  X,
  CreditCard,
  ShieldCheck,
  Gift,
  Clock,
  Layers,
  Crown,
  FileText,
  HelpCircle,
  Download,
  Flame,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  RefreshCw,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SUBSCRIPTION_PLANS, SMALL_DESIGN_OPTIONS } from '../data/subscriptionData';
import {
  UserSubscriptionState,
  SubscriptionTier,
  SmallDesignOption,
  UserProfile,
  ActiveTab,
} from '../types';

interface SubscriptionViewProps {
  subscription: UserSubscriptionState;
  onUpdateSubscription: (sub: UserSubscriptionState) => void;
  user: UserProfile;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenSmallDesignTrial?: (option?: SmallDesignOption) => void;
}

export const SubscriptionView: React.FC<SubscriptionViewProps> = ({
  subscription,
  onUpdateSubscription,
  user,
  onNavigateTab,
  onOpenSmallDesignTrial,
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>(
    subscription.billingCycle || 'yearly'
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const handleSelectPlan = (planId: SubscriptionTier) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId);
      if (planId === 'free_trial') {
        const updated: UserSubscriptionState = {
          tier: 'free_trial',
          planName: 'Free Trial (Small Design Starter)',
          trialActive: true,
          trialDaysRemaining: 14,
          trialStartDate: new Date().toISOString(),
          trialSmallDesignsQuota: 5,
          trialSmallDesignsUsed: subscription.trialSmallDesignsUsed || 0,
          billingCycle,
          renewalDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'trialing',
          autoRenew: false,
        };
        onUpdateSubscription(updated);
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#6B4226', '#10B981'],
        });
        setNotification('14-Day Free Trial activated with 5 Small Design Option credits!');
      } else {
        const updated: UserSubscriptionState = {
          tier: planId,
          planName: plan?.name || 'Design Pro Villa',
          trialActive: false,
          trialDaysRemaining: 0,
          trialStartDate: subscription.trialStartDate,
          trialSmallDesignsQuota: -1,
          trialSmallDesignsUsed: subscription.trialSmallDesignsUsed,
          billingCycle,
          renewalDate: new Date(
            Date.now() + (billingCycle === 'yearly' ? 365 : 30) * 24 * 60 * 60 * 1000
          ).toISOString(),
          status: 'active',
          autoRenew: true,
        };
        onUpdateSubscription(updated);
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#D4AF37', '#6B4226', '#FFD700'],
        });
        setNotification(`Successfully upgraded to ${plan?.name}! All Pro 3D design features are unlocked.`);
      }
      setTimeout(() => setNotification(null), 4000);
    }, 700);
  };

  const handleUseTrialOption = (opt: SmallDesignOption) => {
    if (
      subscription.tier === 'free_trial' &&
      subscription.trialSmallDesignsUsed < subscription.trialSmallDesignsQuota
    ) {
      onUpdateSubscription({
        ...subscription,
        trialSmallDesignsUsed: subscription.trialSmallDesignsUsed + 1,
      });
    }
    if (onOpenSmallDesignTrial) {
      onOpenSmallDesignTrial(opt);
    } else {
      if (opt.category === 'floorplan') onNavigateTab('floorplans');
      else if (opt.category === 'vastu') onNavigateTab('vastu');
      else onNavigateTab('interior');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Notification */}
      {notification && (
        <div className="bg-emerald-700 text-white px-6 py-3 rounded-2xl flex items-center justify-between text-xs font-bold animate-fade-in shadow-md">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{notification}</span>
          </div>
          <button onClick={() => setNotification(null)} className="text-white/80 hover:text-white">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#502C12] via-[#6B4226] to-[#805533] p-6 sm:p-8 rounded-3xl text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F5EFE6] text-xs font-bold">
              <Gift size={13} className="text-[#D4AF37]" />
              <span>14-Day Free Trial Available for Small Design Options</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif">
              Subscription & Small Design Options Trial
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 max-w-2xl leading-relaxed">
              Design your dream home with flexible plans. Start with our 14-day free trial for small room designs, 2D floor plans, and Vastu checks—no credit card required.
            </p>
          </div>

          {/* Current Status Box */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shrink-0 min-w-[240px]">
            <div className="text-[10px] font-bold uppercase tracking-wider text-stone-300">Active Membership</div>
            <div className="text-lg font-bold text-[#D4AF37] flex items-center gap-2 mt-1 font-serif">
              {subscription.tier === 'free_trial' ? <Sparkles size={18} /> : <Crown size={18} />}
              <span>{subscription.planName}</span>
            </div>

            {subscription.tier === 'free_trial' ? (
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-stone-200">
                  <span>Small Design Credits</span>
                  <span className="font-bold">
                    {subscription.trialSmallDesignsQuota - subscription.trialSmallDesignsUsed} of{' '}
                    {subscription.trialSmallDesignsQuota} Left
                  </span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D4AF37] rounded-full transition-all"
                    style={{
                      width: `${(subscription.trialSmallDesignsUsed / subscription.trialSmallDesignsQuota) * 100}%`,
                    }}
                  />
                </div>
                <div className="text-[10px] text-stone-300 flex items-center justify-between pt-1">
                  <span>{subscription.trialDaysRemaining} Days Remaining</span>
                  <span className="text-emerald-400 font-bold">100% Free</span>
                </div>
              </div>
            ) : (
              <div className="mt-2 text-xs text-stone-200 flex items-center gap-1.5">
                <Check size={14} className="text-emerald-400" />
                <span>Unlimited 3D Renders & CAD Downloads</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Small Design Options Free Trial Showcase Banner */}
      <div className="bg-white rounded-3xl p-6 border border-[#D9C5B2] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D9C5B2]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6B4226]">
              <Flame size={14} className="text-[#D4AF37]" />
              <span>Small Design Option Templates (Free Trial)</span>
            </div>
            <h2 className="text-lg font-serif font-bold text-[#4A3121] mt-0.5">
              Ready-to-Use Compact Room & Home Presets
            </h2>
            <p className="text-xs text-[#8B5E3C]">
              Generate and test these small design layouts instantly without consuming your main project construction budget.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-xl">
              ✓ 5 Free Generations Included
            </span>
          </div>
        </div>

        {/* Small Designs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SMALL_DESIGN_OPTIONS.map((opt) => (
            <div
              key={opt.id}
              className="bg-[#FAF7F2] rounded-2xl border border-[#D9C5B2] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className="relative h-36 overflow-hidden bg-stone-100">
                <img
                  src={opt.renderImageUrl}
                  alt={opt.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2">
                  <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-md bg-[#6B4226] text-white">
                    {opt.tag}
                  </span>
                </div>
                <div className="absolute bottom-2 right-2">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-white/95 text-[#4A3121] shadow-xs">
                    {opt.sqFtRange}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] uppercase font-bold text-[#8B5E3C]">{opt.roomType}</div>
                  <h3 className="font-serif font-bold text-xs text-[#4A3121] mt-0.5 line-clamp-1">{opt.title}</h3>
                  <p className="text-[11px] text-[#8B5E3C] mt-1 line-clamp-2 leading-relaxed">{opt.description}</p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {opt.features.map((f, idx) => (
                    <span
                      key={idx}
                      className="text-[9px] px-1.5 py-0.5 rounded-md bg-white border border-[#D9C5B2] text-[#4A3121] font-semibold"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#D9C5B2]/60 flex items-center justify-between">
                  <div>
                    <div className="text-[9px] uppercase text-[#8B5E3C] font-bold">Est. Cost</div>
                    <div className="text-xs font-extrabold text-[#6B4226]">{opt.estimatedCostINR}</div>
                  </div>

                  <button
                    onClick={() => handleUseTrialOption(opt)}
                    className="px-3 py-1.5 rounded-xl bg-[#6B4226] hover:bg-[#502C12] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                  >
                    <Sparkles size={12} className="text-[#D4AF37]" />
                    <span>Try Small Design</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Plans Section */}
      <div className="space-y-6">
        {/* Billing Switcher */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-3xl border border-[#D9C5B2] shadow-xs">
          <div>
            <h3 className="text-sm font-bold text-[#4A3121] font-serif">Upgrade or Change Plan</h3>
            <p className="text-xs text-[#8B5E3C]">Choose the tier that matches your construction project phase</p>
          </div>

          <div className="flex items-center bg-[#EDE0D0] p-1 rounded-xl border border-[#D9C5B2]">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#6B4226] text-white shadow-xs'
                  : 'text-[#4A3121] hover:text-[#6B4226]'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                billingCycle === 'yearly'
                  ? 'bg-[#6B4226] text-white shadow-xs'
                  : 'text-[#4A3121] hover:text-[#6B4226]'
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-[#D4AF37] text-[#502C12]">
                SAVE 45%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isCurrent = subscription.tier === plan.id;
            const price = billingCycle === 'yearly' ? plan.priceYearlyINR : plan.priceMonthlyINR;
            const formattedPrice =
              plan.priceMonthlyINR === 0
                ? '₹0'
                : billingCycle === 'yearly'
                ? `₹${plan.priceYearlyINR.toLocaleString('en-IN')}`
                : `₹${plan.priceMonthlyINR.toLocaleString('en-IN')}`;
            const period = plan.priceMonthlyINR === 0 ? '14 Days Free' : billingCycle === 'yearly' ? '/ year' : '/ month';

            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-6 flex flex-col justify-between transition-all relative ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-white to-[#F7EFE5] border-2 border-[#D4AF37] shadow-xl ring-2 ring-[#D4AF37]/20 scale-[1.02]'
                    : 'bg-white border border-[#D9C5B2] shadow-sm hover:shadow-md'
                }`}
              >
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  {plan.badge && (
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        plan.highlighted
                          ? 'bg-[#D4AF37] text-[#502C12]'
                          : plan.id === 'free_trial'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-[#D9C5B2] text-[#4A3121]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                  {isCurrent && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white flex items-center gap-1">
                      <Check size={10} /> Active Plan
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-serif text-lg font-bold text-[#4A3121]">{plan.name}</h3>
                  <p className="text-xs text-[#8B5E3C] mt-1 min-h-[32px]">{plan.subtitle}</p>

                  <div className="my-4 pt-3 border-t border-[#D9C5B2]/60">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold text-[#4A3121] font-display">{formattedPrice}</span>
                      <span className="text-xs text-[#8B5E3C] font-semibold">{period}</span>
                    </div>
                    {plan.id === 'free_trial' && (
                      <p className="text-[11px] font-semibold text-emerald-700 mt-1">
                        🎁 Includes 5 Free Small Design Option generations
                      </p>
                    )}
                    {plan.priceMonthlyINR > 0 && billingCycle === 'yearly' && (
                      <p className="text-[11px] text-[#8B5E3C] mt-0.5">
                        Equivalent to ₹{Math.round(plan.priceYearlyINR / 12)} / month
                      </p>
                    )}
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 my-4">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#8B5E3C]">Key Highlights</div>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs">
                        {feat.included ? (
                          <div
                            className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              feat.isHighlight ? 'bg-[#D4AF37] text-[#502C12]' : 'bg-emerald-100 text-emerald-700'
                            }`}
                          >
                            <Check size={10} />
                          </div>
                        ) : (
                          <div className="w-4 h-4 rounded-full bg-stone-200 text-stone-400 flex items-center justify-center shrink-0 mt-0.5">
                            <X size={10} />
                          </div>
                        )}
                        <span
                          className={`${
                            feat.included
                              ? feat.isHighlight
                                ? 'font-bold text-[#4A3121]'
                                : 'text-[#4A3121]'
                              : 'text-stone-400 line-through'
                          } leading-tight`}
                        >
                          {feat.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#D9C5B2]/60 mt-auto">
                  <button
                    disabled={isProcessing || (isCurrent && plan.id !== 'free_trial')}
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      isCurrent
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : plan.highlighted
                        ? 'bg-[#6B4226] hover:bg-[#502C12] text-white shadow-md hover:shadow-lg'
                        : plan.id === 'free_trial'
                        ? 'bg-[#D4AF37] hover:bg-[#C5A059] text-[#502C12] font-extrabold shadow-xs'
                        : 'bg-white hover:bg-[#EDE0D0] text-[#4A3121] border border-[#D9C5B2]'
                    }`}
                  >
                    {isProcessing ? (
                      <span>Updating...</span>
                    ) : isCurrent ? (
                      <>
                        <Check size={14} />
                        <span>Current Active Tier</span>
                      </>
                    ) : (
                      <>
                        <span>{plan.ctaLabel}</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature Comparison Matrix */}
      <div className="bg-white rounded-3xl p-6 border border-[#D9C5B2] shadow-xs space-y-4">
        <h3 className="font-serif text-base font-bold text-[#4A3121]">Detailed Plan Comparison Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#D9C5B2] bg-[#FAF7F2]">
                <th className="p-3 font-bold text-[#4A3121]">Features</th>
                <th className="p-3 font-bold text-[#6B4226] text-center">Free Trial (Small Designs)</th>
                <th className="p-3 font-bold text-[#D4AF37] text-center">Design Pro Villa</th>
                <th className="p-3 font-bold text-[#4A3121] text-center">Architect Studio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9C5B2]/40">
              <tr>
                <td className="p-3 text-[#4A3121] font-medium">Small Design Option Generations (1 & 2 BHK)</td>
                <td className="p-3 text-center font-bold text-emerald-700">5 Credits</td>
                <td className="p-3 text-center font-bold text-[#6B4226]">Unlimited</td>
                <td className="p-3 text-center font-bold text-[#6B4226]">Unlimited</td>
              </tr>
              <tr>
                <td className="p-3 text-[#4A3121] font-medium">Full 3D Villa Exterior & Interior Studio</td>
                <td className="p-3 text-center text-[#8B5E3C]">Basic Previews</td>
                <td className="p-3 text-center font-bold text-emerald-700">Photorealistic 4K</td>
                <td className="p-3 text-center font-bold text-emerald-700">Photorealistic 4K</td>
              </tr>
              <tr>
                <td className="p-3 text-[#4A3121] font-medium">360° VR Walkthrough & Room Teleport</td>
                <td className="p-3 text-center text-stone-400">1 Room Sample</td>
                <td className="p-3 text-center font-bold text-emerald-700">All Rooms</td>
                <td className="p-3 text-center font-bold text-emerald-700">All Rooms + White-label</td>
              </tr>
              <tr>
                <td className="p-3 text-[#4A3121] font-medium">Vastu Dosha & 16-Direction Remedies</td>
                <td className="p-3 text-center text-[#8B5E3C]">Basic Score</td>
                <td className="p-3 text-center font-bold text-emerald-700">Complete AI Report</td>
                <td className="p-3 text-center font-bold text-emerald-700">Complete AI Report</td>
              </tr>
              <tr>
                <td className="p-3 text-[#4A3121] font-medium">1-on-1 Certified Architect Video Calls</td>
                <td className="p-3 text-center text-stone-400">—</td>
                <td className="p-3 text-center font-bold text-emerald-700">2 Sessions / mo</td>
                <td className="p-3 text-center font-bold text-emerald-700">Unlimited</td>
              </tr>
              <tr>
                <td className="p-3 text-[#4A3121] font-medium">AutoCAD DWG & CAD 3D File Exports</td>
                <td className="p-3 text-center text-stone-400">—</td>
                <td className="p-3 text-center text-stone-400">—</td>
                <td className="p-3 text-center font-bold text-emerald-700">Full Raw CAD Files</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
