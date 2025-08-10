import { Pattern } from '@/types';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';

const patternsRef = collection(db, 'patterns');

export async function getPatterns(): Promise<Pattern[]> {
  const snapshot = await getDocs(patternsRef);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Pattern[];
}

export async function addPattern(
  type: 'knitting' | 'crochet',
  title: string,
  content: string,
  category: string,
  labels?: string[],
  imageUrl?: string,
  pdfUrl?: string,
  link?: string
) {
  await addDoc(patternsRef, {
    type,
    title,
    content,
    category,
    labels,
    imageUrl,
    pdfUrl,
    link,
    createdAt: Timestamp.now(),
  });
}

export async function deletePattern(id: string) {
  await deleteDoc(doc(db, 'patterns', id));
}

export async function updatePattern(
  id: string,
  data: Partial<Omit<Pattern, 'id' | 'createdAt'>>
) {
  await updateDoc(doc(db, 'patterns', id), data);
}
