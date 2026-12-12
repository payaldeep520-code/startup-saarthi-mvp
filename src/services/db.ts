import {
  CompanyProfile,
  UserTaskProgress,
  CompanyNote
} from '../types';
import { db, auth, isFirebaseConfigured, handleFirestoreError, OperationType } from './firebase';
import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  getDoc
} from 'firebase/firestore';

const STORAGE_KEY_COMPANIES = 'startup_saarthi_companies';
const STORAGE_KEY_PROGRESS = 'startup_saarthi_progress';
const STORAGE_KEY_NOTES = 'startup_saarthi_notes';

export type SyncStatusState = 'local_only' | 'cloud_synced' | 'sync_failed';

export interface SyncStatus {
  state: SyncStatusState;
  lastSyncTime?: string;
  lastError?: string;
}

let currentSyncStatus: SyncStatus = {
  state: isFirebaseConfigured ? 'cloud_synced' : 'local_only'
};

const syncListeners: Set<(status: SyncStatus) => void> = new Set();

function setSyncStatus(status: SyncStatus) {
  currentSyncStatus = status;
  syncListeners.forEach(listener => {
    try {
      listener(status);
    } catch (_) {}
  });
}

const memoryStore = new Map<string, string>();

function getLocal<T>(key: string): T[] {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    }
  } catch (e) {
    console.error('Failed reading from storage', key, e);
  }
  const mem = memoryStore.get(key);
  return mem ? JSON.parse(mem) : [];
}

function setLocal<T>(key: string, data: T[]): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
      return;
    }
  } catch (e) {
    console.error('Failed writing to storage', key, e);
  }
  memoryStore.set(key, JSON.stringify(data));
}

export function migrateCompanyProfile(raw: Partial<CompanyProfile> | any): CompanyProfile {
  if (!raw) return raw as CompanyProfile;

  // Preserve known historical data; NEVER invent a state if missing
  const registeredOfficeState = (raw.registeredOfficeState || raw.state || '').trim();
  const registeredOfficeDistrict = (raw.registeredOfficeDistrict || raw.city || '').trim();
  const rawOperating: string[] = Array.isArray(raw.additionalLocations)
    ? raw.additionalLocations
    : (Array.isArray(raw.operatingStates) ? raw.operatingStates : []);

  // Filter out registeredOfficeState from operating states if duplicated
  const cleanOperatingStates = rawOperating.filter((s: string) => s && s !== registeredOfficeState);

  // Mark if location requires user confirmation (e.g. legacy profile with no state or district specified)
  const needsLocationConfirmation = raw.needsLocationConfirmation ?? (!registeredOfficeState || !registeredOfficeDistrict);

  return {
    ...raw,
    // Sync legacy and new explicit fields without inventing fictitious location values
    state: registeredOfficeState,
    city: registeredOfficeDistrict,
    registeredOfficeState,
    registeredOfficeDistrict,
    needsLocationConfirmation,
    additionalLocations: cleanOperatingStates,
    operatingStates: cleanOperatingStates,
    stage: raw.stage || 'planning_launch',
    activity: raw.activity || 'technology',
    structure: raw.structure || 'pvt_ltd',
    ownership: raw.ownership || 'multiple',
    operatingLocations: cleanOperatingStates.length > 0 ? 'multi_state' : (raw.operatingLocations || 'single_state'),
    premises: raw.premises || 'rented',
    employees: raw.employees || '1_to_9',
    existingRegistrations: raw.existingRegistrations || [],
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || new Date().toISOString()
  };
}

