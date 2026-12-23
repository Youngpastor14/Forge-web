import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db, isFirebaseConfigured } from '@/lib/firebase'
import type { AuthorRole, InsightAuthorRecord } from '@/types/content'

// Bootstrapped founder emails synchronized with firestore.rules.
// Role lookups still always resolve via authors/{uid} for editors and contributors.
const FOUNDER_EMAILS = ['adegbamijoseph68@gmail.com', 'ayobamiegbewole5@gmail.com']

export interface InsightAuthContextValue {
  user: User | null
  authReady: boolean
  authorProfile: InsightAuthorRecord | null
  role: AuthorRole | null
  isFounder: boolean
  isEditorOrFounder: boolean
  signIn: (email: string, password: string) => Promise<void>
  resetPassword: (email: string) => Promise<void>
  sendVerificationEmail: () => Promise<void>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const InsightAuthContext = createContext<InsightAuthContextValue>({
  user: null,
  authReady: true,
  authorProfile: null,
  role: null,
  isFounder: false,
  isEditorOrFounder: false,
  signIn: async () => {
    throw new Error('Firebase Auth is not configured in this environment.')
  },
  resetPassword: async () => {
    throw new Error('Firebase Auth is not configured in this environment.')
  },
  sendVerificationEmail: async () => {
    throw new Error('Firebase Auth is not configured in this environment.')
  },
  signOut: async () => {},
  refreshProfile: async () => {},
})

function mapAuthorProfile(uid: string, data: Record<string, unknown>): InsightAuthorRecord {
  const rawRole = data.role
  const role: AuthorRole =
    rawRole === 'founder' || rawRole === 'editor' || rawRole === 'contributor'
      ? rawRole
      : 'contributor'
  const socialsObj =
    data.socials && typeof data.socials === 'object'
      ? (data.socials as Record<string, unknown>)
      : {}

  return {
    uid,
    slug: typeof data.slug === 'string' && data.slug ? data.slug : uid,
    name: typeof data.name === 'string' && data.name ? data.name : 'Fortex Contributor',
    title: typeof data.title === 'string' ? data.title : 'Contributor, Fortex Insight',
    bio: typeof data.bio === 'string' ? data.bio : '',
    role,
    photoUrl: typeof data.photoUrl === 'string' ? data.photoUrl : '',
    socials: {
      linkedin: typeof socialsObj.linkedin === 'string' ? socialsObj.linkedin : undefined,
      twitter: typeof socialsObj.twitter === 'string' ? socialsObj.twitter : undefined,
      website: typeof socialsObj.website === 'string' ? socialsObj.website : undefined,
    },
  }
}

export function InsightAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured || !auth)
  const [authorProfile, setAuthorProfile] = useState<InsightAuthorRecord | null>(null)

  const fetchAuthorProfile = useCallback(async (firebaseUser: User | null) => {
    if (!firebaseUser || !db) {
      setAuthorProfile(null)
      return
    }
    try {
      const snap = await getDoc(doc(db, 'authors', firebaseUser.uid))
      if (snap.exists()) {
        setAuthorProfile(mapAuthorProfile(firebaseUser.uid, snap.data() as Record<string, unknown>))
      } else {
        setAuthorProfile(null)
      }
    } catch {
      setAuthorProfile(null)
    }
  }, [])

  useEffect(() => {
    if (!auth) {
      setAuthReady(true)
      return
    }
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      if (nextUser && !nextUser.emailVerified) {
        try {
          await nextUser.reload()
          if (nextUser.emailVerified) {
            await nextUser.getIdToken(true)
          }
        } catch {
          // Ignore transient network errors when checking verification status
        }
      }
      setUser(nextUser ? auth?.currentUser ?? nextUser : null)
      await fetchAuthorProfile(nextUser)
      setAuthReady(true)
    })
    return unsub
  }, [fetchAuthorProfile])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!auth) {
      throw new Error('Firebase Auth is not configured in this environment.')
    }
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password)
    if (cred.user && !cred.user.emailVerified) {
      try {
        await cred.user.reload()
        await cred.user.getIdToken(true)
      } catch {
        // Proceed with normal session if refresh fails
      }
    }
  }, [])

  const resetPassword = useCallback(async (email: string) => {
    if (!auth) {
      throw new Error('Firebase Auth is not configured in this environment.')
    }
    await sendPasswordResetEmail(auth, email.trim())
  }, [])

  const sendVerificationEmail = useCallback(async () => {
    if (!auth?.currentUser) {
      throw new Error('Sign in first to verify your email address.')
    }
    await sendEmailVerification(auth.currentUser)
  }, [])

  const signOut = useCallback(async () => {
    if (!auth) return
    await firebaseSignOut(auth)
  }, [])

  const refreshProfile = useCallback(async () => {
    await fetchAuthorProfile(user)
  }, [fetchAuthorProfile, user])

  const value = useMemo<InsightAuthContextValue>(() => {
    const emailLower = user?.email?.toLowerCase() ?? ''
    const isVerifiedFounderEmail =
      Boolean(emailLower) &&
      FOUNDER_EMAILS.includes(emailLower) &&
      Boolean(user?.emailVerified)

    const resolvedRole: AuthorRole | null =
      isVerifiedFounderEmail || authorProfile?.role === 'founder'
        ? 'founder'
        : authorProfile?.role ?? (user ? 'contributor' : null)

    const isFounder = resolvedRole === 'founder'
    const isEditorOrFounder = resolvedRole === 'founder' || resolvedRole === 'editor'

    return {
      user,
      authReady,
      authorProfile,
      role: resolvedRole,
      isFounder,
      isEditorOrFounder,
      signIn,
      resetPassword,
      sendVerificationEmail,
      signOut,
      refreshProfile,
    }
  }, [
    user,
    authReady,
    authorProfile,
    signIn,
    resetPassword,
    sendVerificationEmail,
    signOut,
    refreshProfile,
  ])

  return (
    <InsightAuthContext.Provider value={value}>
      {children}
    </InsightAuthContext.Provider>
  )
}

export function useInsightAuth(): InsightAuthContextValue {
  return useContext(InsightAuthContext)
}
