import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';
import 'dotenv/config';

const firebasePath = process.env.FIREBASE_CONFIG;

if (!firebasePath) {
  throw new Error('FIREBASE_CONFIG no está definida en el entorno');
}

const fullPath = path.resolve(firebasePath);
const serviceAccount = JSON.parse(fs.readFileSync(fullPath, 'utf8'));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
});

export const db = admin.firestore();
