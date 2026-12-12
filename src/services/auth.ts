import { UserProfile } from '../types';
import { auth, isFirebaseConfigured } from './firebase';
import { dbService } from './db';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as fbSignOut,
  deleteUser as fbDeleteUser,
  updateProfile
} from 'firebase/auth';

const STORAGE_KEY_USER = 'startup_saarthi_user_session';
type AuthListener = (user: UserProfile | null) => void;
const listeners: Set<AuthListener> = new Set();

const memoryStore = new Map<string, string>();

const safeStorage = {
  getItem(key: string): string | null {
    try {
      if (typeof localStorage !== 'undefined') {
        return localStorage.getItem(key);
      }
    } catch (_) {}
    return memoryStore.get(key) || null;
  },
  setItem(key: string, value: string): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, value);
        return;
      }
    } catch (_) {}
    memoryStore.set(key, value);
  },
  removeItem(key: string): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(key);
        return;
      }
    } catch (_) {}
    memoryStore.delete(key);
  }
};

let currentUser: UserProfile | null = loadInitialUser();

function loadInitialUser(): UserProfile | null {
  try {
    const raw = safeStorage.getItem(STORAGE_KEY_USER);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed reading user session', e);
  }
  return null;
}

function saveUserSession(user: UserProfile | null) {
  currentUser = user;
  if (user) {
    safeStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
  } else {
    safeStorage.removeItem(STORAGE_KEY_USER);
  }
  listeners.forEach(fn => fn(currentUser));
}

// Subscribe to Firebase Auth if enabled
if (isFirebaseConfigured && auth) {
  auth.onAuthStateChanged((fbUser) => {
    if (fbUser) {
      const profile: UserProfile = {
        uid: fbUser.uid,
        email: fbUser.email || 'founder@startupsaarthi.in',
        displayName: fbUser.displayName || 'Founder',
        plan: currentUser?.plan || 'free',
        isGuest: false,
        createdAt: currentUser?.createdAt || new Date().toISOString()
      };
      saveUserSession(profile);
    }
  });
}

export const authService = {
  getCurrentUser(): UserProfile | null {
    return currentUser;
  },

  subscribe(listener: AuthListener): () => void {
    listeners.add(listener);
    listener(currentUser);
    return () => listeners.delete(listener);
  },

  async loginWithEmail(email: string, pass: string): Promise<UserProfile> {
    if (isFirebaseConfigured && auth) {
      const cred = await signInWithEmailAndPassword(auth, email, pass);
      const user: UserProfile = {
        uid: cred.user.uid,
        email: cred.user.email || email,
        displayName: cred.user.displayName || email.split('@')[0],
        plan: 'free',
        isGuest: false,
        createdAt: new Date().toISOString()
      };
      saveUserSession(user);
      return user;
    } else {
      // Local fallback for offline/preview mode
      const user: UserProfile = {
        uid: 'usr_' + Math.random().toString(36).substring(2, 9),
        email,
        displayName: email.split('@')[0],
        plan: 'free',
        isGuest: false,
        createdAt: new Date().toISOString()
      };
      saveUserSession(user);
      return user;
    }
  },

  async registerWithEmail(email: string, pass: string, displayName: string): Promise<UserProfile> {
    if (isFirebaseConfigured && auth) {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      if (cred.user) {
        await updateProfile(cred.user, { displayName });
      }
      const user: UserProfile = {
        uid: cred.user.uid,
        email: cred.user.email || email,
        displayName: displayName || email.split('@')[0],
        plan: 'free',
        isGuest: false,
        createdAt: new Date().toISOString()
      };
      saveUserSession(user);
      return user;
    } else {
      const user: UserProfile = {
        uid: 'usr_' + Math.random().toString(36).substring(2, 9),
        email,
        displayName: displayName || email.split('@')[0],
        plan: 'free',
        isGuest: false,
        createdAt: new Date().toISOString()
      };
      saveUserSession(user);
      return user;
    }
  },

  async loginWithGoogle(): Promise<UserProfile> {
    if (isFirebaseConfigured && auth) {
      const provider = new GoogleAuthProvider();
      const cred = await signInWithPopup(auth, provider);
      const user: UserProfile = {
        uid: cred.user.uid,
        email: cred.user.email || 'founder@gmail.com',
        displayName: cred.user.displayName || 'Google Founder',
        plan: 'free',
        isGuest: false,
        createdAt: new Date().toISOString()
      };
      saveUserSession(user);
      return user;
    } else {
      // Seamless preview sign in
      const user: UserProfile = {
        uid: 'usr_g_' + Math.random().toString(36).substring(2, 9),
        email: 'founder@google.com',
        displayName: 'Google Founder Demo',
        plan: 'free',
        isGuest: false,
        createdAt: new Date().toISOString()
      };
      saveUserSession(user);
      return user;
    }
  },

  continueAsGuest(displayName: string = 'Explorer'): UserProfile {
    const guestUser: UserProfile = {
      uid: 'guest_' + Math.random().toString(36).substring(2, 9),
      email: 'guest@preview.startupsaarthi.in',
      displayName,
      plan: 'free',
      isGuest: true,
      createdAt: new Date().toISOString()
    };
    saveUserSession(guestUser);
    return guestUser;
  },

  async updateUserPlan(plan: 'free' | 'pro'): Promise<void> {
    if (currentUser) {
      const updated = { ...currentUser, plan };
      saveUserSession(updated);
    }
  },

  async signOut(): Promise<void> {
    if (isFirebaseConfigured && auth) {
      await fbSignOut(auth).catch(() => {});
    }
    saveUserSession(null);
  },

  async deleteAccount(): Promise<void> {
    if (!currentUser) return;
    const uid = currentUser.uid;

    // Step 1: Safely delete Firestore records and subcollections first
    await dbService.deleteUserData(uid);

    // Step 2: Delete Firebase Auth user if authenticated
    if (isFirebaseConfigured && auth && auth.currentUser) {
      try {
        await fbDeleteUser(auth.currentUser);
      } catch (err: any) {
        console.error('Firebase Auth delete user failed:', err);
        if (err?.code === 'auth/requires-recent-login' || err?.message?.includes('requires-recent-login')) {
          throw new Error('For security, account deletion requires a recent sign-in. Please sign out, log in again, and retry account deletion.');
        }
        throw new Error(err?.message || 'Authentication user deletion failed. Re-authentication may be required.');
      }
    }

    // Step 3: Clear session only after successful deletion
    saveUserSession(null);
  }
};
