import admin from "firebase-admin";
import fs from "fs";
import path from "path";

const credPath = process.env.FIREBASE_CREDENTIALS_PATH
  ? process.env.FIREBASE_CREDENTIALS_PATH
  : path.join(process.cwd(), "firebase-credentials.json");

if (!admin.apps.length) {
  if (!fs.existsSync(credPath)) {
    throw new Error(
      `Firebase credentials not found at ${credPath}. Set FIREBASE_CREDENTIALS_PATH or add firebase-credentials.json`
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const serviceAccount = require(credPath);

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export const db = admin.firestore();