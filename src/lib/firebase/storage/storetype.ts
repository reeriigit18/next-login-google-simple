// /lib/firebase/storage.ts

import { getStorage, ref, uploadBytes, deleteObject } from 'firebase/storage';
import { firebaseApp } from '../firebase';
import { bucket } from '../firebaseAdmin';
// ลบโลโก้เก่าจาก Firebase
export const deleteLogoFromStorage = async (filename: string,path:string) => {
  const storage = getStorage(firebaseApp);
  const fileRef = ref(storage, `${path}/${filename}`);
  try {
    await deleteObject(fileRef);
  } catch (err) {
    console.warn('⚠️ ลบโลโก้เก่าไม่สำเร็จ:', err);
  }
};

// อัปโหลดโลโก้ใหม่และคืนชื่อไฟล์
export const uploadLogoToStorage = async (file: File,path:string): Promise<string> => {
  const buffer = Buffer.from(await file.arrayBuffer());
  const filename = `${Date.now()}-${file.name}`;
  const storage = getStorage(firebaseApp);
  const fileRef = ref(storage, `${path}/${filename}`);
  await uploadBytes(fileRef, buffer);
  return filename;
};


// /lib/firebase/fileReader.ts

// ตรวจสอบและดาวน์โหลดไฟล์จาก Firebase Storage
export const getLogoFromFirebase = async (logoName: string,path:string): Promise<Buffer | null> => {
  try {
    const file = bucket.file(`${path}/${logoName}`);
    const [exists] = await file.exists();
    if (!exists) return null;

    const [contents] = await file.download();
    return contents;
  } catch (error) {
    console.error('❌ Error downloading file:', error);
    throw new Error('Download failed');
  }
};
