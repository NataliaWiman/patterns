import { Category } from '@/types';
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

const categoriesRef = collection(db, 'categories');

export async function getCategories(): Promise<Category[]> {
  const snapshot = await getDocs(categoriesRef);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Category[];
}

export async function addCategory(
  name: string,
  slug: string,
  parentCategory: string | null
) {
  await addDoc(categoriesRef, {
    name,
    slug,
    parentCategory,
    createdAt: Timestamp.now(),
  });
}

export async function deleteCategory(id: string) {
  await deleteDoc(doc(db, 'categories', id));
}

export async function updateCategory(
  id: string,
  data: Partial<Omit<Category, 'id' | 'createdAt'>>
) {
  await updateDoc(doc(db, 'categories', id), data);
}
