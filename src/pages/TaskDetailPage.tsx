import React, { useState, useEffect } from 'react';
import { CompanyProfile, UserTaskProgress, TaskStatus } from '../types';
import { ALL_COMPLIANCE_TASKS } from '../data/checklistMaster';
import { dbService } from '../services/db';
import { ApplicabilityBadge } from '../components/ApplicabilityBadge';
import {
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers,
  HelpCircle,
  StickyNote,
  Building2,
  AlertCircle
} from 'lucide-react';

interface Props {
  taskId: string;
  company: CompanyProfile | null;
  navigate: (path: string) => void;
}

export const TaskDetailPage: React.FC<Props> = ({ taskId, company, navigate }) => {
  const [taskProgress, setTaskProgress] = useState<UserTaskProgress | null>(null);
  const [taskNotes, setTaskNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  const task = ALL_COMPLIANCE_TASKS.find(t => t.id === taskId);

  useEffect(() => {
    async function load() {
      if (!company || !task) return;
      try {
        const map = await dbService.getCompanyTaskProgress(company.userId, company.id);
        const current = map[task.id];
        if (current) {
          setTaskProgress(current);
          setTaskNotes(current.notes || '');
        } else {
          setTaskProgress({
            id: `${company.id}_${task.id}`,
            companyId: company.id,
            userId: company.userId,
            taskId: task.id,
            status: 'not_started',
            isOfficiallyGranted: false,
            completedSubtaskIds: [],
            notes: '',
            updatedAt: new Date().toISOString()
          });
        }
      } catch (e) {
        console.error('Failed loading task progress', e);
      }
    }
    load();
  }, [taskId, company?.id]);

  if (!task || !company) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#344326]">Task Not Found</h2>
        <button
          onClick={() => navigate('/dashboard')}
          className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#596B35]"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const applicability = task.evaluatesApplicability(company);

  const handleToggleSubtask = async (subtaskId: string) => {
    if (!taskProgress) return;
    const currentCompleted = taskProgress.completedSubtaskIds || [];
    const isCompleted = currentCompleted.includes(subtaskId);
    const updatedSubtasks = isCompleted
      ? currentCompleted.filter(id => id !== subtaskId)
      : [...currentCompleted, subtaskId];

    let nextStatus: TaskStatus = taskProgress.status;
    if (updatedSubtasks.length === task.subtasks.length && task.subtasks.length > 0) {
      nextStatus = 'completed';
    } else if (updatedSubtasks.length > 0) {
      nextStatus = 'in_progress';
    } else {
      nextStatus = 'not_started';
    }

    const updated: UserTaskProgress = {
      ...taskProgress,
      completedSubtaskIds: updatedSubtasks,
      status: nextStatus,
      updatedAt: new Date().toISOString()
    };

    setTaskProgress(updated);
    await dbService.saveTaskProgress(updated);
  };

  const handleToggleOfficialGrant = async () => {
    if (!taskProgress) return;
    const granted = !taskProgress.isOfficiallyGranted;
    const updated: UserTaskProgress = {
      ...taskProgress,
      isOfficiallyGranted: granted,
      status: granted ? 'completed' : taskProgress.status,
      updatedAt: new Date().toISOString()
    };
    setTaskProgress(updated);
    await dbService.saveTaskProgress(updated);
  };

  const handleSaveNotes = async () => {
    if (!taskProgress) return;
    setSavingNotes(true);
    const updated: UserTaskProgress = {
      ...taskProgress,
      notes: taskNotes,
      updatedAt: new Date().toISOString()
    };
    setTaskProgress(updated);
    await dbService.saveTaskProgress(updated);
    setSavingNotes(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Back button */}
      <button
        onClick={() => navigate(`/company/${company.id}/checklist`)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#596B35] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Company Checklist
      </button>

      {/* Task Header Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#8F9D78] uppercase tracking-wide">
            {task.categoryName}
          </span>
          <ApplicabilityBadge status={applicability.status} />
          <span className="text-xs font-mono text-stone-400">
            {task.ruleId} v{task.ruleVersion}
          </span>
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#344326]">
          {task.title}
        </h1>

        <p className="text-sm text-[#626A5C] leading-relaxed">
          {task.detailedGuidance}
        </p>

        {/* Why it appeared box */}
        <div className="p-4 rounded-xl bg-[#FAF8F0] border border-[#E4E3D8] space-y-2 text-xs">
          <div className="font-bold text-[#344326] flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-[#596B35]" />
            Why this task applies to {company.name}
          </div>
          <p className="text-[#626A5C]">
            {applicability.reason}
          </p>
          <div className="text-stone-500 text-[11px] pt-1">
            Triggered by profile answer: <strong>{applicability.triggeringAnswer}</strong>
          </div>
        </div>
      </div>

      {/* SUB-TASKS EXECUTION LIST */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#344326]">
            Preparation & Sub-Document Steps
          </h2>
          <span className="text-xs font-semibold text-[#596B35]">
            {(taskProgress?.completedSubtaskIds || []).length} of {task.subtasks.length} Completed
          </span>
        </div>

        <div className="divide-y divide-stone-100 border border-[#E4E3D8] rounded-xl overflow-hidden">
          {task.subtasks.map((sub) => {
            const isCompleted = (taskProgress?.completedSubtaskIds || []).includes(sub.id);
            return (
              <div
                key={sub.id}
                className="p-4 flex items-start gap-3.5 hover:bg-[#FAF8F0]/30 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => handleToggleSubtask(sub.id)}
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-colors shrink-0 ${
                    isCompleted
                      ? 'bg-[#596B35] border-[#596B35] text-white'
                      : 'border-stone-300 hover:border-[#596B35] bg-white'
                  }`}
                  aria-label={`Mark ${sub.title} as completed`}
                >
                  {isCompleted && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-xs font-bold ${isCompleted ? 'line-through text-stone-400' : 'text-[#30352C]'}`}>
                      {sub.title}
                    </span>
                    {sub.isPreparationStep ? (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-500 font-medium">
                        Preparation Step
                      </span>
                    ) : (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#C5A253]/20 text-[#8C6E2E] font-bold">
                        Official Application / Grant
                      </span>
                    )}
                    {sub.officialFormName && (
                      <span className="text-[10px] text-stone-400 font-mono">
                        {sub.officialFormName}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#626A5C] mt-1 leading-relaxed">
                    {sub.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Official certificate grant confirmation */}
        <div className="p-4 rounded-xl bg-[#FAF8F0] border border-[#E4E3D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#344326] block">
              Official Statutory Grant / Certificate Received?
            </span>
            <span className="text-xs text-[#626A5C] block">
              Confirm whether the government authority has formally approved and issued your certificate or registration number.
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleOfficialGrant}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shrink-0 transition-colors ${
              taskProgress?.isOfficiallyGranted
                ? 'bg-[#596B35] text-white shadow-xs'
                : 'bg-white border border-[#E4E3D8] text-stone-700 hover:bg-stone-50'
            }`}
          >
            {taskProgress?.isOfficiallyGranted ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Certificate Granted
              </>
            ) : (
              <>
                <Clock className="w-4 h-4 text-stone-400" />
                Mark as Granted
              </>
            )}
          </button>
        </div>
      </div>

      {/* STATUTORY SOURCE & VERIFICATION CARD */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-4">
        <h2 className="font-serif text-xl font-bold text-[#344326] flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#596B35]" />
          Official Statutory Source
        </h2>

        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-bold text-[#344326] text-sm">
              {task.officialSource.title}
            </span>
            <span className="text-[10px] font-bold text-[#596B35] bg-[#596B35]/15 px-2 py-0.5 rounded self-start sm:self-auto">
              Verified: {task.officialSource.lastVerifiedDate}
            </span>
          </div>

          {task.officialSource.legalProvision && (
            <p className="text-[#626A5C]">
              <strong>Governing Provision:</strong> {task.officialSource.legalProvision}
            </p>
          )}

          <p className="text-stone-500">
            <strong>Jurisdiction:</strong> {task.officialSource.jurisdiction}
          </p>

          <a
            href={task.officialSource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-[#596B35] pt-1 hover:underline text-xs"
          >
            Open Primary Authority Portal
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* PRIVATE NOTES FOR THIS TASK */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-4">
        <h2 className="font-serif text-xl font-bold text-[#344326] flex items-center gap-2">
          <StickyNote className="w-5 h-5 text-[#C5A253]" />
          Task-Specific Founder Notes
        </h2>

        <textarea
          value={taskNotes}
          onChange={(e) => setTaskNotes(e.target.value)}
          placeholder="Record application reference numbers, contact persons, or dates submitted..."
          rows={4}
          className="w-full p-3 text-xs rounded-xl border border-[#E4E3D8] focus:ring-2 focus:ring-[#596B35] focus:outline-none"
        />

        <div className="flex justify-end">
          <button
            onClick={handleSaveNotes}
            disabled={savingNotes}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors disabled:opacity-50"
          >
            {savingNotes ? 'Saving...' : 'Save Notes'}
          </button>
        </div>
      </div>
    </div>
  );
};
