import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore, doc, getDocFromServer } from 'firebase/firestore';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

let app: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;
let isConfigured = false;

// Check if Firebase config exists in window, env, or applet config
const safeEnv = (typeof import.meta !== 'undefined' && import.meta?.env)
  ? import.meta.env
  : ((typeof globalThis !== 'undefined' && (globalThis as any).process?.env) ? (globalThis as any).process.env : {}) as any;

const firebaseConfigEnv = {
  apiKey: safeEnv?.VITE_FIREBASE_API_KEY,
  authDomain: safeEnv?.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: safeEnv?.VITE_FIREBASE_PROJECT_ID,
  storageBucket: safeEnv?.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: safeEnv?.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: safeEnv?.VITE_FIREBASE_APP_ID,
  firestoreDatabaseId: safeEnv?.VITE_FIREBASE_DATABASE_ID || '(default)'
};

const isRealConfig =
  Boolean(firebaseConfigEnv.apiKey) &&
  firebaseConfigEnv.apiKey !== 'apiKey' &&
  !firebaseConfigEnv.apiKey.includes('placeholder') &&
  Boolean(firebaseConfigEnv.projectId) &&
  firebaseConfigEnv.projectId !== 'projectId';

try {
  if (isRealConfig) {
    if (!getApps().length) {
      app = initializeApp(firebaseConfigEnv);
    } else {
      app = getApps()[0];
    }
    dbInstance = getFirestore(app, firebaseConfigEnv.firestoreDatabaseId);
    authInstance = getAuth(app);
    isConfigured = true;

    // Test connection as instructed in SKILL.md
    getDocFromServer(doc(dbInstance, 'test', 'connection')).catch((err) => {
      if (err instanceof Error && err.message.includes('the client is offline')) {
        console.warn('Firebase client is offline. Checking fallback storage.');
      }
    });
  } else {
    console.info('Startup Saarthi running in zero-cost standalone MVP mode with instant offline & local persistence.');
  }
} catch (e) {
  console.warn('Firebase initialization note: Running in modular local/hybrid mode.', e);
}

export const db = dbInstance;
export const auth = authInstance;
export const isFirebaseConfigured = isConfigured;

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: authInstance?.currentUser?.uid || null,
      email: authInstance?.currentUser?.email || null,
      emailVerified: authInstance?.currentUser?.emailVerified || null,
      isAnonymous: authInstance?.currentUser?.isAnonymous || null,
      tenantId: authInstance?.currentUser?.tenantId || null,
      providerInfo: authInstance?.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
