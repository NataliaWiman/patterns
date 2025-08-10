'use client';

import { addCategory } from '@/lib/categories';
import { sluggify } from '@/lib/sluggify';
import { Category } from '@/types';
import { useState } from 'react';

type AddCategoryProps = {
  categories: Category[];
  onRefresh: () => void;
};

const AddCategory = ({ onRefresh, categories }: AddCategoryProps) => {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [parentCat, setParentCat] = useState('');

  async function handleAdd() {
    if (!name) return;
    await addCategory(name, slug, parentCat);
    setName('');
    setSlug('');
    setParentCat('');

    onRefresh();
  }

  return (
    <div className="flex flex-col">
      <div className="flex gap-2">
        <div className="w-1/2">
          <label htmlFor="category-name">Category Name</label>
          <input
            id="category-name"
            type="text"
            placeholder="ex: Cardigans"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSlug(sluggify(e.target.value));
            }}
            className="form-field"
          />
        </div>

        <div className="flex-1">
          <label htmlFor="category-parent">Parent category (optional)</label>
          <select
            name="category-parent"
            id="category-parent"
            className="form-field"
          >
            <option value="" disabled>
              Select Category
            </option>
            {categories.map(
              (cat) =>
                cat && (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                )
            )}
          </select>
        </div>
        <button onClick={handleAdd} className="button mt-auto">
          Add
        </button>
      </div>
    </div>
  );
};

export default AddCategory;
