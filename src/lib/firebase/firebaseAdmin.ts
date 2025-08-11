import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';

// อ่านไฟล์ JSON โดยใช้ fs
const serviceAccountPath = path.join(process.cwd(), './firebase.json'); // ชี้ไปที่ root directory
const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: 'gs://myfile-signature.firebasestorage.app'
  });
}

const bucket = admin.storage().bucket();

export { bucket, serviceAccount };
