import React, { useState } from 'react';
import {
  X,
  Check,
  Sparkles,
  Zap,
  ShieldCheck,
  CreditCard,
  Gift,
  ArrowRight,
  Clock,
  Layers,
  Crown,
  HelpCircle,
  Download,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SUBSCRIPTION_PLANS, SMALL_DESIGN_OPTIONS } from '../data/subscriptionData';
import { SubscriptionTier, UserSubscriptionState, SmallDesignOption } from '../types';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  subscription: UserSubscriptionState;
  onUpdateSubscription: (sub: UserSubscriptionState) => void;
  onOpenSmallDesignTrial?: (option?: SmallDesignOption) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  subscription,
  onUpdateSubscription,
  onOpenSmallDesignTrial,
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>(subscription.billingCycle || 'yearly');
  const [selectedPlanId, setSelectedPlanId] = useState<SubscriptionTier>(subscription.tier || 'free_trial');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [activeTab, setActiveTab] = useState<'plans' | 'small_designs' | 'faq'>('plans');

  if (!isOpen) return null;

  const handleSelectPlan = (planId: SubscriptionTier) => {
    setSelectedPlanId(planId);
    if (planId === 'free_trial') {
      // Activate free trial
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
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
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#6B4226', '#10B981'],
        });
        setSuccessMessage('14-Day Free Trial activated! 5 Small Design Option credits are ready to use.');
        setShowSuccessToast(true);
        setTimeout(() => setShowSuccessToast(false), 4000);
      }, 600);
    } else {
      // Simulate upgrade
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId);
        const updated: UserSubscriptionState = {
          tier: planId,
          planName: plan?.name || 'Design Pro Villa',
          trialActive: false,
          trialDaysRemaining: 0,
          trialStartDate: subscription.trialStartDate,
          trialSmallDesignsQuota: -1,
          trialSmallDesignsUsed: subscription.trialSmallDesignsUsed,
          billingCycle,
          renewalDate: new Date(Date.now() + (billingCycle === 'yearly' ? 365 : 30) * 24 * 60 * 60 * 1000).toISOString(),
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
        setSuccessMessage(`Successfully upgraded to ${plan?.name}! All Pro 3D features unlocked.`);
        setShowSuccessToast(true);
        setTimeout(() => {
          setShowSuccessToast(false);
          onClose();
        }, 2000);
      }, 800);
    }
  };

  const handleUseTrialCredit = (opt: SmallDesignOption) => {
    if (subscription.tier === 'free_trial' && subscription.trialSmallDesignsUsed < subscription.trialSmallDesignsQuota) {
      const updated: UserSubscriptionState = {
        ...subscription,
        trialSmallDesignsUsed: subscription.trialSmallDesignsUsed + 1,
      };
      onUpdateSubscription(updated);
    }
    if (onOpenSmallDesignTrial) {
      onOpenSmallDesignTrial(opt);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="bg-[#FAF7F2] w-full max-w-5xl rounded-3xl border border-[#D9C5B2] shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-[#502C12] via-[#6B4226] to-[#805533] p-5 sm:p-7 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X size={18} />
          </button>

          <div className="flex flex-wrap items-center justify-between gap-4 pr-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F5EFE6] text-xs font-bold mb-2">
                <Gift size={13} className="text-[#D4AF37]" />
                <span>14-Day Free Trial Available for Small Design Options</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
                Plans & Small Design Options Trial
              </h2>
              <p className="text-xs sm:text-sm text-stone-200 mt-1 max-w-xl">
                Explore compact 1 & 2 BHK floor plans, modular kitchen niches, and 3D Vastu styling with our generous free trial.
              </p>
            </div>

            {/* Current status pill */}
            <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-2xl p-3 text-right">
              <div className="text-[10px] uppercase font-bold text-stone-300">Your Current Status</div>
              <div className="text-sm font-bold text-[#D4AF37] flex items-center gap-1.5 justify-end mt-0.5">
                {subscription.tier === 'free_trial' ? (
                  <>
                    <Clock size={14} />
                    <span>Free Trial ({subscription.trialDaysRemaining}d left)</span>
                  </>
                ) : (
                  <>
                    <Crown size={14} />
                    <span>{subscription.planName}</span>
                  </>
                )}
              </div>
              <div className="text-[11px] text-stone-300 mt-0.5">
                {subscription.tier === 'free_trial'
                  ? `${subscription.trialSmallDesignsUsed}/${subscription.trialSmallDesignsQuota} Small Design Credits Used`
                  : 'Unlimited Design Access'}
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 mt-6 border-b border-white/15 pb-0">
            <button
              onClick={() => setActiveTab('plans')}
              className={`px-4 py-2 text-xs font-bold rounded-t-xl transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'plans'
                  ? 'bg-[#FAF7F2] text-[#502C12] shadow-sm'
                  : 'text-stone-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Zap size={14} className={activeTab === 'plans' ? 'text-[#D4AF37]' : ''} />
              <span>Subscription Plans</span>
            </button>
            <button
              onClick={() => setActiveTab('small_designs')}
              className={`px-4 py-2 text-xs font-bold rounded-t-xl transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'small_designs'
                  ? 'bg-[#FAF7F2] text-[#502C12] shadow-sm'
                  : 'text-stone-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Layers size={14} className={activeTab === 'small_designs' ? 'text-[#D4AF37]' : ''} />
              <span>Included Small Design Options (Free Trial)</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#D4AF37] text-[#502C12] font-black">
                {SMALL_DESIGN_OPTIONS.length} Free
              </span>
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-4 py-2 text-xs font-bold rounded-t-xl transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'faq'
                  ? 'bg-[#FAF7F2] text-[#502C12] shadow-sm'
                  : 'text-stone-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <HelpCircle size={14} />
              <span>Free Trial FAQ</span>
            </button>
          </div>
        </div>

        {/* Success Toast */}
        {showSuccessToast && (
          <div className="bg-emerald-700 text-white px-6 py-3 flex items-center justify-between text-xs font-bold animate-fade-in shadow-inner">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} />
              <span>{successMessage}</span>
            </div>
            <button onClick={() => setShowSuccessToast(false)} className="text-white/80 hover:text-white">
              <X size={14} />
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1 bg-[#FAF7F2]">
          {activeTab === 'plans' && (
            <div className="space-y-6">
              {/* Billing Interval Switcher */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-[#D9C5B2] shadow-xs">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#6B4226]/10 flex items-center justify-center text-[#6B4226]">
                    <Clock size={16} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#4A3121]">Flexible Construction Billing</div>
                    <div className="text-[11px] text-[#8B5E3C]">No lock-in, cancel or upgrade anytime with 1-click</div>
                  </div>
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

              {/* Plans Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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
                      className={`relative rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all ${
                        plan.highlighted
                          ? 'bg-gradient-to-b from-white to-[#F7EFE5] border-2 border-[#D4AF37] shadow-xl ring-2 ring-[#D4AF37]/20 scale-[1.02]'
                          : 'bg-white border border-[#D9C5B2] shadow-sm hover:shadow-md'
                      }`}
                    >
                      {/* Top Badges */}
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
                            <Check size={10} /> Active
                          </span>
                        )}
                      </div>

                      {/* Title & Pricing */}
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#4A3121]">{plan.name}</h3>
                        <p className="text-xs text-[#8B5E3C] mt-1 min-h-[32px]">{plan.subtitle}</p>

                        <div className="my-4 pt-3 border-t border-[#D9C5B2]/60">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-2xl sm:text-3xl font-extrabold text-[#4A3121] font-display">
                              {formattedPrice}
                            </span>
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

                        {/* Features List */}
                        <div className="space-y-2.5 my-4">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#8B5E3C]">
                            What's Included
                          </div>
                          {plan.features.map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs">
                              {feat.included ? (
                                <div
                                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                                    feat.isHighlight
                                      ? 'bg-[#D4AF37] text-[#502C12]'
                                      : 'bg-emerald-100 text-emerald-700'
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

                      {/* CTA Button */}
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
                          {isProcessing && selectedPlanId === plan.id ? (
                            <span>Setting up...</span>
                          ) : isCurrent ? (
                            <>
                              <Check size={14} />
                              <span>Current Plan</span>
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

              {/* Free Trial Banner Helper */}
              <div className="p-4 rounded-2xl bg-[#EDE0D0] border border-[#D9C5B2] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#6B4226] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Sparkles size={20} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#4A3121]">Looking to test small design options for your home?</h4>
                    <p className="text-[11px] text-[#8B5E3C]">
                      The 14-day free trial lets you try 5 compact floor plan & interior styles with zero commitments.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('small_designs')}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-[#FAF7F2] text-[#6B4226] font-bold text-xs border border-[#D9C5B2] shrink-0 cursor-pointer shadow-xs"
                >
                  Browse Free Trial Small Designs
                </button>
              </div>
            </div>
          )}

          {/* Small Designs Gallery Tab */}
          {activeTab === 'small_designs' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#D9C5B2]">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#4A3121]">
                    Included Small Design Options in Free Trial
                  </h3>
                  <p className="text-xs text-[#8B5E3C]">
                    Select any small design below to apply it directly to your 3D canvas or download free trial blueprint.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#D9C5B2] text-xs font-bold text-[#4A3121]">
                  <Flame size={14} className="text-[#D4AF37]" />
                  <span>
                    Trial Quota: {subscription.trialSmallDesignsQuota - subscription.trialSmallDesignsUsed} of{' '}
                    {subscription.trialSmallDesignsQuota} credits remaining
                  </span>
                </div>
              </div>

              {/* Grid of Small Designs */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {SMALL_DESIGN_OPTIONS.map((opt) => (
                  <div
                    key={opt.id}
                    className="bg-white rounded-2xl border border-[#D9C5B2] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div className="relative h-40 overflow-hidden bg-stone-100">
                      <img
                        src={opt.renderImageUrl}
                        alt={opt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2 left-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#6B4226]/90 text-white backdrop-blur-xs">
                          {opt.tag}
                        </span>
                      </div>
                      <div className="absolute bottom-2 right-2">
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-white/95 text-[#4A3121] shadow-xs">
                          {opt.sqFtRange}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-[#8B5E3C]">{opt.roomType}</div>
                        <h4 className="font-serif font-bold text-sm text-[#4A3121] mt-0.5 leading-snug">
                          {opt.title}
                        </h4>
                        <p className="text-xs text-[#8B5E3C] mt-1 line-clamp-2">{opt.description}</p>
                      </div>

                      {/* Feature tags */}
                      <div className="flex flex-wrap gap-1">
                        {opt.features.map((f, i) => (
                          <span
                            key={i}
                            className="text-[9.5px] px-2 py-0.5 rounded-md bg-[#EDE0D0] text-[#4A3121] font-semibold"
                          >
                            {f}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-[#D9C5B2]/60 flex items-center justify-between">
                        <div>
                          <div className="text-[9px] uppercase text-[#8B5E3C] font-bold">Est. Cost</div>
                          <div className="text-xs font-extrabold text-[#6B4226]">{opt.estimatedCostINR}</div>
                        </div>

                        <button
                          onClick={() => handleUseTrialCredit(opt)}
                          className="px-3 py-1.5 rounded-xl bg-[#6B4226] hover:bg-[#502C12] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                        >
                          <Sparkles size={12} className="text-[#D4AF37]" />
                          <span>Use Free Trial</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAQ Tab */}
          {activeTab === 'faq' && (
            <div className="space-y-4 max-w-3xl mx-auto">
              <h3 className="font-serif text-lg font-bold text-[#4A3121] pb-2 border-b border-[#D9C5B2]">
                Frequently Asked Questions about Free Trial & Subscriptions
              </h3>

              <div className="space-y-3">
                <div className="bg-white p-4 rounded-2xl border border-[#D9C5B2]">
                  <h4 className="text-xs font-bold text-[#4A3121] flex items-center gap-2">
                    <ShieldCheck size={16} className="text-emerald-700" />
                    <span>Do I need a credit card to activate the Free Trial?</span>
                  </h4>
                  <p className="text-xs text-[#8B5E3C] mt-1 leading-relaxed">
                    No! The 14-day free trial requires zero credit card or bank details. You instantly receive 5 credits for small design option generations and 2D floor plans.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-[#D9C5B2]">
                  <h4 className="text-xs font-bold text-[#4A3121] flex items-center gap-2">
                    <Layers size={16} className="text-[#6B4226]" />
                    <span>What counts as a "Small Design Option"?</span>
                  </h4>
                  <p className="text-xs text-[#8B5E3C] mt-1 leading-relaxed">
                    Small design options include 1 BHK and 2 BHK compact home layouts, straight/L-shaped modular kitchen designs, single-room 3D living room accent wall styling, Vastu mandir alignments, and balcony terrace setups.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-[#D9C5B2]">
                  <h4 className="text-xs font-bold text-[#4A3121] flex items-center gap-2">
                    <Crown size={16} className="text-[#D4AF37]" />
                    <span>What happens when the 14-day free trial ends?</span>
                  </h4>
                  <p className="text-xs text-[#8B5E3C] mt-1 leading-relaxed">
                    Your saved blueprints and site measurements remain accessible in your account. You can continue using standard features or upgrade to Design Pro Villa for unlimited 3D VR renders and architect video consultations.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-[#D9C5B2]">
                  <h4 className="text-xs font-bold text-[#4A3121] flex items-center gap-2">
                    <CreditCard size={16} className="text-[#6B4226]" />
                    <span>Which payment methods are supported in India?</span>
                  </h4>
                  <p className="text-xs text-[#8B5E3C] mt-1 leading-relaxed">
                    We support all Indian payment options including UPI (Google Pay, PhonePe, Paytm, BHIM), NetBanking across 50+ Indian banks, RuPay/Visa/Mastercard Debit/Credit cards, and GST invoices for business deduction.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white border-t border-[#D9C5B2] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#8B5E3C]">
            <ShieldCheck size={16} className="text-emerald-700" />
            <span>100% Indian Construction Standard & GST Invoice Compliant</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-[#4A3121] hover:bg-[#EDE0D0] transition-colors cursor-pointer"
            >
              Continue Exploring
            </button>
            <button
              onClick={() => handleSelectPlan('pro_homeowner')}
              className="px-5 py-2 rounded-xl bg-[#6B4226] hover:bg-[#502C12] text-white font-bold text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-colors"
            >
              <Crown size={14} className="text-[#D4AF37]" />
              <span>Get Full Pro Access</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
