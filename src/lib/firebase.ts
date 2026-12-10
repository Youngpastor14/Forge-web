import { initializeApp } from 'firebase/app'
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore'
import firebaseConfig from '../../firebase-applet-config.json'

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId)

// Startup connection check catching offline/misconfigured Firestore early
let connectionTested = false

export async function testConnection(): Promise<void> {
  if (connectionTested) return
  connectionTested = true
  try {
    await getDocFromServer(doc(db, 'test', 'connection'))
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Firestore connection failed: client appears offline. Verify Firebase configuration.')
    }
  }
}

void testConnection()
