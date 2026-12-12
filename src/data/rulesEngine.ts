import {
  CompanyProfile,
  ComplianceTask,
  UserTaskProgress,
  ApplicabilityStatus
} from '../types';
import { ALL_COMPLIANCE_TASKS } from './checklistMaster';
import { ALL_LOCATION_NAMES } from './locations';

export interface EvaluatedTask {
  task: ComplianceTask;
  applicability: {
    status: ApplicabilityStatus;
    reason: string;
    triggeringAnswer: string;
    jurisdiction: string;
    conditionsRemaining: string[];
    missingQuestion?: {
      field: keyof CompanyProfile;
      question: string;
      options: { label: string; value: string }[];
    };
  };
  progress: UserTaskProgress;
  completionPercentage: number;
  isCompleted: boolean;
}

export interface NextStepRecommendation {
  task: ComplianceTask;
  evaluated: EvaluatedTask;
  priorityScore: number;
  rationale: string;
}

export interface DashboardMetrics {
  totalTasks: number;
  applicableTasksCount: number;
  completedTasksCount: number;
  inProgressTasksCount: number;
  conditionalTasksCount: number;
  needsReviewCount: number;
  overallPercentage: number;
  totalSubtasksCount: number;
  completedSubtasksCount: number;
}

export function evaluateCompanyChecklist(
  company: CompanyProfile,
  progressMap: Record<string, UserTaskProgress>
): EvaluatedTask[] {
  return ALL_COMPLIANCE_TASKS.map(task => {
    const applicability = task.evaluatesApplicability(company);
    
    // Existing progress or default
    const existingProgress = progressMap[task.id] || {
      id: `${company.id}_${task.id}`,
      companyId: company.id,
      userId: company.userId,
      taskId: task.id,
      status: 'not_started',
      isOfficiallyGranted: false,
      completedSubtaskIds: [],
      notes: '',
      updatedAt: new Date().toISOString()
    };

    const totalSubtasks = task.subtasks.length;
    const completedSubCount = (existingProgress.completedSubtaskIds || []).length;
    
    // Calculate transparent progress:
    // If officially granted, 100%
    // Otherwise based on completed subtasks
    let completionPercentage = 0;
    if (existingProgress.isOfficiallyGranted) {
      completionPercentage = 100;
    } else if (totalSubtasks > 0) {
      completionPercentage = Math.round((completedSubCount / totalSubtasks) * 100);
    } else if (existingProgress.status === 'completed') {
      completionPercentage = 100;
    }

    const isCompleted = existingProgress.status === 'completed' || completionPercentage === 100;

    return {
      task,
      applicability,
      progress: existingProgress,
      completionPercentage,
      isCompleted
    };
  });
}

export function computeDashboardMetrics(evaluatedTasks: EvaluatedTask[]): DashboardMetrics {
  const applicableTasks = evaluatedTasks.filter(
    t => t.applicability.status === 'verified_applicable' ||
         t.applicability.status === 'conditional' ||
         t.applicability.status === 'potentially_applicable' ||
         t.applicability.status === 'needs_confirmation' ||
         t.applicability.status === 'professional_review_recommended'
  );

  const completed = applicableTasks.filter(t => t.isCompleted);
  const inProgress = applicableTasks.filter(t => t.progress.status === 'in_progress');
  const conditional = evaluatedTasks.filter(
    t => t.applicability.status === 'conditional' ||
         t.applicability.status === 'potentially_applicable' ||
         t.applicability.status === 'needs_confirmation'
  );
  const needsReview = evaluatedTasks.filter(
    t => t.progress.status === 'needs_review' ||
         t.applicability.status === 'source_review_required' ||
         t.applicability.status === 'professional_review_recommended'
  );

  const totalSubtasks = applicableTasks.reduce((acc, t) => acc + t.task.subtasks.length, 0);
  const completedSubtasks = applicableTasks.reduce((acc, t) => acc + (t.progress.completedSubtaskIds?.length || 0), 0);

  const overallPercentage = applicableTasks.length > 0
    ? Math.round((completed.length / applicableTasks.length) * 100)
    : 0;

  return {
    totalTasks: ALL_COMPLIANCE_TASKS.length,
    applicableTasksCount: applicableTasks.length,
    completedTasksCount: completed.length,
    inProgressTasksCount: inProgress.length,
    conditionalTasksCount: conditional.length,
    needsReviewCount: needsReview.length,
    overallPercentage,
    totalSubtasksCount: totalSubtasks,
    completedSubtasksCount: completedSubtasks
  };
}

export function determineTopNextSteps(evaluatedTasks: EvaluatedTask[], limit = 3): NextStepRecommendation[] {
  // Only consider applicable tasks that are not yet complete
  const pendingApplicable = evaluatedTasks.filter(
    t => (t.applicability.status === 'verified_applicable' ||
          t.applicability.status === 'conditional' ||
          t.applicability.status === 'potentially_applicable' ||
          t.applicability.status === 'needs_confirmation') &&
         !t.isCompleted
  );

  if (pendingApplicable.length === 0) {
    return [];
  }

  // Score candidate tasks
  const scored = pendingApplicable.map(item => {
    let score = 0;
    let rationale = '';

    // If task is in progress, high priority to finish
    if (item.progress.status === 'in_progress') {
      score += 500;
      rationale = 'You have already begun this milestone. Clearing the remaining sub-document steps maintains momentum.';
    }
    // If task has missing clarification question, prioritize getting answer
    else if (item.applicability.missingQuestion) {
      score += 450;
      rationale = 'Additional profile clarity needed to verify statutory applicability for your operating structure.';
    }
    // Order by priority rank (lower rank number = earlier in startup lifecycle)
    score += (1000 - item.task.priorityRank * 5);

    // If verified applicable vs conditional
    if (item.applicability.status === 'verified_applicable') {
      score += 100;
      if (!rationale) {
        rationale = `Verified applicable for your ${item.task.layer === 'layer2_state' ? 'operating state' : 'entity structure'}. Unblocks subsequent registrations.`;
      }
    } else {
      if (!rationale) {
        rationale = 'Conditional requirement — confirm remaining prerequisites or answer follow-up questions.';
      }
    }

    return {
      task: item.task,
      evaluated: item,
      priorityScore: score,
      rationale
    };
  });

  scored.sort((a, b) => b.priorityScore - a.priorityScore);
  return scored.slice(0, limit);
}

export function determineNextStep(evaluatedTasks: EvaluatedTask[]): NextStepRecommendation | null {
  const top = determineTopNextSteps(evaluatedTasks, 1);
  return top.length > 0 ? top[0] : null;
}

export const INDIAN_STATES = ALL_LOCATION_NAMES;
