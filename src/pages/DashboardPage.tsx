import React, { useState, useEffect } from 'react';
import {
  CompanyProfile,
  UserTaskProgress,
  CompanyNote,
  BusinessStructure,
  BusinessActivity
} from '../types';
import {
  evaluateCompanyChecklist,
  computeDashboardMetrics,
  determineTopNextSteps,
  INDIAN_STATES
} from '../data/rulesEngine';
import { getRelevantSchemes } from '../data/schemesMaster';
import { dbService, SyncStatus } from '../services/db';
import { authService } from '../services/auth';
import { isFirebaseConfigured } from '../services/firebase';
import { NextStepCard } from '../components/NextStepCard';
import { SchemeCard } from '../components/SchemeCard';
import {
  Building2,
  CheckCircle2,
  Clock,
  AlertCircle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Plus,
  StickyNote,
  Calendar,
  Layers,
  ChevronRight,
  ShieldCheck,
  Award,
  Compass,
  MapPin,
  ExternalLink
} from 'lucide-react';

interface Props {
  company: CompanyProfile | null;
  companies: CompanyProfile[];
  onSelectCompany: (company: CompanyProfile) => void;
  navigate: (path: string) => void;
  onOpenUpgrade: () => void;
  onOpenAuth: () => void;
}

export const DashboardPage: React.FC<Props> = ({
  company,
  companies,
  onSelectCompany,
  navigate,
  onOpenUpgrade,
  onOpenAuth
}) => {
  const user = authService.getCurrentUser();
  const [progressMap, setProgressMap] = useState<Record<string, UserTaskProgress>>({});
  const [notes, setNotes] = useState<CompanyNote[]>([]);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [loading, setLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(dbService.getSyncStatus());
  const [isRetryingSync, setIsRetryingSync] = useState(false);

  useEffect(() => {
    return dbService.subscribeSyncStatus(status => {
      setSyncStatus(status);
    });
  }, []);

  const handleRetrySync = async () => {
    if (!user) return;
    setIsRetryingSync(true);
    try {
      await dbService.retryCloudSync(user.uid);
    } finally {
      setIsRetryingSync(false);
    }
  };

  const activeComp = company || (companies.length > 0 ? companies[0] : null);

  // Auto-sync active company if parent hasn't set it yet
  useEffect(() => {
    if (!company && activeComp) {
      onSelectCompany(activeComp);
    }
  }, [company, activeComp, onSelectCompany]);

  // Load progress and notes for active company
  useEffect(() => {
    async function loadData() {
      if (!activeComp) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const prog = await dbService.getCompanyTaskProgress(activeComp.userId, activeComp.id);
        const fetchedNotes = await dbService.getCompanyNotes(activeComp.userId, activeComp.id);
        setProgressMap(prog);
        setNotes(fetchedNotes);
      } catch (e) {
        console.error('Failed loading dashboard data', e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [activeComp?.id, activeComp?.userId]);

  if (!activeComp) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-[#596B35]/10 text-[#596B35] flex items-center justify-center mx-auto shadow-2xs">
          <Building2 className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-[#344326]">
          No Company Profile Selected
        </h2>
        <p className="text-xs text-[#626A5C] max-w-md mx-auto leading-relaxed">
          Create your business profile to generate a tailored compliance checklist, state-specific statutory roadmap, and government schemes matching your venture.
        </p>
        <button
          onClick={() => navigate('/start')}
          className="px-6 py-3 rounded-2xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors shadow-sm"
        >
          Create Business Profile
        </button>
      </div>
    );
  }

  // Evaluate rules & metrics
  const evaluatedTasks = evaluateCompanyChecklist(activeComp, progressMap);
  const metrics = computeDashboardMetrics(evaluatedTasks);
  const topNextSteps = determineTopNextSteps(evaluatedTasks, 3);
  const relevantSchemes = getRelevantSchemes(activeComp);

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;

    const note: CompanyNote = {
      id: 'note_' + Math.random().toString(36).substring(2, 9),
      companyId: activeComp.id,
      userId: activeComp.userId,
      title: newNoteTitle.trim(),
      content: newNoteContent.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await dbService.saveCompanyNote(note);
    setNotes(prev => [note, ...prev]);
    setNewNoteTitle('');
    setNewNoteContent('');
    setIsAddingNote(false);
  };

  const [comparisonNotice, setComparisonNotice] = useState<string | null>(null);

  const showComparisonNotice = (msg: string) => {
    setComparisonNotice(msg);
    setTimeout(() => {
      setComparisonNotice(prev => (prev === msg ? null : prev));
    }, 4000);
  };

  const handleQuickStructureChange = async (newStructure: BusinessStructure) => {
    const updated = {
      ...activeComp,
      structure: newStructure,
      updatedAt: new Date().toISOString()
    };
    await dbService.saveCompany(updated);
    onSelectCompany(updated);
    showComparisonNotice(`Structure updated to ${newStructure.replace('_', ' ').toUpperCase()}. Checklist re-calculated.`);
  };

  const handleQuickStateChange = async (newState: string) => {
    const updated = {
      ...activeComp,
      state: newState,
      registeredOfficeState: newState,
      updatedAt: new Date().toISOString()
    };
    await dbService.saveCompany(updated);
    onSelectCompany(updated);
    showComparisonNotice(`Registered Office State updated to ${newState}. State compliance rules re-calculated.`);
  };

  const handleQuickIndustryChange = async (newActivity: BusinessActivity) => {
    const updated = {
      ...activeComp,
      activity: newActivity,
      updatedAt: new Date().toISOString()
    };
    await dbService.saveCompany(updated);
    onSelectCompany(updated);
    showComparisonNotice(`Industry sector updated to ${newActivity.replace('_', ' ').toUpperCase()}. Sector requirements re-calculated.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* MODE BANNER */}
      {user?.isGuest ? (
        <div className="p-4 rounded-2xl bg-[#C5A253]/15 border border-[#C5A253]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8C6E2E]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C5A253] shrink-0" />
            <span>
              <strong>Guest Session Active:</strong> You are exploring in local browser preview mode. {isFirebaseConfigured ? 'Create an account to synchronize your progress to Firestore across devices.' : 'Your data is saved in local browser storage on this device.'}
            </span>
          </div>
          {isFirebaseConfigured && (
            <button
              onClick={onOpenAuth}
              className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[#8C6E2E] text-white hover:bg-[#6c5423] transition-colors shrink-0 shadow-2xs"
            >
              Create Permanent Account
            </button>
          )}
        </div>
      ) : !isFirebaseConfigured ? (
        <div className="p-3.5 rounded-2xl bg-stone-100 border border-stone-200 flex items-center justify-between gap-3 text-xs text-stone-600">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
            <span>
              <strong>Local Storage Mode:</strong> Standalone offline sandbox active on this browser. All profiles and checklist states are stored locally.
            </span>
          </div>
        </div>
      ) : null}

      {syncStatus.state === 'sync_failed' && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900 shadow-2xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Cloud Sync Error:</strong> Your progress is safely preserved in local browser storage, but could not be synchronized to Firestore ({syncStatus.lastError || 'Network or authorization issue'}).
            </span>
          </div>
          <button
            onClick={handleRetrySync}
            disabled={isRetryingSync}
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-amber-700 text-white hover:bg-amber-800 transition-colors shrink-0 disabled:opacity-50"
          >
            {isRetryingSync ? 'Retrying...' : 'Retry Cloud Sync'}
          </button>
        </div>
      )}

      {/* TOP WELCOME & COMPANY OVERVIEW CARD */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Company Title & Details */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-serif text-3xl font-bold text-[#344326]">
              {activeComp.name}
            </h1>
            <span className="text-xs px-3 py-1 rounded-full font-bold bg-[#596B35]/15 text-[#344326]">
              {activeComp.stage.replace('_', ' ').toUpperCase()}
            </span>
            {user?.plan === 'pro' ? (
              <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-[#C5A253]/20 text-[#8C6E2E] border border-[#C5A253]/30">
                PRO ACTIVE
              </span>
            ) : (
              <button
                onClick={onOpenUpgrade}
                className="text-[10px] px-2.5 py-0.5 rounded-full font-bold bg-stone-100 text-stone-600 hover:bg-[#C5A253]/20 hover:text-[#8C6E2E] transition-colors"
              >
                Free Plan • Pro Preview
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-xs text-[#626A5C]">
            <span className="flex items-center gap-1">
              Founder: <strong className="text-[#30352C]">{activeComp.founderName}</strong>
            </span>
            
            <span>•</span>

            {/* Quick State Selection Dropdown */}
            <div className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#596B35] shrink-0" />
              <span className="font-semibold text-stone-600">State:</span>
              <select
                aria-label="Operating State"
                value={activeComp.state}
                onChange={(e) => handleQuickStateChange(e.target.value)}
                className="bg-[#FAF8F0] border border-[#E4E3D8] hover:border-[#596B35] rounded-lg px-2.5 py-1 font-bold text-[#344326] text-xs focus:ring-2 focus:ring-[#596B35] transition-colors cursor-pointer"
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {activeComp.city && (
                <span className="text-stone-400 text-[11px]">({activeComp.city})</span>
              )}
            </div>

            <span>•</span>

            {/* Quick Industry Selection Dropdown */}
            <div className="inline-flex items-center gap-1.5">
              <span className="font-semibold text-stone-600">Industry:</span>
              <select
                aria-label="Industry Activity"
                value={activeComp.activity}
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

            {/* Quick Structure Selection Dropdown */}
            <div className="inline-flex items-center gap-1.5">
              <span className="font-semibold text-stone-600">Structure:</span>
              <select
                aria-label="Business Structure"
                value={activeComp.structure}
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

          {comparisonNotice && (
            <div className="p-2.5 rounded-xl bg-[#596B35]/10 border border-[#596B35]/30 text-xs text-[#344326] flex items-center justify-between gap-2 animate-in fade-in duration-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#596B35] shrink-0" />
                <span className="font-semibold">{comparisonNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setComparisonNotice(null)}
                className="text-stone-400 hover:text-stone-700 text-xs font-bold px-1"
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(`/company/${activeComp.id}/checklist`)}
            className="px-6 py-3 rounded-2xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-all shadow-sm shadow-[#596B35]/25 flex items-center gap-2"
          >
            Open Complete Checklist
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate(`/company/${activeComp.id}`)}
            className="px-4 py-3 rounded-2xl text-xs font-semibold text-[#344326] bg-[#FAF8F0] border border-[#E4E3D8] hover:bg-stone-100 transition-colors"
            title="Edit Company Details"
          >
            Settings
          </button>
        </div>
      </div>

      {/* PROMINENT NEXT STEP JOURNEY (Top 3 in Queue) */}
      <NextStepCard
        topRecommendations={topNextSteps}
        onOpenTask={(taskId) => navigate(`/task/${taskId}`)}
        onOpenChecklist={() => navigate(`/company/${activeComp.id}/checklist`)}
      />

      {/* METRICS & COMPLETION INDICATORS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* Overall Completion Progress */}
        <div className="bg-white rounded-3xl p-6 border border-[#E4E3D8] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span>Overall Progress</span>
            <CheckCircle2 className="w-4 h-4 text-[#596B35]" />
          </div>
          <div className="text-3xl font-bold font-serif text-[#344326]">
            {metrics.overallPercentage}%
          </div>
          <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#596B35] transition-all duration-500 rounded-full"
              style={{ width: `${metrics.overallPercentage}%` }}
            />
          </div>
          <span className="text-[11px] text-stone-500 block">
            {metrics.completedTasksCount} of {metrics.applicableTasksCount} milestones cleared
          </span>
        </div>

        {/* In Progress */}
        <div className="bg-white rounded-3xl p-6 border border-[#E4E3D8] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span>In Progress</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-3xl font-bold font-serif text-[#344326]">
            {metrics.inProgressTasksCount}
          </div>
          <span className="text-[11px] text-stone-500 block">
            Active preparation filings
          </span>
        </div>

        {/* Conditional Milestones */}
        <div className="bg-white rounded-3xl p-6 border border-[#E4E3D8] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span>Conditional</span>
            <AlertCircle className="w-4 h-4 text-[#C5A253]" />
          </div>
          <div className="text-3xl font-bold font-serif text-[#344326]">
            {metrics.conditionalTasksCount}
          </div>
          <span className="text-[11px] text-stone-500 block">
            Subject to turnover / premises
          </span>
        </div>

        {/* Micro Sub-Tasks */}
        <div className="bg-white rounded-3xl p-6 border border-[#E4E3D8] shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span>Sub-Tasks</span>
            <Layers className="w-4 h-4 text-stone-500" />
          </div>
          <div className="text-3xl font-bold font-serif text-[#344326]">
            {metrics.completedSubtasksCount} / {metrics.totalSubtasksCount}
          </div>
          <span className="text-[11px] text-stone-500 block">
            Individual checklist items
          </span>
        </div>
      </div>

      {/* SCHEMES & BENEFITS FOR YOU SECTION */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#C5A253]" />
              <span className="text-xs font-bold text-[#8C6E2E] uppercase tracking-wider">
                Financial Grants & Subsidies
              </span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#344326] mt-1">
              Schemes & Benefits for {activeComp.name}
            </h3>
            <p className="text-xs text-[#626A5C] mt-0.5">
              Personalised incentives based on your location in <strong>{activeComp.state}</strong> and <strong>{activeComp.structure.toUpperCase()}</strong> structure.
            </p>
          </div>

          <button
            onClick={() => navigate('/schemes')}
            className="text-xs font-bold text-[#596B35] hover:text-[#344326] hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            Explore All Central & State Schemes →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {relevantSchemes.slice(0, 3).map(scheme => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              isEligibleForCompany={true}
            />
          ))}
        </div>
      </div>

      {/* TWO COLUMN GRID: JURISDICTION GUIDANCE & FOUNDER NOTES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Contextual State & Central Insights */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-[#344326] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#596B35]" />
              Statutory Insights for {activeComp.state}
            </h3>
            <span className="text-[11px] font-semibold text-stone-400">
              {activeComp.state}
            </span>
          </div>

          <div className="space-y-3">
            {/* State rule card */}
            <div className="p-4 rounded-2xl bg-[#FAF8F0] border border-[#E4E3D8] text-xs space-y-1">
              <span className="font-bold text-[#344326] block">
                State Enactment: {activeComp.state} Shops & Commercial Establishments Act
              </span>
              <p className="text-[#626A5C] leading-relaxed">
                Operating commercial premises in {activeComp.state} requires local municipal or state labour intimation / registration (e.g. Gumasta in MH, e-Karmika in KA, TS-iPASS in Telangana) within statutory deadlines from commencing operations.
              </p>
            </div>

            {/* Structure rule card */}
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-xs space-y-1">
              <span className="font-bold text-[#344326] block">
                Entity Governance: {
                  activeComp.structure === 'partnership_firm' || activeComp.structure === 'partnership'
                    ? 'Indian Partnership Act, 1932'
                    : activeComp.structure === 'pvt_ltd'
                    ? 'Companies Act, 2013'
                    : activeComp.structure === 'llp'
                    ? 'LLP Act, 2008'
                    : 'Indian Commercial Baseline'
                }
              </span>
              <p className="text-[#626A5C] leading-relaxed">
                {activeComp.structure === 'partnership_firm' || activeComp.structure === 'partnership'
                  ? 'Partnership firm requires executing a stamped Partnership Deed and optionally filing Form A with the State Registrar of Firms (ROF) for legal standing under Section 69.'
                  : activeComp.structure === 'pvt_ltd'
                  ? 'Private Limited entities must appoint a statutory auditor within 30 days (ADT-1) and file INC-20A within 180 days before commencing business.'
                  : activeComp.structure === 'llp'
                  ? 'LLP agreement must be stamped as per relevant State Stamp Act and filed within 30 days of registration via Form 3.'
                  : 'Sole proprietorship uses individual PAN with Udyam MSME and local current bank account verification.'}
              </p>
            </div>

            {/* GST Threshold advice */}
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-xs space-y-1">
              <span className="font-bold text-[#344326] block">
                GST Threshold: {activeComp.activity === 'ecommerce' ? 'Mandatory under Sec 24' : 'Threshold-based under Sec 22'}
              </span>
              <p className="text-[#626A5C] leading-relaxed">
                {activeComp.activity === 'ecommerce' || activeComp.operatingLocations === 'multi_state'
                  ? 'Mandatory registration without turnover threshold applies due to e-commerce or inter-state supply.'
                  : 'For intra-state domestic sales, mandatory registration applies only upon reaching the statutory turnover threshold (₹40L for goods, ₹20L for services).'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Founder Private Notes */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-[#344326] flex items-center gap-2">
              <StickyNote className="w-5 h-5 text-[#C5A253]" />
              Founder Notes & Verification Logs
            </h3>
            <button
              onClick={() => setIsAddingNote(!isAddingNote)}
              className="text-xs font-bold text-[#596B35] hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Note
            </button>
          </div>

          {isAddingNote && (
            <form onSubmit={handleSaveNote} className="p-4 bg-[#FAF8F0] rounded-2xl border border-[#E4E3D8] space-y-3">
              <input
                type="text"
                placeholder="Note title (e.g. CA consultation notes, landlord lease date)"
                value={newNoteTitle}
                onChange={(e) => setNewNoteTitle(e.target.value)}
                className="w-full p-2.5 text-xs rounded-xl border border-[#E4E3D8] bg-white font-medium focus:ring-2 focus:ring-[#596B35]"
                required
              />
              <textarea
                placeholder="Write your non-sensitive notes or document locations here..."
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                rows={3}
                className="w-full p-2.5 text-xs rounded-xl border border-[#E4E3D8] bg-white focus:ring-2 focus:ring-[#596B35]"
                required
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingNote(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-stone-600 hover:bg-stone-200/50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326]"
                >
                  Save Note
                </button>
              </div>
            </form>
          )}

          {notes.length === 0 && !isAddingNote ? (
            <div className="py-10 text-center text-xs text-stone-400 space-y-1.5">
              <StickyNote className="w-8 h-8 mx-auto text-stone-300" />
              <p>No notes saved yet.</p>
              <p className="text-[11px] text-stone-400">
                Record decisions, CA feedback, or municipal submission dates.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
              {notes.map(note => (
                <div key={note.id} className="p-3.5 rounded-2xl border border-stone-100 bg-stone-50/70 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#344326]">{note.title}</span>
                    <span className="text-[10px] text-stone-400">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-[#626A5C] leading-relaxed whitespace-pre-wrap">
                    {note.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
