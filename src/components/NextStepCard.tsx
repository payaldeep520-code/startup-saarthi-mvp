import React from 'react';
import { NextStepRecommendation } from '../data/rulesEngine';
import { ArrowRight, Sparkles, HelpCircle, Layers, CheckCircle2, ListOrdered, ChevronRight } from 'lucide-react';
import { ApplicabilityBadge } from './ApplicabilityBadge';

interface Props {
  topRecommendations: NextStepRecommendation[];
  onOpenTask: (taskId: string) => void;
  onOpenChecklist: () => void;
}

export const NextStepCard: React.FC<Props> = ({
  topRecommendations,
  onOpenTask,
  onOpenChecklist
}) => {
  if (!topRecommendations || topRecommendations.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-[#E4E3D8] shadow-xs text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-[#596B35]/15 text-[#596B35] flex items-center justify-center font-bold mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-xl font-bold text-[#344326]">
          All Core Applicable Milestones Completed!
        </h3>
        <p className="text-xs text-[#626A5C] max-w-md mx-auto leading-relaxed">
          You have completed all active statutory preparation and registration milestones for your business profile. You can review your completed tasks or inspect ongoing maintenance steps anytime.
        </p>
        <button
          onClick={onOpenChecklist}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#596B35] text-white hover:bg-[#344326] transition-colors shadow-2xs"
        >
          Review Full Checklist
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  const primary = topRecommendations[0];
  const secondary = topRecommendations.slice(1, 3);
  const { task, evaluated, rationale } = primary;

  return (
    <div className="bg-white rounded-3xl border-2 border-[#596B35]/40 shadow-sm overflow-hidden">
      
      {/* Top Banner */}
      <div className="bg-[#FAF8F0] px-6 py-4 border-b border-[#E4E3D8] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#596B35] text-white flex items-center justify-center font-bold text-xs shadow-2xs">
            1
          </div>
          <div>
            <span className="text-[10px] font-bold text-[#596B35] uppercase tracking-wider block">
              Prioritised Roadmap
            </span>
            <span className="font-serif font-bold text-sm text-[#344326]">
              Recommended Immediate Action
            </span>
          </div>
        </div>

        <button
          onClick={onOpenChecklist}
          className="text-xs font-bold text-[#596B35] hover:text-[#344326] hover:underline flex items-center gap-1"
        >
          View Full Roadmap ({topRecommendations.length} pending) →
        </button>
      </div>

      {/* Primary Next Step Focus */}
      <div className="p-6 sm:p-8 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-[#8F9D78] uppercase tracking-wide">
                {task.categoryName}
              </span>
              <ApplicabilityBadge status={evaluated.applicability.status} />
              <span className="text-[11px] text-stone-400 font-mono">
                {task.ruleId}
              </span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-[#344326] leading-tight">
              {task.title}
            </h3>

            <p className="text-xs text-[#626A5C] leading-relaxed">
              {task.shortDescription}
            </p>

            {/* Rationale explanation */}
            <div className="p-3.5 rounded-2xl bg-[#FAF8F0] border border-[#E4E3D8] text-xs text-[#30352C] flex items-start gap-2.5">
              <Layers className="w-4 h-4 text-[#596B35] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#344326] block">
                  Why this step is ranked #1 now:
                </span>
                <span className="text-stone-600 text-[11px] leading-relaxed">
                  {rationale}
                </span>
              </div>
            </div>

            {/* Triggering answer info */}
            <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
              <HelpCircle className="w-3.5 h-3.5 text-stone-400" />
              <span>Triggered by: <strong>{evaluated.applicability.triggeringAnswer}</strong></span>
            </div>
          </div>

          {/* Action Button */}
          <div className="shrink-0 flex flex-col items-stretch lg:items-end gap-2">
            <button
              onClick={() => onOpenTask(task.id)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] shadow-sm shadow-[#596B35]/25 transition-all"
            >
              Start This Step
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-[11px] text-stone-400 text-center lg:text-right">
              {task.subtasks.length} sub-document checklist items
            </span>
          </div>
        </div>

        {/* Subsequent Recommended Queue (Steps #2 and #3) */}
        {secondary.length > 0 && (
          <div className="pt-5 border-t border-stone-100 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-400">
              <ListOrdered className="w-3.5 h-3.5" />
              Next in Line After This:
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {secondary.map((sec, idx) => (
                <div
                  key={sec.task.id}
                  onClick={() => onOpenTask(sec.task.id)}
                  className="p-3.5 rounded-2xl bg-stone-50 hover:bg-[#FAF8F0] border border-stone-200/80 hover:border-[#596B35]/40 transition-all cursor-pointer flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="w-6 h-6 rounded-lg bg-stone-200 text-stone-700 flex items-center justify-center font-bold text-xs shrink-0">
                      {idx + 2}
                    </span>
                    <div className="truncate">
                      <span className="text-xs font-bold text-[#344326] block truncate">
                        {sec.task.title}
                      </span>
                      <span className="text-[10px] text-stone-500 truncate block">
                        {sec.task.categoryName}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
