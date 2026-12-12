import React, { useState } from 'react';
import { PRICING_PLANS } from '../services/payment';
import { authService } from '../services/auth';
import {
  Sparkles,
  Check,
  ShieldCheck,
  Building2,
  Layers,
  ArrowRight,
  HelpCircle
} from 'lucide-react';

interface Props {
  navigate: (path: string) => void;
  onOpenUpgrade: () => void;
}

export const PricingPage: React.FC<Props> = ({ navigate, onOpenUpgrade }) => {
  const user = authService.getCurrentUser();
  const isPro = user?.plan === 'pro';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A253]/20 text-[#8C6E2E] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A253]" />
          Freemium Business Model
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#344326]">
          Transparent, founder-first pricing
        </h1>
        <p className="text-sm text-[#626A5C] max-w-xl mx-auto leading-relaxed">
          Start with our comprehensive free checklist. Upgrade to Founder Pro when you need multi-entity management, deep state discovery, and downloadable dossiers.
        </p>
      </div>

      {/* Plan Cards Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        
        {/* FREE PLAN */}
        <div className="bg-white rounded-3xl p-8 border border-[#E4E3D8] shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#344326]">Starter Saarthi</h3>
                <p className="text-xs text-[#626A5C] mt-0.5">Essential baseline compliance</p>
              </div>
              <span className="text-xs font-bold text-[#596B35] bg-[#596B35]/15 px-3 py-1 rounded-full">
                FREE FOREVER
              </span>
            </div>

            <div className="pt-2">
              <span className="text-4xl font-serif font-bold text-[#344326]">₹0</span>
              <span className="text-xs text-stone-500 ml-2">No payment card required</span>
            </div>

            <p className="text-xs text-[#626A5C] leading-relaxed">
              Provides genuine standalone value for early-stage ventures exploring an idea or registering their first company in India.
            </p>

            <div className="pt-4 border-t border-stone-100 space-y-2.5">
              <span className="text-xs font-bold text-[#344326] uppercase tracking-wide block">
                Included in Free Plan:
              </span>
              {PRICING_PLANS.free.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-[#30352C]">
                  <Check className="w-4 h-4 text-[#596B35] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => navigate('/start')}
            className="w-full py-3 rounded-xl text-xs font-bold text-[#344326] bg-[#FAF8F0] border border-[#E4E3D8] hover:bg-stone-100 transition-colors"
          >
            Start Free Checklist
          </button>
        </div>

        {/* PRO PLAN */}
        <div className="bg-white rounded-3xl p-8 border-2 border-[#596B35] shadow-lg relative flex flex-col justify-between space-y-6">
          <div className="absolute -top-3.5 right-8 bg-[#596B35] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FAF8F0]" />
            FOUNDER PRO (COMING SOON)
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#344326]">Founder Pro</h3>
                <p className="text-xs text-[#626A5C] mt-0.5">Advanced nationwide intelligence</p>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-4xl font-serif font-bold text-[#344326]">₹1,999</span>
              <span className="text-xs text-stone-500 ml-2">/ year (Planned Future Tier)</span>
            </div>

            <p className="text-xs text-[#626A5C] leading-relaxed">
              Engineered for founders operating across multiple states, building multi-company portfolios, and managing rapid hiring.
            </p>

            <div className="pt-4 border-t border-stone-100 space-y-2.5">
              <span className="text-xs font-bold text-[#344326] uppercase tracking-wide block">
                All Free Features, Plus:
              </span>
              {PRICING_PLANS.pro_annual.features.slice(1).map((feat, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-[#30352C]">
                  <Sparkles className="w-4 h-4 text-[#C5A253] shrink-0 mt-0.5" />
                  <span className="font-medium">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {isPro ? (
              <div className="p-3 bg-[#596B35]/10 rounded-xl text-center text-xs font-bold text-[#596B35]">
                ✓ Pro Membership Active on this Account
              </div>
            ) : (
              <button
                onClick={onOpenUpgrade}
                className="w-full py-3 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                Preview Pro & Join Waitlist
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <span className="text-[10px] text-stone-400 text-center block mt-2">
              Startup Saarthi MVP is 100% free with no credit card required. Online subscriptions will launch in a future phase.
            </span>
          </div>
        </div>
      </div>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <div className="max-w-3xl mx-auto space-y-6 pt-6">
        <h2 className="font-serif text-2xl font-bold text-[#344326] text-center">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          <div className="p-5 bg-white rounded-2xl border border-[#E4E3D8] space-y-1.5">
            <h4 className="text-xs font-bold text-[#344326]">
              Can I complete my business registration on the free plan?
            </h4>
            <p className="text-xs text-[#626A5C] leading-relaxed">
              Yes. The Starter Saarthi tier includes the complete Layer 1 checklist (DSC, name search, entity incorporation forms, PAN, TAN, GST assessment, and bank resolutions). We do not lock core statutory guidelines behind paywalls.
            </p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#E4E3D8] space-y-1.5">
            <h4 className="text-xs font-bold text-[#344326]">
              How does the payment integration work?
            </h4>
            <p className="text-xs text-[#626A5C] leading-relaxed">
              Our architecture includes a modular payment boundary designed for Razorpay in India. In preview mode, upgrades are processed through a simulated sandbox verification without charging real cards.
            </p>
          </div>

          <div className="p-5 bg-white rounded-2xl border border-[#E4E3D8] space-y-1.5">
            <h4 className="text-xs font-bold text-[#344326]">
              Do you sell my data or file on my behalf?
            </h4>
            <p className="text-xs text-[#626A5C] leading-relaxed">
              No. We do not sell user data or file government applications on your behalf. Startup Saarthi is an educational organisation and guidance platform empowering you to manage filings directly with official authorities or your chosen professional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
