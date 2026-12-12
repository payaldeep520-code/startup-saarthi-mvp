import React from 'react';
import { Compass, ShieldCheck, Heart, Users, Target, ArrowRight } from 'lucide-react';

interface Props {
  navigate: (path: string) => void;
}

export const OurStoryPage: React.FC<Props> = ({ navigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Hero */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-[#596B35] flex items-center justify-center text-white mx-auto shadow-sm">
          <Compass className="w-6 h-6 text-[#FAF8F0]" />
        </div>
        <span className="text-xs font-bold text-[#596B35] uppercase tracking-wider">
          Our Mission & Story
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#344326]">
          Guiding India’s founders from their very first step.
        </h1>
        <p className="text-sm text-[#626A5C] leading-relaxed">
          Every year, lakhs of visionary entrepreneurs across India launch businesses in technology, commerce, manufacturing, and food. Yet, the initial regulatory landscape often feels intimidating, fragmented, and opaque.
        </p>
      </div>

      {/* Story narrative */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E4E3D8] shadow-xs space-y-6 text-sm text-[#30352C] leading-relaxed">
        <h2 className="font-serif text-2xl font-bold text-[#344326]">
          Why we built Startup Saarthi
        </h2>

        <p>
          In traditional legal consultancies and government portals, founders are frequently presented with confusing jargon, hidden fee structures, and alarmist warnings about penalties. A first-time founder in Coimbatore or Jaipur building a D2C brand shouldn't have to guess whether they need a mandatory GSTIN under Section 24 or whether state professional tax applies to their team.
        </p>

        <p>
          <strong>Startup Saarthi was born from a simple belief:</strong> compliance should be transparent, approachable, and structured. A founder should be able to look at a calm dashboard, see exactly what document to prepare, understand which official source mandates it, and know what to do next without anxiety.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-stone-100">
          <div className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#596B35]/15 text-[#596B35] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="font-serif font-bold text-[#344326]">Truth in Guidance</h4>
            <p className="text-xs text-[#626A5C]">
              We link directly to primary statutory portals: MCA, GSTN, DPIIT, and State Labour offices. No fabricated urgency.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#C5A253]/20 text-[#8C6E2E] flex items-center justify-center">
              <Heart className="w-4 h-4 text-[#C5A253]" />
              </div>
            <h4 className="font-serif font-bold text-[#344326]">Zero Dark Patterns</h4>
            <p className="text-xs text-[#626A5C]">
              We offer a rich, forever-free starter checklist. No forced lock-in, no selling user data, no deceptive traps.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#344326]/10 text-[#344326] flex items-center justify-center">
              <Target className="w-4 h-4 text-[#344326]" />
            </div>
            <h4 className="font-serif font-bold text-[#344326]">Built for All 28 States</h4>
            <p className="text-xs text-[#626A5C]">
              Recognising that India’s federal regulatory framework is multi-layered, our engine adapts dynamically to your local jurisdiction.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-4">
        <button
          onClick={() => navigate('/start')}
          className="px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-all shadow-md shadow-[#596B35]/25 inline-flex items-center gap-2"
        >
          Build Your Free Startup Checklist
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
