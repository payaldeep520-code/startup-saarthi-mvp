import React, { useState, useEffect } from 'react';
import {
  CompanyProfile,
  UserTaskProgress,
  TaskStatus,
  ApplicabilityStatus,
  BusinessStructure,
  BusinessActivity
} from '../types';
import { CHECKLIST_CATEGORIES } from '../data/checklistMaster';
import {
  evaluateCompanyChecklist,
  EvaluatedTask,
  computeDashboardMetrics,
  INDIAN_STATES
} from '../data/rulesEngine';
import { dbService } from '../services/db';
import { authService } from '../services/auth';
import { TaskAccordionItem } from '../components/TaskAccordionItem';
import { NextAdviceDrawer } from '../components/NextAdviceDrawer';
import { MissingQuestionModal } from '../components/MissingQuestionModal';
import {
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  MapPin
} from 'lucide-react';

interface Props {
  company: CompanyProfile | null;
  navigate: (path: string) => void;
  onCompanyUpdated: (company: CompanyProfile) => void;
}

export const ChecklistPage: React.FC<Props> = ({
  company,
  navigate,
  onCompanyUpdated
}) => {
  const [resolvedCompany, setResolvedCompany] = useState<CompanyProfile | null>(company);
  const [progressMap, setProgressMap] = useState<Record<string, UserTaskProgress>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hideCompleted, setHideCompleted] = useState(false);
  const [onlyAttention, setOnlyAttention] = useState(false);
  const [viewMode, setViewMode] = useState<'relevant' | 'all'>('relevant');
  
  // Advice and question modals
  const [activeAdviceTask, setActiveAdviceTask] = useState<EvaluatedTask | null>(null);
  const [activeMissingTask, setActiveMissingTask] = useState<EvaluatedTask | null>(null);

  useEffect(() => {
    if (company) {
      setResolvedCompany(company);
      return;
    }
    async function loadFallback() {
      const user = authService.getCurrentUser();
      const comps = await dbService.getCompanies(user ? user.uid : 'guest_preview_user');
      if (comps.length > 0) {
        setResolvedCompany(comps[0]);
      }
    }
    loadFallback();
  }, [company]);

  const currentComp = company || resolvedCompany;

  useEffect(() => {
    async function loadProgress() {
      if (!currentComp) return;
      try {
        const prog = await dbService.getCompanyTaskProgress(currentComp.userId, currentComp.id);
        setProgressMap(prog);
      } catch (e) {
        console.error('Failed loading progress', e);
      }
    }
    loadProgress();
  }, [currentComp?.id, currentComp?.userId]);

  if (!currentComp) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#344326]">
          No Company Selected
        </h2>
        <button
          onClick={() => navigate('/start')}
          className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#596B35]"
        >
          Build Startup Checklist
        </button>
      </div>
    );
  }

  const evaluatedTasks = evaluateCompanyChecklist(currentComp, progressMap);
  const metrics = computeDashboardMetrics(evaluatedTasks);

  // Subtask toggle handler
  const handleToggleSubtask = async (taskId: string, subtaskId: string) => {
    const existing = progressMap[taskId] || {
      id: `${currentComp.id}_${taskId}`,
      companyId: currentComp.id,
      userId: currentComp.userId,
      taskId,
      status: 'not_started',
      isOfficiallyGranted: false,
      completedSubtaskIds: [],
      notes: '',
      updatedAt: new Date().toISOString()
    };

    const currentCompleted = existing.completedSubtaskIds || [];
    const isAlreadyCompleted = currentCompleted.includes(subtaskId);
    const updatedSubtasks = isAlreadyCompleted
      ? currentCompleted.filter(id => id !== subtaskId)
      : [...currentCompleted, subtaskId];

    // Determine status
    let nextStatus: TaskStatus = existing.status;
    const taskDef = evaluatedTasks.find(t => t.task.id === taskId);
    const totalSub = taskDef?.task.subtasks.length || 0;

    if (updatedSubtasks.length === totalSub && totalSub > 0) {
      nextStatus = 'completed';
    } else if (updatedSubtasks.length > 0) {
      nextStatus = 'in_progress';
    } else {
      nextStatus = 'not_started';
    }

    const updatedProgress: UserTaskProgress = {
      ...existing,
      completedSubtaskIds: updatedSubtasks,
      status: nextStatus,
      updatedAt: new Date().toISOString()
    };

    setProgressMap(prev => ({ ...prev, [taskId]: updatedProgress }));
    await dbService.saveTaskProgress(updatedProgress);
  };

  // Status update handler
  const handleUpdateStatus = async (taskId: string, status: TaskStatus) => {
    const existing = progressMap[taskId] || {
      id: `${currentComp.id}_${taskId}`,
      companyId: currentComp.id,
      userId: currentComp.userId,
      taskId,
      status: 'not_started',
      isOfficiallyGranted: false,
      completedSubtaskIds: [],
      notes: '',
      updatedAt: new Date().toISOString()
    };

    const updatedProgress: UserTaskProgress = {
      ...existing,
      status,
      updatedAt: new Date().toISOString()
    };

    setProgressMap(prev => ({ ...prev, [taskId]: updatedProgress }));
    await dbService.saveTaskProgress(updatedProgress);
  };

  // Official grant toggle handler
  const handleToggleOfficialGrant = async (taskId: string, granted: boolean) => {
    const existing = progressMap[taskId] || {
      id: `${currentComp.id}_${taskId}`,
      companyId: currentComp.id,
      userId: currentComp.userId,
      taskId,
      status: 'not_started',
      isOfficiallyGranted: false,
      completedSubtaskIds: [],
      notes: '',
      updatedAt: new Date().toISOString()
    };

    const updatedProgress: UserTaskProgress = {
      ...existing,
      isOfficiallyGranted: granted,
      status: granted ? 'completed' : existing.status,
      updatedAt: new Date().toISOString()
    };

    setProgressMap(prev => ({ ...prev, [taskId]: updatedProgress }));
    await dbService.saveTaskProgress(updatedProgress);
  };

  const [quickNotice, setQuickNotice] = useState<string | null>(null);

  const showQuickNotice = (msg: string) => {
    setQuickNotice(msg);
    setTimeout(() => {
      setQuickNotice(prev => (prev === msg ? null : prev));
    }, 4000);
  };

  const handleQuickStructureChange = async (newStructure: BusinessStructure) => {
    if (!currentComp) return;
    const updated = {
      ...currentComp,
      structure: newStructure,
      updatedAt: new Date().toISOString()
    };
    await dbService.saveCompany(updated);
    setResolvedCompany(updated);
    onCompanyUpdated(updated);
    showQuickNotice(`Structure changed to ${newStructure.replace('_', ' ').toUpperCase()}. Checklist re-evaluated.`);
  };

  const handleQuickStateChange = async (newState: string) => {
    if (!currentComp) return;
    const updated = {
      ...currentComp,
      state: newState,
      registeredOfficeState: newState,
      updatedAt: new Date().toISOString()
    };
    await dbService.saveCompany(updated);
    setResolvedCompany(updated);
    onCompanyUpdated(updated);
    showQuickNotice(`State changed to ${newState}. Location-specific requirements re-evaluated.`);
  };

  const handleQuickIndustryChange = async (newActivity: BusinessActivity) => {
    if (!currentComp) return;
    const updated = {
      ...currentComp,
      activity: newActivity,
      updatedAt: new Date().toISOString()
    };
    await dbService.saveCompany(updated);
    setResolvedCompany(updated);
    onCompanyUpdated(updated);
    showQuickNotice(`Industry changed to ${newActivity.replace('_', ' ').toUpperCase()}. Sector requirements re-evaluated.`);
  };

  // Missing question update handler
  const handleSaveMissingAnswer = async (field: keyof CompanyProfile, value: string) => {
    const updatedCompany = {
      ...currentComp,
      [field]: value,
      updatedAt: new Date().toISOString()
    };
    await dbService.saveCompany(updatedCompany);
    onCompanyUpdated(updatedCompany);
  };

  // Filter tasks based on controls
  const filteredTasks = evaluatedTasks.filter(item => {
    // Category filter
    if (selectedCategory !== 'all' && item.task.categoryId !== selectedCategory) {
      return false;
    }

    // View mode: 'relevant' vs 'all'
    if (viewMode === 'relevant') {
      const isRel = item.applicability.status === 'verified_applicable' ||
                    item.applicability.status === 'conditional' ||
                    item.applicability.status === 'professional_review_recommended';
      if (!isRel) return false;
    }

    // Hide completed
    if (hideCompleted && item.isCompleted) {
      return false;
    }

    // Only needing attention
    if (onlyAttention) {
      const needsAttn = item.progress.status === 'needs_review' ||
                        item.applicability.status === 'conditional' ||
                        Boolean(item.applicability.missingQuestion);
      if (!needsAttn) return false;
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.task.title.toLowerCase().includes(q);
      const matchDesc = item.task.shortDescription.toLowerCase().includes(q);
      const matchRule = item.task.ruleId.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchRule) return false;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header bar */}
      <div className="bg-white rounded-2xl p-6 border border-[#E4E3D8] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-[#596B35] uppercase tracking-wider">
              {currentComp.name}
            </span>
            <span className="text-stone-300">•</span>
            <span className="text-xs text-stone-500 font-semibold">{currentComp.state}</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#344326]">
            Document & Compliance Checklist
          </h1>
          <p className="text-xs text-[#626A5C] mt-1">
            Showing {filteredTasks.length} milestones dynamically generated for your business structure and location.
          </p>

          {/* Quick Scenario & Profile Comparison Dropdowns */}
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 mt-3 pt-3 border-t border-[#E4E3D8] text-xs text-[#626A5C]">
            <span className="font-semibold text-stone-600">Quick Compare:</span>

            {/* State Dropdown */}
            <div className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#596B35] shrink-0" />
              <span className="text-stone-500 font-medium">State:</span>
              <select
                aria-label="Operating State"
                value={currentComp.state}
                onChange={(e) => handleQuickStateChange(e.target.value)}
                className="bg-[#FAF8F0] border border-[#E4E3D8] hover:border-[#596B35] rounded-lg px-2.5 py-1 font-bold text-[#344326] text-xs focus:ring-2 focus:ring-[#596B35] transition-colors cursor-pointer"
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <span>•</span>

            {/* Industry Dropdown */}
            <div className="inline-flex items-center gap-1.5">
              <span className="text-stone-500 font-medium">Industry:</span>
              <select
                aria-label="Industry Sector"
                value={currentComp.activity}
                onChange={(e) => handleQuickIndustryChange(e.target.value as BusinessActivity)}
                className="bg-[#FAF8F0] border border-[#E4E3D8] hover:border-[#596B35] rounded-lg px-2.5 py-1 font-bold text-[#344326] text-xs focus:ring-2 focus:ring-[#596B35] transition-colors cursor-pointer"
              >
                <option value="technology">Technology / Software</option>
                <option value="ecommerce">E-Commerce</option>
                <option value="services">Professional Services</option>
                <option value="food">Food-related Business</option>
                <option value="manufacturing">Manufacturing</option>
                <option value="products_retail">Retail / Physical Products</option>
                <option value="import_export">Import / Export</option>
                <option value="other">Other Commercial Activity</option>
              </select>
            </div>

            <span>•</span>

            {/* Structure Dropdown */}
            <div className="inline-flex items-center gap-1.5">
              <span className="text-stone-500 font-medium">Structure:</span>
              <select
                aria-label="Business Structure"
                value={currentComp.structure}
                onChange={(e) => handleQuickStructureChange(e.target.value as BusinessStructure)}
                className="bg-[#FAF8F0] border border-[#E4E3D8] hover:border-[#596B35] rounded-lg px-2.5 py-1 font-bold text-[#344326] text-xs focus:ring-2 focus:ring-[#596B35] transition-colors cursor-pointer"
              >
                <option value="pvt_ltd">Private Limited Company</option>
                <option value="llp">Limited Liability Partnership (LLP)</option>
                <option value="partnership">Partnership Firm</option>
                <option value="sole_proprietorship">Sole Proprietorship (Solo)</option>
                <option value="opc">One Person Company (OPC)</option>
                <option value="public_ltd">Public Limited Company</option>
                <option value="other_unsure">Other / Not sure yet</option>
              </select>
            </div>
          </div>

          {quickNotice && (
            <div className="mt-2 p-2 rounded-lg bg-[#596B35]/10 border border-[#596B35]/30 text-xs text-[#344326] flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#596B35]" />
                <span className="font-semibold">{quickNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setQuickNotice(null)}
                className="text-stone-400 hover:text-stone-700 text-xs font-bold"
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* View mode toggle: Relevant vs All */}
        <div className="flex items-center gap-2 bg-[#FAF8F0] p-1.5 rounded-xl border border-[#E4E3D8] self-start md:self-auto">
          <button
            onClick={() => setViewMode('relevant')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'relevant'
                ? 'bg-[#596B35] text-white shadow-2xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            My Relevant Tasks ({metrics.applicableTasksCount})
          </button>
          <button
            onClick={() => setViewMode('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'all'
                ? 'bg-[#596B35] text-white shadow-2xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Show All Requirements ({metrics.totalTasks})
          </button>
        </div>
      </div>

      {/* FILTER & SEARCH CONTROLS */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E4E3D8] shadow-xs space-y-4">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search documents, forms, or rules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E4E3D8] bg-white focus:ring-2 focus:ring-[#596B35] focus:outline-none"
            />
          </div>

          {/* Quick toggle checkboxes */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-stone-600 w-full md:w-auto">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hideCompleted}
                onChange={() => setHideCompleted(!hideCompleted)}
                className="w-4 h-4 text-[#596B35] rounded"
              />
              <span>Hide Completed</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyAttention}
                onChange={() => setOnlyAttention(!onlyAttention)}
                className="w-4 h-4 text-[#596B35] rounded"
              />
              <span>Only Needs Attention</span>
            </label>
          </div>
        </div>

        {/* Category Tabs Scrollable */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs font-semibold">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#344326] text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            All Categories
          </button>
          {CHECKLIST_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#596B35] text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* TASK LIST */}
      <div>
        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#E4E3D8] space-y-3">
            <AlertCircle className="w-10 h-10 text-stone-300 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-[#344326]">
              No matching requirements found
            </h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              No tasks matched your active filter criteria. Try clearing search filters or switching to "Show All Requirements".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setHideCompleted(false);
                setOnlyAttention(false);
              }}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-semibold text-[#596B35] bg-[#596B35]/10 hover:bg-[#596B35]/20"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map(item => (
              <TaskAccordionItem
                key={item.task.id}
                evaluated={item}
                onToggleSubtask={handleToggleSubtask}
                onUpdateStatus={handleUpdateStatus}
                onToggleOfficialGrant={handleToggleOfficialGrant}
                onViewDetails={(taskId) => navigate(`/task/${taskId}`)}
                onOpenNextAdvice={(t) => setActiveAdviceTask(t)}
              />
            ))}
          </div>
        )}
      </div>

      {/* CONTEXTUAL ADVICE DRAWER */}
      <NextAdviceDrawer
        evaluated={activeAdviceTask}
        isOpen={Boolean(activeAdviceTask)}
        onClose={() => setActiveAdviceTask(null)}
        onOpenTaskDetails={(taskId) => navigate(`/task/${taskId}`)}
        onAnswerMissing={(evaluated) => {
          setActiveAdviceTask(null);
          setActiveMissingTask(evaluated);
        }}
      />

      {/* MISSING QUESTION MODAL */}
      <MissingQuestionModal
        prompt={activeMissingTask?.applicability.missingQuestion || null}
        isOpen={Boolean(activeMissingTask)}
        onClose={() => setActiveMissingTask(null)}
        onSaveAnswer={handleSaveMissingAnswer}
      />
    </div>
  );
};
