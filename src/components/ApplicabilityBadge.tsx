import React from 'react';
import { ApplicabilityStatus } from '../types';
import { CheckCircle2, AlertCircle, HelpCircle, ShieldAlert, Clock } from 'lucide-react';

interface Props {
  status: ApplicabilityStatus;
  className?: string;
  showIcon?: boolean;
}

export const ApplicabilityBadge: React.FC<Props> = ({ status, className = '', showIcon = true }) => {
  switch (status) {
    case 'verified_applicable':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#596B35]/10 text-[#344326] border border-[#596B35]/30 ${className}`}>
          {showIcon && <CheckCircle2 className="w-3.5 h-3.5 text-[#596B35]" />}
          Verified Applicable
        </span>
      );
    case 'conditional':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#C5A253]/15 text-[#8C6E2E] border border-[#C5A253]/30 ${className}`}>
          {showIcon && <AlertCircle className="w-3.5 h-3.5 text-[#C5A253]" />}
          Conditional — Verify Details
        </span>
      );
    case 'not_indicated':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-stone-100 text-stone-600 border border-stone-200 ${className}`}>
          {showIcon && <HelpCircle className="w-3.5 h-3.5 text-stone-400" />}
          Not Indicated by Answers
        </span>
      );
    case 'professional_review_recommended':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-purple-50 text-purple-900 border border-purple-200 ${className}`}>
          {showIcon && <ShieldAlert className="w-3.5 h-3.5 text-purple-600" />}
          Professional Review Advised
        </span>
      );
    case 'source_verification_pending':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200 ${className}`}>
          {showIcon && <Clock className="w-3.5 h-3.5 text-amber-600" />}
          Awaiting Source Verification
        </span>
      );
    default:
      return null;
  }
};
