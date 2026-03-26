// firebase.ts — initialises Firebase Admin SDK (Firestore + Auth)

import * as admin from 'firebase-admin'
import * as dotenv from 'dotenv'

dotenv.config()

// Initialise once (Cloud Run re-uses the same process between requests)
if (!admin.apps.length) {
  admin.initializeApp({
    credential: process.env.GOOGLE_APPLICATION_CREDENTIALS
      ? admin.credential.cert(process.env.GOOGLE_APPLICATION_CREDENTIALS)
      : admin.credential.applicationDefault(),   // uses GCP service account automatically on Cloud Run
    projectId: process.env.FIREBASE_PROJECT_ID,
  })
}

export const auth      = admin.auth()
export const firestore = admin.firestore()

// Firestore collection references — one place to manage collection names
export const collections = {
  users:    firestore.collection('users'),
  workouts: firestore.collection('workouts'),
} as const
