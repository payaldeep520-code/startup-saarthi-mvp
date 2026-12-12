import React, { useState } from 'react';
import { GovernmentScheme } from '../types';
import { ExternalLink, ShieldCheck, Calendar, ChevronDown, ChevronUp, Check, Award, Building2 } from 'lucide-react';

interface Props {
  scheme: GovernmentScheme;
  isEligibleForCompany?: boolean;
}

export const SchemeCard: React.FC<Props> = ({ scheme, isEligibleForCompany = true }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-[#E4E3D8] shadow-2xs hover:border-[#596B35]/40 transition-all overflow-hidden flex flex-col justify-between">
      <div className="p-5 space-y-3">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
              scheme.geography === 'central'
                ? 'bg-[#596B35]/15 text-[#344326]'
                : 'bg-[#C5A253]/20 text-[#8C6E2E]'
            }`}>
              {scheme.geography === 'central' ? 'Central Scheme' : `${scheme.stateName} State Scheme`}
            </span>
            {isEligibleForCompany && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 flex items-center gap-1">
                <Check className="w-3 h-3" />
                Matches Your Profile
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-[10px] text-stone-500 font-medium">
            <Calendar className="w-3 h-3 text-stone-400" />
            <span>Last verified on {scheme.lastVerifiedDate}</span>
          </div>
        </div>

        {/* Title & Department */}
        <div>
          <h3 className="font-serif text-lg font-bold text-[#344326] leading-snug">
            {scheme.name}
          </h3>
          <p className="text-[11px] font-medium text-[#8F9D78] mt-0.5">
            {scheme.department} • {scheme.ministryOrState}
          </p>
        </div>

        {/* Short Explanation */}
        <p className="text-xs text-[#626A5C] leading-relaxed">
          {scheme.shortDescription}
        </p>

        {/* Benefit Highlight Badge */}
        {scheme.verifiedBenefitLimit && (
          <div className="p-3 rounded-xl bg-[#FAF8F0] border border-[#E4E3D8] text-xs text-[#30352C] flex items-start gap-2">
            <Award className="w-4 h-4 text-[#C5A253] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#344326] block">Verified Financial Benefit:</span>
              <span className="text-[11px] text-stone-600">{scheme.verifiedBenefitLimit}</span>
            </div>
          </div>
        )}

        {/* Expandable Eligibility Section */}
        {expanded && (
          <div className="pt-3 border-t border-stone-100 space-y-3 text-xs animate-in fade-in">
            <div>
              <strong className="text-stone-800 block mb-1">Target Beneficiaries:</strong>
              <p className="text-stone-600 text-[11px] leading-relaxed">{scheme.intendedBeneficiaries}</p>
            </div>

            <div>
              <strong className="text-stone-800 block mb-1">Key Eligibility Criteria:</strong>
              <ul className="space-y-1 text-stone-600 text-[11px]">
                {scheme.eligibilityCriteria.map((crit, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#596B35] mt-1.5 shrink-0" />
                    <span>{crit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {scheme.applicationWindow && (
              <div>
                <strong className="text-stone-800 block mb-0.5">Application Window:</strong>
                <p className="text-stone-600 text-[11px]">{scheme.applicationWindow}</p>
              </div>
            )}

            <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 text-[10px] text-stone-500 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#596B35] shrink-0" />
              <span>
                Audited against official notification. Always verify current intake guidelines on the primary government portal.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Card Actions Footer */}
      <div className="p-4 bg-[#FAF8F0]/50 border-t border-[#E4E3D8] flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="text-xs font-semibold text-[#596B35] hover:text-[#344326] flex items-center gap-1"
        >
          {expanded ? 'Hide details' : 'Check eligibility criteria'}
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <a
          href={scheme.officialApplicationUrl || scheme.officialPortalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors flex items-center gap-1.5 shadow-2xs"
        >
          <span>View Official Portal</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
