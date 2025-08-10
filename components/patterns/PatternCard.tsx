'use client';

import { deletePattern, updatePattern } from '@/lib/patterns';
import { Pattern } from '@/types';
import { useState } from 'react';

type PatternCardProps = {
  pattern: Pattern;
  onRefresh: () => void;
};

const PatternCard = ({ pattern, onRefresh }: PatternCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(pattern.title);
  const [editedContent, setEditedContent] = useState(pattern.content);

  async function handleDelete() {
    await deletePattern(pattern.id);
    onRefresh();
  }

  async function handleUpdate() {
    await updatePattern(pattern.id, {
      title: editedTitle,
      content: editedContent,
    });
    setIsEditing(false);
    onRefresh();
  }

  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm">
      <div className="w-full h-[20vw]">
        {pattern.imageUrl && (
          <img
            src={pattern.imageUrl}
            width="0"
            height="0"
            alt={pattern.title}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="p-5">
        {isEditing ? (
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="border p-1 w-full mb-2"
          />
        ) : (
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
            {pattern.title}
          </h5>
        )}
        {isEditing ? (
          <textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            className="border p-1 w-full mb-2"
          />
        ) : (
          <p className="mb-3 font-normal text-gray-700">{pattern.content}</p>
        )}
        <a
          href="#"
          className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300"
        >
          Read more
        </a>
        {isEditing ? (
          <div className="space-x-2">
            <button
              onClick={handleUpdate}
              className="bg-green-500 text-white px-2 py-1 rounded"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="text-sm text-gray-500"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex gap-4 mt-2">
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-500 text-sm"
            >
              Edit
            </button>
            <button onClick={handleDelete} className="text-red-500 text-sm">
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatternCard;
