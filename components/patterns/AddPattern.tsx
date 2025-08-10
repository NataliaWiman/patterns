'use client';

import { addPattern } from '@/lib/patterns';
import { Category } from '@/types';
import { useState } from 'react';
import AddCategory from './AddCategory';

type AddPatternProps = {
  categories: Category[];
  onRefresh: () => void;
};

const AddPattern = ({ onRefresh, categories }: AddPatternProps) => {
  const [showAddNewCategory, setShowAddNewCategory] = useState(false);
  const [type, setType] = useState<'knitting' | 'crochet'>('crochet');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [labels, setLabels] = useState([]);
  const [imageUrl, setImageUrl] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [link, setLink] = useState('');

  const clearForm = () => {
    setType('crochet');
    setTitle('');
    setContent('');
    setCategory('');
    setLabels([]);
    setImageUrl('');
    setPdfUrl('');
    setLink('');
  };

  async function handleAdd() {
    if (!title || !category) return;
    await addPattern(
      type,
      title,
      content,
      category,
      labels,
      imageUrl,
      pdfUrl,
      link
    );
    clearForm();
    onRefresh();
  }

  return (
    <div>
      <div className="space-y-2">
        <ul className="flex gap-2">
          <li className="">
            <input
              id="crochet"
              type="radio"
              value="crochet"
              name="pattern-type"
              checked={type === 'crochet'}
              onChange={(e) =>
                setType(e.target.value as 'crochet' | 'knitting')
              }
            />
            <label htmlFor="crochet">Crochet</label>
          </li>
          <li>
            <input
              id="knitting"
              type="radio"
              value="knitting"
              name="pattern-type"
              checked={type === 'knitting'}
              onChange={(e) =>
                setType(e.target.value as 'crochet' | 'knitting')
              }
            />
            <label htmlFor="knitting">Knitting</label>
          </li>
        </ul>
        <div className="flex gap-2">
          <div className="flex-1">
            <label htmlFor="category">Category</label>
            <select name="category" id="category" className="form-field">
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
          <button
            onClick={() => setShowAddNewCategory(!showAddNewCategory)}
            className="button mt-auto"
          >
            {showAddNewCategory ? 'Cancel' : 'New Category'}
          </button>
        </div>
        {showAddNewCategory && (
          <AddCategory categories={categories} onRefresh={onRefresh} />
        )}
        {/* <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select Category</option>
          <option value="sweaters">Sweaters/Pullovers</option>
          <optgroup label="Cardigans">
            <option value="cardigans/basic">Basic Cardigans</option>
            <option value="cardigans/wraps">Wrap Cardigans</option>
          </optgroup>
          <optgroup label="Vests">
            <option value="vests/open">Open Vests</option>
            <option value="vests/slipovers">Slipover Vests</option>
          </optgroup>
          <option value="tops">Tops/T-Shirts</option>
          <option value="skirts">Skirts & Dresses</option>
          <option value="pants">Pants & Shorts</option>
          <optgroup label="Accessories">
            <option value="accessories/bags">Bags</option>
            <option value="accessories/hats">Hats, headbands, etc.</option>
            <option value="accessories/scarves">Scarves</option>
            <option value="accessories/neck-warmers">Neck Warmers</option>
            <option value="accessories/shawls">Shawls</option>
            <option value="accessories/golves-mittens">Gloves & Mittens</option>
            <option value="accessories/collars">Collars & Jewellery</option>
            <option value="accessories/other">Other</option>
          </optgroup>
          <option value="socks">Socks & Slippers</option>
        </select> */}

        <div className="flex flex-col gap-3">
          <div>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              placeholder="Pattern name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-field"
            />
          </div>
          <div>
            <label htmlFor="content">Description</label>
            <textarea
              id="content"
              placeholder="Notes about Pattern..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="form-field"
            />
          </div>
          <div>
            <label htmlFor="link">Link</label>
            <input
              id="link"
              type="text"
              placeholder="Link to Pattern"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="form-field"
            />
          </div>
          <div>
            <label htmlFor="imageUrl">Image URL</label>
            <input
              id="imageUrl"
              type="text"
              placeholder="http://..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="form-field"
            />
          </div>
          <div>
            <label htmlFor="pdfUrl">PDF URL</label>
            <input
              id="pdfUrl"
              type="text"
              placeholder="http://..."
              value={pdfUrl}
              onChange={(e) => setPdfUrl(e.target.value)}
              className="form-field"
            />
          </div>
        </div>
        <footer className="flex">
          <button
            onClick={handleAdd}
            className="ml-auto px-4 py-2 bg-blue-500 text-white rounded"
          >
            Add Pattern
          </button>
        </footer>
      </div>
    </div>
  );
};

export default AddPattern;
