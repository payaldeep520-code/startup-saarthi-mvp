import React, { useState, useEffect } from 'react';
import { UserProfile, CompanyProfile } from '../types';
import { authService } from '../services/auth';
import { dbService, SyncStatus } from '../services/db';
import { isFirebaseConfigured } from '../services/firebase';
import {
  User,
  ShieldCheck,
  Download,
  LogOut,
  Trash2,
  Sparkles,
  Cloud,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';

interface Props {
  user: UserProfile | null;
  companies: CompanyProfile[];
  navigate: (path: string) => void;
  onSignOut: () => void;
  onOpenUpgrade: () => void;
  onOpenAuth: () => void;
}

export const AccountPage: React.FC<Props> = ({
  user,
  companies,
  navigate,
  onSignOut,
  onOpenUpgrade,
  onOpenAuth
}) => {
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportSuccess, setExportSuccess] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [syncStatus, setSyncStatusState] = useState<SyncStatus>(dbService.getSyncStatus());
  const [isRetryingSync, setIsRetryingSync] = useState(false);

  useEffect(() => {
    const unsub = dbService.subscribeSyncStatus(status => {
      setSyncStatusState(status);
    });
    return unsub;
  }, []);

  const handleExportData = async () => {
    if (!user) return;
    setExporting(true);
    setExportError(null);
    setExportSuccess(null);
    try {
      const data = await dbService.exportUserData(user.uid);
      const jsonStr = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `startup_saarthi_export_${data.exportMode}_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setExportSuccess(
        data.exportMode === 'cloud_synchronized'
          ? 'Verified Cloud-Synchronized Export: All Firestore cloud documents (companies, tasks, notes, user profile) verified and exported.'
          : 'Local Storage Sandbox Export: Stored local browser profile data exported.'
      );
    } catch (e: any) {
      console.error('Export error', e);
      setExportError(e?.message || 'Export failed: Could not retrieve all cloud compliance records.');
    } finally {
      setExporting(false);
    }
  };

  const handleManualSyncRetry = async () => {
    if (!user) return;
    setIsRetryingSync(true);
    try {
      await dbService.retryCloudSync(user.uid);
    } finally {
      setIsRetryingSync(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await authService.deleteAccount();
      setShowDeleteModal(false);
      onSignOut();
      navigate('/');
    } catch (err: any) {
      console.error('Account deletion error:', err);
      setDeleteError(err?.message || 'Failed to delete account and purge data. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#344326]">Account Sign-In Required</h2>
        <p className="text-xs text-[#626A5C]">Sign in to manage your profile and cloud sync settings.</p>
        <button
          onClick={onOpenAuth}
          className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#596B35]"
        >
          Sign In or Register
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-2">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-[#596B35]" />
          <span className="text-xs font-bold text-[#596B35] uppercase tracking-wider">
            Account Management
          </span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#344326]">
          Profile & Privacy Controls
        </h1>
        <p className="text-xs text-[#626A5C]">
          Manage your credentials, subscription entitlements, multi-device cloud synchronization, and privacy exports.
        </p>
      </div>

      {/* Account Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* User Profile Details */}
        <div className="bg-white rounded-2xl p-6 border border-[#E4E3D8] shadow-xs space-y-4">
          <h3 className="font-serif text-lg font-bold text-[#344326]">
            User Details
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-stone-500 block text-[11px]">Display Name</span>
              <span className="font-bold text-[#344326] text-sm">{user.displayName}</span>
            </div>
            <div>
              <span className="text-stone-500 block text-[11px]">Email Address</span>
              <span className="font-bold text-[#344326] text-sm">{user.email}</span>
            </div>
            <div>
              <span className="text-stone-500 block text-[11px]">Account Type</span>
              <span className="font-semibold text-stone-700">
                {user.isGuest ? 'Guest Explorer Session' : 'Authenticated Cloud Account'}
              </span>
            </div>
            <div>
              <span className="text-stone-500 block text-[11px]">Registered Businesses</span>
              <span className="font-bold text-[#344326]">{companies.length} active company profile(s)</span>
            </div>
          </div>
        </div>

        {/* Subscription & Sync */}
        <div className="bg-white rounded-2xl p-6 border border-[#E4E3D8] shadow-xs space-y-4">
          <h3 className="font-serif text-lg font-bold text-[#344326]">
            Subscription & Cloud Sync
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F0] border border-[#E4E3D8]">
              <div>
                <span className="font-bold text-[#344326] block">
                  {user.plan === 'pro' ? 'Founder Pro Active' : 'Starter Free Tier'}
                </span>
                <span className="text-[11px] text-[#626A5C]">
                  {user.plan === 'pro' ? 'Unlimited companies & deep state discovery' : '1 company & basic checklist'}
                </span>
              </div>
              {user.plan !== 'pro' && (
                <button
                  onClick={onOpenUpgrade}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#C5A253]/20 text-[#8C6E2E] hover:bg-[#C5A253]/30"
                >
                  Upgrade
                </button>
              )}
            </div>

            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-bold text-[#344326]">
                  <Cloud className="w-4 h-4 text-[#596B35]" />
                  Cloud Persistence Status
                </div>
                {syncStatus.state === 'cloud_synced' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                    Cloud Synchronized
                  </span>
                )}
                {syncStatus.state === 'sync_failed' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800">
                    Sync Error
                  </span>
                )}
                {syncStatus.state === 'local_only' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-200 text-stone-700">
                    Local Only
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#626A5C] leading-relaxed">
                {user.isGuest
                  ? 'Guest Sandbox Mode: Stored locally in this browser on this device only. Sign in to enable permanent cloud backup.'
                  : syncStatus.state === 'sync_failed'
                    ? `Cloud sync warning: Recent changes are stored locally, but could not sync to Firestore (${syncStatus.lastError || 'Check network/permissions'}).`
                    : isFirebaseConfigured
                      ? `Authenticated Cloud Mode: Connected to Cloud Firestore.${syncStatus.lastSyncTime ? ` Last synced: ${new Date(syncStatus.lastSyncTime).toLocaleTimeString()}` : ''}`
                      : 'Local Storage Sandbox: Running in standalone local storage mode. Cloud Firebase is not configured.'}
              </p>
              {syncStatus.state === 'sync_failed' && (
                <button
                  onClick={handleManualSyncRetry}
                  disabled={isRetryingSync}
                  className="mt-1 flex items-center gap-1.5 text-[11px] font-bold text-[#596B35] hover:text-[#344326]"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRetryingSync ? 'animate-spin' : ''}`} />
                  {isRetryingSync ? 'Retrying Cloud Sync...' : 'Retry Cloud Sync Now'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PRIVACY & DATA EXPORT */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-4">
        <h3 className="font-serif text-xl font-bold text-[#344326] flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#596B35]" />
          Data Portability & Account Controls
        </h3>

        <p className="text-xs text-[#626A5C] max-w-2xl leading-relaxed">
          You have absolute ownership over your company data. Download a complete JSON archive of all your saved companies, checklist statuses, and notes anytime.
        </p>

        {exportError && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block">Export Failed (Integrity Guard Active)</strong>
              <span>{exportError}</span>
            </div>
          </div>
        )}

        {exportSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{exportSuccess}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={handleExportData}
            disabled={exporting}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#344326] bg-[#FAF8F0] border border-[#E4E3D8] hover:bg-stone-100 flex items-center gap-2 transition-colors disabled:opacity-50"
          >
            <Download className="w-4 h-4 text-[#596B35]" />
            {exporting ? 'Generating JSON...' : 'Export My Data (JSON)'}
          </button>

          <button
            onClick={onSignOut}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-stone-700 hover:bg-stone-100 border border-[#E4E3D8] flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4 text-stone-400" />
            Sign Out
          </button>

          <button
            onClick={() => setShowDeleteModal(true)}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 flex items-center gap-2 transition-colors"
          >
            <Trash2 className="w-4 h-4 text-rose-500" />
            Delete Account
          </button>
        </div>
      </div>

      {/* DELETE ACCOUNT MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full border border-[#E4E3D8] space-y-4">
            <h3 className="font-serif text-lg font-bold text-rose-800 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-600" />
              Permanently Delete Account?
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              This action is permanent and cannot be undone. Every user-owned Firestore record and subcollection (including entitlements, companies, tasks, notes, and user profile) will be deleted prior to removing your Authentication account.
            </p>
            <p className="text-[11px] text-stone-500 bg-stone-50 p-2.5 rounded-lg border border-stone-200">
              <strong>Security Notice:</strong> Firebase Authentication requires a recent sign-in for account deletion. If your login is older, you will be prompted to re-authenticate first.
            </p>
            {deleteError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium">
                {deleteError}
              </div>
            )}
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-stone-600 hover:bg-stone-100"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-50"
              >
                {deleting ? 'Purging Cloud Records...' : 'Permanently Delete Account'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
