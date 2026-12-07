import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut as firebaseSignOut,
  User,
} from 'firebase/auth';
import { apiUrl, isNativeCapacitor, safeFetchJson } from '../lib/api';
import { auth, googleAuthProvider } from '../lib/firebase';
import { SubscriptionStatus, UserProfile } from '../types/holdfirm';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  subscriptionStatus: SubscriptionStatus;
  loading: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  getIdToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  const fetchProfile = useCallback(async (firebaseUser: User | null) => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }

    if (!firebaseUser) {
      setProfile(null);
      return;
    }

    try {
      const token = await firebaseUser.getIdToken();
      const result = await safeFetchJson<UserProfile>(apiUrl('/api/profile'), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (result.ok && result.data) {
        setProfile(result.data);
        setAuthError(null);
        return;
      }

      if (result.warmingUp || result.status === 0) {
        retryTimerRef.current = window.setTimeout(() => {
          if (auth.currentUser?.uid === firebaseUser.uid) {
            void fetchProfile(auth.currentUser);
          }
        }, 4000);
        return;
      }

      setAuthError(result.error || 'Could not load account profile.');
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Could not load profile.'
      );
    }
  }, []);

  useEffect(() => {
    void getRedirectResult(auth)
      .then(async (cred) => {
        if (cred?.user) {
          setUser(cred.user);
          await fetchProfile(cred.user);
        }
      })
      .catch((error) => {
        console.warn('Redirect sign-in note:', error);
      });

    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      await fetchProfile(nextUser);
      setLoading(false);
    });
    return () => {
      unsubscribe();
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, [fetchProfile]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleAuthProvider);
      await fetchProfile(cred.user);
    } catch (error) {
      const code = (error as { code?: string })?.code ?? '';
      if (
        isNativeCapacitor() &&
        (code === 'auth/popup-blocked' ||
          code === 'auth/operation-not-supported-in-this-environment')
      ) {
        try {
          await signInWithRedirect(auth, googleAuthProvider);
          return;
        } catch (redirectError) {
          console.error('Redirect sign-in failed:', redirectError);
        }
      }
      console.error('Google sign-in failed:', error);
      setAuthError('Sign-in was cancelled or could not complete.');
    }
  }, [fetchProfile]);

  const signOut = useCallback(async () => {
    setAuthError(null);
    await firebaseSignOut(auth);
    setProfile(null);
  }, []);

  const deleteAccount = useCallback(async () => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('You must be signed in to delete your account.');
    }
    const token = await currentUser.getIdToken();
    const result = await safeFetchJson<{ deleted?: boolean; error?: string }>(
      apiUrl('/api/account'),
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
      1
    );
    if (!result.ok) {
      throw new Error(result.error || 'Could not delete account.');
    }
    await firebaseSignOut(auth).catch(() => undefined);
    setProfile(null);
    setUser(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    await fetchProfile(auth.currentUser);
  }, [fetchProfile]);

  const getIdToken = useCallback(async () => {
    if (!auth.currentUser) return null;
    return auth.currentUser.getIdToken();
  }, []);

  const subscriptionStatus: SubscriptionStatus =
    profile?.subscription_status === 'premium' ? 'premium' : 'free';

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        subscriptionStatus,
        loading,
        authError,
        signInWithGoogle,
        signOut,
        deleteAccount,
        refreshProfile,
        getIdToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
