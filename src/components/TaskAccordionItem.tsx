import React, { useState } from 'react';
import { EvaluatedTask } from '../data/rulesEngine';
import { TaskStatus } from '../types';
import { ApplicabilityBadge } from './ApplicabilityBadge';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
  Info
} from 'lucide-react';

interface Props {
  evaluated: EvaluatedTask;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onUpdateStatus: (taskId: string, status: TaskStatus) => void;
  onToggleOfficialGrant: (taskId: string, granted: boolean) => void;
  onViewDetails: (taskId: string) => void;
  onOpenNextAdvice: (task: EvaluatedTask) => void;
}

export const TaskAccordionItem: React.FC<Props> = ({
  evaluated,
  onToggleSubtask,
  onUpdateStatus,
  onToggleOfficialGrant,
  onViewDetails,
  onOpenNextAdvice
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { task, applicability, progress, completionPercentage } = evaluated;

  const totalSubtasks = task.subtasks.length;
  const completedSubtasksCount = (progress.completedSubtaskIds || []).length;
  const isGranted = progress.isOfficiallyGranted;

  return (
    <div className="bg-white rounded-xl border border-[#E4E3D8] shadow-2xs hover:border-[#596B35]/40 transition-all overflow-hidden mb-3">
      {/* Accordion Header */}
      <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          
          {/* Completion Checkbox for Parent Task */}
          <button
            type="button"
            onClick={() => {
              const nextStatus = progress.status === 'completed' ? 'in_progress' : 'completed';
              onUpdateStatus(task.id, nextStatus);
            }}
            className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center border transition-colors shrink-0 ${
              progress.status === 'completed'
                ? 'bg-[#596B35] border-[#596B35] text-white shadow-2xs'
                : 'border-stone-300 hover:border-[#596B35] bg-[#FAF8F0]'
            }`}
            title="Mark Parent Task Complete"
            aria-label={`Toggle completion for ${task.title}`}
          >
            {progress.status === 'completed' && <CheckCircle2 className="w-4 h-4" />}
          </button>

          {/* Title & metadata */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <ApplicabilityBadge status={applicability.status} />
              
              {/* Layer tag */}
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-100 text-stone-600">
                {task.layer === 'layer1_central' ? 'Central / General' : task.layer === 'layer2_state' ? 'State / Municipal' : 'Conditional Rule'}
              </span>

              {/* Source Verification Badge */}
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#596B35] bg-[#596B35]/10 px-2 py-0.5 rounded">
                <ShieldCheck className="w-3 h-3 text-[#596B35]" />
                Verified: {task.officialSource.lastVerifiedDate}
              </span>
            </div>

            <h4
              onClick={() => setIsExpanded(!isExpanded)}
              className="font-serif font-bold text-base text-[#344326] cursor-pointer hover:text-[#596B35] transition-colors leading-snug"
            >
              {task.title}
            </h4>

            <p className="text-xs text-[#626A5C] line-clamp-2 mt-0.5">
              {task.shortDescription}
            </p>

            {/* Why it appeared banner */}
            <div className="mt-2 text-[11px] text-stone-500 flex items-center gap-1.5">
              <span className="font-semibold text-stone-700">Trigger:</span>
              <span className="truncate">{applicability.triggeringAnswer}</span>
              <span className="text-stone-300">•</span>
              <span className="text-stone-500 font-mono text-[10px]">{applicability.jurisdiction}</span>
            </div>
          </div>
        </div>

        {/* Right action controls */}
        <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-stone-100">
          
          {/* Progress bar pill */}
          <div className="text-right">
            <div className="text-[11px] font-semibold text-[#344326]">
              {completedSubtasksCount} / {totalSubtasks} steps
            </div>
            <div className="w-24 h-1.5 bg-stone-100 rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-[#596B35] transition-all duration-300"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onOpenNextAdvice(evaluated)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#596B35] bg-[#596B35]/10 hover:bg-[#596B35]/20 transition-colors"
              title="Get Contextual Next-Step Guidance"
            >
              What next?
            </button>

            <button
              onClick={() => onViewDetails(task.id)}
              className="p-1.5 rounded-lg text-stone-500 hover:text-stone-800 hover:bg-stone-100"
              title="View Deep-Dive Task Details"
            >
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 rounded-lg text-stone-500 hover:text-stone-800 hover:bg-stone-100"
              aria-label={isExpanded ? 'Collapse subtasks' : 'Expand subtasks'}
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Sub-Tasks Tree */}
      {isExpanded && (
        <div className="border-t border-[#E4E3D8] bg-[#FAF8F0]/40 p-4 sm:p-5 space-y-4 animate-in fade-in slide-in-from-top-1">
          
          {/* Detailed Guidance & Conditions note */}
          <div className="p-3.5 rounded-xl bg-white border border-[#E4E3D8] text-xs text-[#30352C] space-y-1.5">
            <div className="font-semibold text-[#344326] flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#596B35]" />
              Regulatory Rationale & Authority Guidance
            </div>
            <p className="text-[#626A5C] leading-relaxed">
              {task.detailedGuidance}
            </p>
            {applicability.conditionsRemaining.length > 0 && (
              <div className="pt-1 text-[11px] text-amber-900 bg-amber-50/70 p-2 rounded-lg border border-amber-200/60">
                <strong>Conditions to confirm:</strong> {applicability.conditionsRemaining.join('; ')}
              </div>
            )}
          </div>

          {/* Child Subtasks */}
          <div className="space-y-2">
            <h5 className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
              Sub-Document & Execution Checklist ({completedSubtasksCount} of {totalSubtasks} completed)
            </h5>

            <div className="divide-y divide-stone-100 bg-white rounded-xl border border-[#E4E3D8] overflow-hidden">
              {task.subtasks.map((sub) => {
                const isSubCompleted = (progress.completedSubtaskIds || []).includes(sub.id);
                return (
                  <div
                    key={sub.id}
                    className="p-3 flex items-start gap-3 hover:bg-[#FAF8F0]/30 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onToggleSubtask(task.id, sub.id)}
                      className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-colors shrink-0 ${
                        isSubCompleted
                          ? 'bg-[#596B35] border-[#596B35] text-white'
                          : 'border-stone-300 hover:border-[#596B35] bg-white'
                      }`}
                      aria-label={`Toggle subtask ${sub.title}`}
                    >
                      {isSubCompleted && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-semibold ${isSubCompleted ? 'line-through text-stone-400' : 'text-[#30352C]'}`}>
                          {sub.title}
                        </span>
                        {sub.isPreparationStep ? (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-stone-100 text-stone-500 font-medium">
                            Preparation
                          </span>
                        ) : (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#C5A253]/20 text-[#8C6E2E] font-bold">
                            Official Filing / Grant
                          </span>
                        )}
                        {sub.officialFormName && (
                          <span className="text-[10px] text-stone-400 font-mono">
                            {sub.officialFormName}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
                        {sub.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Transparent Distinction: Preparation complete vs Official Registration Granted */}
          <div className="p-3.5 rounded-xl bg-white border border-[#E4E3D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-[#344326] block">
                Official Registration / Approval Granted by Authority?
              </span>
              <span className="text-[11px] text-[#626A5C] block">
                Completing preparation items does not automatically grant a licence. Check this box only after receiving the final statutory certificate or intimation from the government body.
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleOfficialGrant(task.id, !isGranted)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors ${
                isGranted
                  ? 'bg-[#596B35] text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {isGranted ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Certificate Granted
                </>
              ) : (
                <>
                  <Clock className="w-3.5 h-3.5 text-stone-400" />
                  Pending Official Grant
                </>
              )}
            </button>
          </div>

          {/* Official Source Link Footer */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
            <a
              href={task.officialSource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#596B35] hover:underline"
            >
              <span>Source: {task.officialSource.title}</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              onClick={() => onViewDetails(task.id)}
              className="text-xs font-semibold text-[#344326] hover:text-[#596B35] underline"
            >
              View Full Task Blueprint & Notes →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
