import React from 'react';
import { OFFICIAL_SOURCES } from '../data/officialSources';
import {
  BookOpen,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Layers,
  Scale
} from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  const sources = Object.values(OFFICIAL_SOURCES);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#596B35]" />
          <span className="text-xs font-bold text-[#596B35] uppercase tracking-wider">
            Official Compliance & Verification Repository
          </span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#344326]">
          Official Government Resource Directory
        </h1>
        <p className="text-xs text-[#626A5C] max-w-3xl leading-relaxed">
          Startup Saarthi uses verified primary statutory sources. Each entry below is maintained with active verification dates, governing legal enactments, and direct links to official Central and State government portals.
        </p>

        <div className="p-3.5 rounded-xl bg-[#FAF8F0] border border-[#E4E3D8] text-xs text-[#30352C] flex items-start gap-2.5">
          <Scale className="w-4 h-4 text-[#596B35] shrink-0 mt-0.5" />
          <span>
            <strong>Official Source Standard:</strong> These URLs are official starting points for verified applications. We never make universal claims or guarantee statutory exemptions; each requirement depends on your verified company structure and factual answers.
          </span>
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sources.map(src => (
          <div
            key={src.id}
            className="bg-white rounded-2xl p-6 border border-[#E4E3D8] shadow-2xs hover:border-[#596B35]/40 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-100 text-stone-600">
                  {src.jurisdiction}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  src.reviewStatus === 'verified'
                    ? 'bg-[#596B35]/15 text-[#344326]'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {src.reviewStatus === 'verified' ? 'Verified Source' : 'Pending Verification'}
                </span>
              </div>

              <h3 className="font-serif text-lg font-bold text-[#344326] leading-snug">
                {src.title}
              </h3>

              {src.legalProvision && (
                <p className="text-xs text-[#626A5C] leading-relaxed">
                  <strong>Statute:</strong> {src.legalProvision}
                </p>
              )}

              <div className="pt-2 border-t border-stone-100 space-y-1 text-[11px] text-stone-500">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-stone-400" />
                  <span>Last Verified: <strong>{src.lastVerifiedDate}</strong></span>
                </div>
                {src.reviewerRole && (
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#596B35]" />
                    <span>Audited by: {src.reviewerRole}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-2">
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] flex items-center justify-center gap-2 transition-colors shadow-2xs"
              >
                Open Official Portal
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
