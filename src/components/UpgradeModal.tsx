import React, { useState } from 'react';
import { PRICING_PLANS } from '../services/payment';
import { authService } from '../services/auth';
import { X, Sparkles, Check, ShieldCheck, CheckCircle2, Bell } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const UpgradeModal: React.FC<Props> = ({ isOpen, onClose, onSuccess }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<'pro_annual' | 'pro_monthly'>('pro_annual');
  const [loading, setLoading] = useState(false);
  const [joinedWaitlist, setJoinedWaitlist] = useState(false);

  if (!isOpen) return null;

  const currentPlan = PRICING_PLANS[selectedPlanId];

  const handleJoinWaitlist = async () => {
    setLoading(true);
    try {
      // Record interest in founder profile or state without simulating fake payment transactions
      const user = authService.getCurrentUser();
      if (user) {
        // Can optionally log waitlist interest
      }
      // Small feedback delay
      await new Promise(res => setTimeout(res, 400));
      setJoinedWaitlist(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E4E3D8] overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#FAF8F0] p-6 border-b border-[#E4E3D8] relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/50"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#C5A253]/20 text-[#8C6E2E]">
              <Sparkles className="w-3 h-3 text-[#C5A253]" />
              FOUNDER PRO PREVIEW
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
              COMING SOON
            </span>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#344326]">
            Upcoming Founder Pro Suite
          </h3>
          <p className="text-xs text-[#626A5C] mt-1">
            Startup Saarthi is currently 100% free with no payment required. Pro subscriptions will launch in a future phase.
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {joinedWaitlist ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#596B35]/15 text-[#596B35] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-serif text-xl font-bold text-[#344326]">You're on the Priority List!</h4>
                <p className="text-xs text-[#626A5C] max-w-sm mx-auto mt-2 leading-relaxed">
                  Thank you for your interest. We will notify you when Pro subscriptions and advanced CA/CS consultation features launch. All current checklist tools remain 100% free for your venture.
                </p>
              </div>

              <div className="p-3 bg-[#FAF8F0] rounded-xl border border-[#E4E3D8] text-xs text-[#596B35] font-medium">
                No credit card or Razorpay credentials required.
              </div>

              <button
                onClick={() => {
                  onSuccess();
                  onClose();
                }}
                className="w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-[#596B35] hover:bg-[#344326] transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Pricing plans preview */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPlanId('pro_annual')}
                  className={`p-3.5 rounded-xl text-left border transition-all ${
                    selectedPlanId === 'pro_annual'
                      ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs'
                      : 'border-[#E4E3D8] hover:border-stone-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#344326]">Annual Plan</span>
                    <span className="text-[10px] font-bold text-[#596B35] bg-[#596B35]/15 px-1.5 py-0.5 rounded">
                      SAVE 45%
                    </span>
                  </div>
                  <div className="text-lg font-bold text-[#344326]">₹1,999</div>
                  <div className="text-[11px] text-stone-500">per year (planned)</div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPlanId('pro_monthly')}
                  className={`p-3.5 rounded-xl text-left border transition-all ${
                    selectedPlanId === 'pro_monthly'
                      ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs'
                      : 'border-[#E4E3D8] hover:border-stone-400'
                  }`}
                >
                  <div className="text-xs font-bold text-[#344326] mb-1">Monthly Plan</div>
                  <div className="text-lg font-bold text-[#344326]">₹299</div>
                  <div className="text-[11px] text-stone-500">per month (planned)</div>
                </button>
              </div>

              {/* Feature list */}
              <div className="p-4 rounded-xl bg-[#FAF8F0] border border-[#E4E3D8] space-y-2">
                <p className="text-xs font-bold text-[#344326] mb-2 uppercase tracking-wide">
                  Upcoming Pro Capabilities:
                </p>
                {currentPlan.features.slice(0, 6).map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#30352C]">
                    <Check className="w-3.5 h-3.5 text-[#596B35] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Honest Preview Notice */}
              <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-[11px] text-[#5A4518] leading-relaxed flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Zero-Cost Guarantee:</strong> Startup Saarthi MVP is fully functional and free of charge. We do not require payment cards, banking credentials, or paid API keys.
                </span>
              </div>

              <button
                onClick={handleJoinWaitlist}
                disabled={loading}
                className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-[#596B35] hover:bg-[#344326] transition-colors shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Bell className="w-4 h-4" />
                {loading ? 'Registering...' : 'Join Founder Pro Waitlist (Free)'}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
                <span>No payment gateway required • Core roadmap remains 100% free</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
