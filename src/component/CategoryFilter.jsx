import React from "react";

export default function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  return (
    <div className="flex gap-3 justify-center mb-8">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={`px-4 py-2 rounded-full border transition-colors ${
            selectedCategory === cat
              ? "bg-sky-500 text-white"
              : "bg-white text-sky-500 hover:bg-sky-100"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
