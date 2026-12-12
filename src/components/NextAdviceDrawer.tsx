import React from 'react';
import { EvaluatedTask } from '../data/rulesEngine';
import { X, Sparkles, ExternalLink, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { ApplicabilityBadge } from './ApplicabilityBadge';

interface Props {
  evaluated: EvaluatedTask | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenTaskDetails: (taskId: string) => void;
  onAnswerMissing: (evaluated: EvaluatedTask) => void;
}

export const NextAdviceDrawer: React.FC<Props> = ({
  evaluated,
  isOpen,
  onClose,
  onOpenTaskDetails,
  onAnswerMissing
}) => {
  if (!isOpen || !evaluated) return null;

  const { task, applicability, progress } = evaluated;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-stone-900/40 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-md h-full bg-white shadow-2xl border-l border-[#E4E3D8] flex flex-col justify-between overflow-y-auto">
        
        {/* Header */}
        <div className="bg-[#FAF8F0] p-6 border-b border-[#E4E3D8] relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/50"
            aria-label="Close advice drawer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-1.5 text-xs font-bold text-[#596B35] uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4 text-[#C5A253]" />
            Contextual Next-Step Guidance
          </div>

          <h3 className="font-serif text-xl font-bold text-[#344326] leading-snug">
            {task.title}
          </h3>

          <div className="flex items-center gap-2 mt-2">
            <ApplicabilityBadge status={applicability.status} />
            <span className="text-[11px] text-stone-400 font-mono">{task.ruleId}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 flex-1">
          
          {/* Why this appeared */}
          <div className="space-y-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Why this task appeared
            </h4>
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs text-[#30352C] leading-relaxed">
              {applicability.reason}
            </div>
          </div>

          {/* User answer trigger */}
          <div className="space-y-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Triggering Profile Answer
            </h4>
            <div className="p-3 rounded-xl bg-[#FAF8F0] border border-[#E4E3D8] text-xs font-semibold text-[#344326] flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#596B35] shrink-0" />
              <span>{applicability.triggeringAnswer}</span>
            </div>
          </div>

          {/* Pending conditions */}
          {applicability.conditionsRemaining.length > 0 && (
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Conditions Remaining to Verify
              </h4>
              <ul className="space-y-1.5">
                {applicability.conditionsRemaining.map((cond, i) => (
                  <li key={i} className="text-xs text-[#626A5C] bg-amber-50/70 border border-amber-200/60 p-2.5 rounded-lg flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Missing follow-up button if applicable */}
          {applicability.missingQuestion && (
            <div className="p-3.5 rounded-xl bg-[#C5A253]/15 border border-[#C5A253]/30 space-y-2">
              <div className="text-xs font-bold text-[#8C6E2E]">
                Follow-up Question Available
              </div>
              <p className="text-[11px] text-[#626A5C]">
                {applicability.missingQuestion.question}
              </p>
              <button
                onClick={() => onAnswerMissing(evaluated)}
                className="w-full py-2 rounded-lg text-xs font-semibold bg-[#8C6E2E] text-white hover:bg-[#6c5423] transition-colors"
              >
                Answer Question Now
              </button>
            </div>
          )}

          {/* Official Authority Source */}
          <div className="space-y-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Official Statutory Authority
            </h4>
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1 text-xs">
              <div className="font-semibold text-[#344326] flex items-center justify-between">
                <span>{task.officialSource.title}</span>
                <span className="text-[10px] text-[#596B35] bg-[#596B35]/15 px-1.5 py-0.5 rounded font-medium">
                  {task.officialSource.reviewStatus}
                </span>
              </div>
              {task.officialSource.legalProvision && (
                <div className="text-[11px] text-stone-500">
                  Provision: {task.officialSource.legalProvision}
                </div>
              )}
              <div className="text-[11px] text-stone-500">
                Verified Date: {task.officialSource.lastVerifiedDate}
              </div>
              <a
                href={task.officialSource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#596B35] pt-1 hover:underline"
              >
                Open Official Portal
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-6 bg-[#FAF8F0] border-t border-[#E4E3D8] space-y-2">
          <button
            onClick={() => {
              onClose();
              onOpenTaskDetails(task.id);
            }}
            className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors flex items-center justify-center gap-1.5 shadow-sm"
          >
            Open Full Task Checklist & Notes
            <ArrowRight className="w-4 h-4" />
          </button>
          <div className="flex items-center justify-center gap-1 text-[10px] text-stone-500">
            <ShieldCheck className="w-3 h-3 text-[#596B35]" />
            Audited & verified against official government regulations
          </div>
        </div>
      </div>
    </div>
  );
};
