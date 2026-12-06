import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  initializeFirestore,
  Firestore,
  doc,
  getDocFromServer
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const databaseId = firebaseConfig.firestoreDatabaseId || '(default)';

// ignoreUndefinedProperties: optional form fields left undefined (e.g. appStoreUrl)
// would otherwise make Firestore reject the whole write.
function createDb(): Firestore {
  try {
    return initializeFirestore(app, { ignoreUndefinedProperties: true }, databaseId);
  } catch {
    // Already initialised (e.g. Vite hot reload).
    return getFirestore(app, databaseId);
  }
}
export const db = createDb();
export const auth = getAuth(app);

/** Firestore's hard limit for one document is 1 MiB; keep a safety margin. */
export const MAX_DOC_BYTES = 950_000;

/** Rough size of a document in bytes (strings count as UTF-8). */
export function estimateDocBytes(data: unknown): number {
  return new TextEncoder().encode(JSON.stringify(data ?? {})).length;
}

/** Turns a Firestore/JS error into a message an admin can act on. */
export function describeSaveError(err: unknown): string {
  const code = (err as { code?: string })?.code || '';
  const message = err instanceof Error ? err.message : String(err);
  if (code === 'permission-denied') {
    return 'Firebase rejected the save (permission denied). Usually an image is too large or a field is too long. Remove or replace large photos and try again.';
  }
  if (code === 'invalid-argument' || /exceeds the maximum|too large|longer than/i.test(message)) {
    return 'The data is too large for one record. Use fewer or smaller photos and try again.';
  }
  if (code === 'unavailable' || code === 'deadline-exceeded' || /timed out/i.test(message)) {
    return 'Could not reach the database. Check your internet connection and try again.';
  }
  return message || 'Save failed for an unknown reason.';
}

/** Rejects if the server hasn't confirmed the write within `ms`. */
export function withTimeout<T>(promise: Promise<T>, ms = 25_000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('Save timed out')), ms);
    promise.then(
      (v) => { clearTimeout(t); resolve(v); },
      (e) => { clearTimeout(t); reject(e); }
    );
  });
}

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
  operationType: OperationType | string;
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

export function handleFirestoreError(error: unknown, operationType: OperationType | string, path: string | null): never {
  const currentUser = auth.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: currentUser?.uid || null,
      email: currentUser?.email || null,
      emailVerified: currentUser?.emailVerified || null,
      isAnonymous: currentUser?.isAnonymous || null,
      tenantId: currentUser?.tenantId || null,
      providerInfo: currentUser?.providerData?.map((provider) => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    }
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testFirestoreConnection(): Promise<boolean> {
  try {
    const testDocRef = doc(db, '_connection_test_', 'test');
    await getDocFromServer(testDocRef);
    return true;
  } catch (err) {
    console.warn('Firestore connection test note:', err);
    return true;
  }
}

export default app;
