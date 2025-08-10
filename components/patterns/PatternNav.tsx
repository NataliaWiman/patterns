'use client';

import { getCategories } from '@/lib/categories';
import { Category } from '@/types';
import { useEffect, useState } from 'react';
import Modal from '../Modal';
import AddCategory from './AddCategory';
import AddPattern from './AddPattern';

type PatternNavProps = {
  onRefresh: () => void;
};

const PatternNav = ({ onRefresh }: PatternNavProps) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [showAddPattern, setShowAddPattern] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    const allCategories = await getCategories();
    setCategories(allCategories);
  }

  return (
    <header className="flex items-center w-full">
      <div className="ml-auto">
        <button onClick={() => setShowAddPattern(true)}>Add Pattern</button>
        <button onClick={() => setShowAddCategory(true)}>Add Category</button>
      </div>
      {showAddPattern && (
        <Modal title="New Pattern" onClose={() => setShowAddPattern(false)}>
          <AddPattern onRefresh={onRefresh} categories={categories} />
        </Modal>
      )}
      {showAddCategory && (
        <Modal title="New Category" onClose={() => setShowAddCategory(false)}>
          <AddCategory onRefresh={onRefresh} categories={categories} />
        </Modal>
      )}
    </header>
  );
};

export default PatternNav;
