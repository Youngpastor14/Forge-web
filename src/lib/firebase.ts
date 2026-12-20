import { initializeApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { doc, getDocFromServer, getFirestore, type Firestore } from 'firebase/firestore'
import { getStorage, type FirebaseStorage } from 'firebase/storage'

interface AppletFirebaseConfig extends FirebaseOptions {
  firestoreDatabaseId?: string
}

// Optional eager glob keeps builds working on GitHub/Vercel when firebase-applet-config.json
// is gitignored, while seamlessly loading local AI Studio config when present on disk.
const localConfigModules = import.meta.glob<{ default?: AppletFirebaseConfig }>(
  '../../firebase-applet-config.json',
  { eager: true }
)

function resolveFirebaseConfig(): AppletFirebaseConfig | null {
  const localModule = Object.values(localConfigModules)[0]
  const fileConfig =
    localModule?.default ?? (localModule as unknown as AppletFirebaseConfig | undefined)

  const envApiKey = import.meta.env.VITE_FIREBASE_API_KEY?.trim()
  const envProjectId = import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim()
  const envAppId = import.meta.env.VITE_FIREBASE_APP_ID?.trim()
  const envAuthDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim()
  const envStorageBucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim()
  const envMessagingSenderId = import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim()
  const envDatabaseId = import.meta.env.VITE_FIREBASE_FIRESTORE_DATABASE_ID?.trim()

  const apiKey = envApiKey || fileConfig?.apiKey
  const projectId = envProjectId || fileConfig?.projectId
  const appId = envAppId || fileConfig?.appId

  if (!apiKey || !projectId || !appId) {
    return null
  }

  return {
    apiKey,
    authDomain: envAuthDomain || fileConfig?.authDomain,
    projectId,
    storageBucket: envStorageBucket || fileConfig?.storageBucket,
    messagingSenderId: envMessagingSenderId || fileConfig?.messagingSenderId,
    appId,
    firestoreDatabaseId: envDatabaseId || fileConfig?.firestoreDatabaseId,
  }
}

const resolvedConfig = resolveFirebaseConfig()

export const isFirebaseConfigured = Boolean(resolvedConfig)
export const hasFirebaseStorageConfig = Boolean(resolvedConfig?.storageBucket)

let appInstance: FirebaseApp | null = null
let dbInstance: Firestore | null = null
let authInstance: Auth | null = null
let storageInstance: FirebaseStorage | null = null

if (resolvedConfig) {
  appInstance = initializeApp(resolvedConfig)
  dbInstance = resolvedConfig.firestoreDatabaseId
    ? getFirestore(appInstance, resolvedConfig.firestoreDatabaseId)
    : getFirestore(appInstance)
  authInstance = getAuth(appInstance)
  if (resolvedConfig.storageBucket) {
    storageInstance = getStorage(appInstance)
  }
}

export const firebaseApp: FirebaseApp | null = appInstance
export const db: Firestore | null = dbInstance
export const auth: Auth | null = authInstance
export const storage: FirebaseStorage | null = storageInstance

// Startup connection check catching offline/misconfigured Firestore early
let connectionTested = false

export async function testConnection(): Promise<void> {
  if (connectionTested || !dbInstance) return
  connectionTested = true
  try {
    await getDocFromServer(doc(dbInstance, 'test', 'connection'))
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Firestore connection failed: client appears offline. Verify Firebase configuration.')
    }
  }
}

void testConnection()