export const dbService = {
  // COMPANIES
  async getCompanies(userId: string): Promise<CompanyProfile[]> {
    if (isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === userId && !userId.startsWith('guest_')) {
      try {
        const path = `users/${userId}/companies`;
        const snap = await getDocs(collection(db, path));
        const list: CompanyProfile[] = [];
        snap.forEach(d => list.push(migrateCompanyProfile(d.data())));
        if (list.length > 0) return list;
      } catch (err) {
        console.warn('Firestore getCompanies warning, reading local storage cache:', err);
      }
    }

    // Local fallback
    const all = getLocal<CompanyProfile>(STORAGE_KEY_COMPANIES);
    const userCompanies = all.filter(c => c.userId === userId);
    if (userCompanies.length > 0) {
      return userCompanies.map(migrateCompanyProfile);
    }

    // For guest or preview sessions, return any stored companies
    if (!userId || userId.startsWith('guest_') || userId === 'guest_preview_user') {
      return all.map(migrateCompanyProfile);
    }
    return [];
  },

  async getCompanyById(userId: string, companyId: string): Promise<CompanyProfile | null> {
    if (isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === userId && !userId.startsWith('guest_')) {
      try {
        const path = `users/${userId}/companies/${companyId}`;
        const snap = await getDoc(doc(db, path));
        if (snap.exists()) {
          return migrateCompanyProfile(snap.data());
        }
      } catch (err) {
        console.warn('Firestore getCompanyById warning:', err);
      }
    }

    const all = getLocal<CompanyProfile>(STORAGE_KEY_COMPANIES);
    const found = all.find(c => c.id === companyId);
    return found ? migrateCompanyProfile(found) : null;
  },

  // SYNC STATUS ACCESSORS
  getSyncStatus(): SyncStatus {
    return currentSyncStatus;
  },

  subscribeSyncStatus(listener: (status: SyncStatus) => void): () => void {
    syncListeners.add(listener);
    listener(currentSyncStatus);
    return () => syncListeners.delete(listener);
  },

  async retryCloudSync(userId: string): Promise<boolean> {
    if (!isFirebaseConfigured || !db || !auth?.currentUser || auth.currentUser.uid !== userId || userId.startsWith('guest_')) {
      setSyncStatus({ state: 'local_only' });
      return false;
    }
    try {
      const companies = getLocal<CompanyProfile>(STORAGE_KEY_COMPANIES).filter(c => c.userId === userId);
      for (const comp of companies) {
        await setDoc(doc(db, `users/${userId}/companies/${comp.id}`), comp);
      }
      const progress = getLocal<UserTaskProgress>(STORAGE_KEY_PROGRESS).filter(p => p.userId === userId);
      for (const p of progress) {
        await setDoc(doc(db, `users/${userId}/companies/${p.companyId}/tasks/${p.taskId}`), p);
      }
      const notes = getLocal<CompanyNote>(STORAGE_KEY_NOTES).filter(n => n.userId === userId);
      for (const n of notes) {
        await setDoc(doc(db, `users/${userId}/companies/${n.companyId}/notes/${n.id}`), n);
      }
      setSyncStatus({
        state: 'cloud_synced',
        lastSyncTime: new Date().toISOString()
      });
      return true;
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      setSyncStatus({
        state: 'sync_failed',
        lastError: errMsg
      });
      return false;
    }
  },

  async saveCompany(company: CompanyProfile): Promise<CompanyProfile> {
    const cleanCompany = migrateCompanyProfile(company);

    // 1. Guarantee immediate local storage persistence (safe local preservation)
    const all = getLocal<CompanyProfile>(STORAGE_KEY_COMPANIES);
    const existingIndex = all.findIndex(c => c.id === cleanCompany.id);
    if (existingIndex >= 0) {
      all[existingIndex] = cleanCompany;
    } else {
      all.push(cleanCompany);
    }
    setLocal(STORAGE_KEY_COMPANIES, all);

    // 2. Synchronize to Firestore if connected and authenticated
    const isCloudUser = Boolean(
      isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === cleanCompany.userId && !cleanCompany.userId.startsWith('guest_')
    );

    if (isCloudUser) {
      try {
        const path = `users/${cleanCompany.userId}/companies/${cleanCompany.id}`;
        await setDoc(doc(db!, path), cleanCompany);
        setSyncStatus({
          state: 'cloud_synced',
          lastSyncTime: new Date().toISOString()
        });
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        setSyncStatus({
          state: 'sync_failed',
          lastError: errMsg
        });
        handleFirestoreError(err, OperationType.WRITE, `users/${cleanCompany.userId}/companies/${cleanCompany.id}`);
      }
    } else {
      setSyncStatus({ state: 'local_only' });
    }

    return cleanCompany;
  },

  async deleteCompany(userId: string, companyId: string): Promise<void> {
    const all = getLocal<CompanyProfile>(STORAGE_KEY_COMPANIES);
    const filtered = all.filter(c => c.id !== companyId);
    setLocal(STORAGE_KEY_COMPANIES, filtered);

    if (isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === userId && !userId.startsWith('guest_')) {
      try {
        const path = `users/${userId}/companies/${companyId}`;
        await deleteDoc(doc(db, path));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `users/${userId}/companies/${companyId}`);
      }
    }
  },

  // TASK PROGRESS
  async getCompanyTaskProgress(userId: string, companyId: string): Promise<Record<string, UserTaskProgress>> {
    if (isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === userId && !userId.startsWith('guest_')) {
      try {
        const path = `users/${userId}/companies/${companyId}/tasks`;
        const snap = await getDocs(collection(db, path));
        const map: Record<string, UserTaskProgress> = {};
        snap.forEach(d => {
          const item = d.data() as UserTaskProgress;
          map[item.taskId] = item;
        });
        if (Object.keys(map).length > 0) return map;
      } catch (err) {
        console.warn('Firestore getCompanyTaskProgress warning:', err);
      }
    }

    const all = getLocal<UserTaskProgress>(STORAGE_KEY_PROGRESS);
    const companyItems = all.filter(p => p.companyId === companyId);
    const map: Record<string, UserTaskProgress> = {};
    companyItems.forEach(p => {
      map[p.taskId] = p;
    });
    return map;
  },

  async saveTaskProgress(progress: UserTaskProgress): Promise<UserTaskProgress> {
    // 1. Immediate local storage persistence
    const all = getLocal<UserTaskProgress>(STORAGE_KEY_PROGRESS);
    const idx = all.findIndex(p => p.companyId === progress.companyId && p.taskId === progress.taskId);
    if (idx >= 0) {
      all[idx] = progress;
    } else {
      all.push(progress);
    }
    setLocal(STORAGE_KEY_PROGRESS, all);

    // 2. Cloud sync if authenticated
    const isCloudUser = Boolean(
      isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === progress.userId && !progress.userId.startsWith('guest_')
    );

    if (isCloudUser) {
      try {
        const path = `users/${progress.userId}/companies/${progress.companyId}/tasks/${progress.taskId}`;
        await setDoc(doc(db!, path), progress);
        setSyncStatus({
          state: 'cloud_synced',
          lastSyncTime: new Date().toISOString()
        });
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        setSyncStatus({
          state: 'sync_failed',
          lastError: errMsg
        });
        handleFirestoreError(err, OperationType.WRITE, `users/${progress.userId}/companies/${progress.companyId}/tasks/${progress.taskId}`);
      }
    } else {
      setSyncStatus({ state: 'local_only' });
    }

    return progress;
  },

  // NOTES
  async getCompanyNotes(userId: string, companyId: string): Promise<CompanyNote[]> {
    if (isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === userId && !userId.startsWith('guest_')) {
      try {
        const path = `users/${userId}/companies/${companyId}/notes`;
        const snap = await getDocs(collection(db, path));
        const list: CompanyNote[] = [];
        snap.forEach(d => list.push(d.data() as CompanyNote));
        if (list.length > 0) return list;
      } catch (err) {
        console.warn('Firestore getCompanyNotes warning:', err);
      }
    }

    const all = getLocal<CompanyNote>(STORAGE_KEY_NOTES);
    return all.filter(n => n.companyId === companyId);
  },

  async saveCompanyNote(note: CompanyNote): Promise<CompanyNote> {
    const all = getLocal<CompanyNote>(STORAGE_KEY_NOTES);
    const idx = all.findIndex(n => n.id === note.id);
    if (idx >= 0) {
      all[idx] = note;
    } else {
      all.push(note);
    }
    setLocal(STORAGE_KEY_NOTES, all);

    const isCloudUser = Boolean(
      isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === note.userId && !note.userId.startsWith('guest_')
    );

    if (isCloudUser) {
      try {
        const path = `users/${note.userId}/companies/${note.companyId}/notes/${note.id}`;
        await setDoc(doc(db!, path), note);
        setSyncStatus({
          state: 'cloud_synced',
          lastSyncTime: new Date().toISOString()
        });
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        setSyncStatus({
          state: 'sync_failed',
          lastError: errMsg
        });
        handleFirestoreError(err, OperationType.WRITE, `users/${note.userId}/companies/${note.companyId}/notes/${note.id}`);
      }
    } else {
      setSyncStatus({ state: 'local_only' });
    }

    return note;
  },

  async deleteCompanyNote(userId: string, companyId: string, noteId: string): Promise<void> {
    const all = getLocal<CompanyNote>(STORAGE_KEY_NOTES);
    const filtered = all.filter(n => n.id !== noteId);
    setLocal(STORAGE_KEY_NOTES, filtered);

    if (isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === userId && !userId.startsWith('guest_')) {
      try {
        const path = `users/${userId}/companies/${companyId}/notes/${noteId}`;
        await deleteDoc(doc(db, path));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `users/${userId}/companies/${companyId}/notes/${noteId}`);
      }
    }
  },

  // PURGE ALL USER DATA (Firestore + Local)
  // Ensures every subcollection (entitlements, companies, tasks, notes) is queried and deleted before root
  async deleteUserData(userId: string): Promise<void> {
    if (!userId) return;

    // 1. Purge from Firestore first if authenticated cloud user
    if (isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === userId && !userId.startsWith('guest_')) {
      try {
        // A. Delete user entitlements subcollection
        try {
          const entitlementsSnap = await getDocs(collection(db, `users/${userId}/entitlements`));
          for (const entDoc of entitlementsSnap.docs) {
            await deleteDoc(doc(db, `users/${userId}/entitlements/${entDoc.id}`));
          }
        } catch (e) {
          console.warn('Entitlements purge query note:', e);
        }

        // B. Delete all companies and their subcollections
        const companiesSnap = await getDocs(collection(db, `users/${userId}/companies`));
        for (const compDoc of companiesSnap.docs) {
          const compId = compDoc.id;

          // Delete tasks subcollection
          const tasksSnap = await getDocs(collection(db, `users/${userId}/companies/${compId}/tasks`));
          for (const taskDoc of tasksSnap.docs) {
            await deleteDoc(doc(db, `users/${userId}/companies/${compId}/tasks/${taskDoc.id}`));
          }

          // Delete notes subcollection
          const notesSnap = await getDocs(collection(db, `users/${userId}/companies/${compId}/notes`));
          for (const noteDoc of notesSnap.docs) {
            await deleteDoc(doc(db, `users/${userId}/companies/${compId}/notes/${noteDoc.id}`));
          }

          // Delete company document
          await deleteDoc(doc(db, `users/${userId}/companies/${compId}`));
        }

        // C. Delete user profile document
        try {
          await deleteDoc(doc(db, `users/${userId}`));
        } catch (e) {
          console.warn('User profile doc delete note:', e);
        }
      } catch (err) {
        console.error('Failed to purge Firestore data for user:', userId, err);
        throw new Error('Cloud compliance records purge encountered an error. Account deletion aborted to protect data integrity.');
      }
    }

    // 2. Clear local storage records for this user
    const companies = getLocal<CompanyProfile>(STORAGE_KEY_COMPANIES).filter(c => c.userId !== userId);
    setLocal(STORAGE_KEY_COMPANIES, companies);

    const progress = getLocal<UserTaskProgress>(STORAGE_KEY_PROGRESS).filter(p => p.userId !== userId);
    setLocal(STORAGE_KEY_PROGRESS, progress);

    const notes = getLocal<CompanyNote>(STORAGE_KEY_NOTES).filter(n => n.userId !== userId);
    setLocal(STORAGE_KEY_NOTES, notes);
  },

  // DATA EXPORT (JSON download for account privacy)
  // Strict failure visibility: If ANY cloud read fails, do not claim complete or synchronized export!
  async exportUserData(userId: string) {
    const isCloudUser = Boolean(
      isFirebaseConfigured && db && auth?.currentUser && auth.currentUser.uid === userId && !userId.startsWith('guest_')
    );

    if (isCloudUser) {
      try {
        // Read user profile
        let userProfileData = null;
        try {
          const uSnap = await getDoc(doc(db!, `users/${userId}`));
          if (uSnap.exists()) {
            userProfileData = uSnap.data();
          }
        } catch (e: any) {
          throw new Error(`Failed to retrieve cloud user profile: ${e?.message || e}`);
        }

        // Read user entitlements
        const userEntitlements: any[] = [];
        try {
          const entSnap = await getDocs(collection(db!, `users/${userId}/entitlements`));
          entSnap.forEach(d => userEntitlements.push(d.data()));
        } catch (e: any) {
          throw new Error(`Failed to retrieve cloud entitlements: ${e?.message || e}`);
        }

        // Read all companies and subcollections
        const cloudCompanies: CompanyProfile[] = [];
        const cloudTasks: UserTaskProgress[] = [];
        const cloudNotes: CompanyNote[] = [];

        let companiesSnap;
        try {
          companiesSnap = await getDocs(collection(db!, `users/${userId}/companies`));
        } catch (e: any) {
          throw new Error(`Failed to retrieve cloud companies: ${e?.message || e}`);
        }

        for (const cDoc of companiesSnap.docs) {
          const comp = migrateCompanyProfile(cDoc.data());
          cloudCompanies.push(comp);

          try {
            const tasksSnap = await getDocs(collection(db!, `users/${userId}/companies/${comp.id}/tasks`));
            tasksSnap.forEach(d => cloudTasks.push(d.data() as UserTaskProgress));
          } catch (e: any) {
            throw new Error(`Failed to retrieve cloud task progress for company ${comp.id}: ${e?.message || e}`);
          }

          try {
            const notesSnap = await getDocs(collection(db!, `users/${userId}/companies/${comp.id}/notes`));
            notesSnap.forEach(d => cloudNotes.push(d.data() as CompanyNote));
          } catch (e: any) {
            throw new Error(`Failed to retrieve cloud notes for company ${comp.id}: ${e?.message || e}`);
          }
        }

        return {
          exportMode: 'cloud_synchronized' as const,
          isCloudSynchronized: true,
          exportStatus: 'complete' as const,
          exportedAt: new Date().toISOString(),
          userId,
          userProfile: userProfileData,
          entitlements: userEntitlements,
          companies: cloudCompanies,
          progress: cloudTasks,
          notes: cloudNotes,
          verification: {
            source: 'Firestore Cloud Storage',
            companiesCount: cloudCompanies.length,
            tasksCount: cloudTasks.length,
            notesCount: cloudNotes.length,
            entitlementsCount: userEntitlements.length
          }
        };
      } catch (err: any) {
        console.error('Cloud data export failed:', err);
        throw new Error(`Cloud Export Failed: ${err?.message || 'Could not retrieve all cloud compliance records from Firestore.'} Partial export was aborted.`);
      }
    }

    // Local-only / Guest mode export
    const localCompanies = (getLocal<CompanyProfile>(STORAGE_KEY_COMPANIES).filter(c => c.userId === userId || !userId || userId.startsWith('guest_'))).map(migrateCompanyProfile);
    const localProgress = getLocal<UserTaskProgress>(STORAGE_KEY_PROGRESS).filter(p => p.userId === userId || !userId || userId.startsWith('guest_'));
    const localNotes = getLocal<CompanyNote>(STORAGE_KEY_NOTES).filter(n => n.userId === userId || !userId || userId.startsWith('guest_'));

    return {
      exportMode: 'local_only' as const,
      isCloudSynchronized: false,
      exportStatus: 'complete' as const,
      exportedAt: new Date().toISOString(),
      userId,
      notice: 'Local Browser Storage Sandbox Export. No cloud records were queried.',
      companies: localCompanies,
      progress: localProgress,
      notes: localNotes,
      verification: {
        source: 'Local Browser Storage (Offline Sandbox)',
        companiesCount: localCompanies.length,
        tasksCount: localProgress.length,
        notesCount: localNotes.length
      }
    };
  }
};
