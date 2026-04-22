'use client'

import { products } from '@/lib/products'

const CATEGORIES = ['Rings', 'Necklaces', 'Earrings', 'Bracelets']

interface CategoryFilterProps {
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
}

export default function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="mb-8 pb-8 border-b border-border">
      <h3 className="font-bold text-lg text-primary mb-6 uppercase tracking-wide">Categories</h3>
      <div className="space-y-2">
        {/* All Categories Button */}
        <button
          onClick={() => onSelectCategory(null)}
          className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center group ${
            !selectedCategory
              ? 'bg-accent text-accent-foreground font-bold shadow-md'
              : 'text-primary hover:bg-muted/60'
          }`}
        >
          <span className="text-base">All Categories</span>
          <span className={`text-sm px-3 py-1 rounded-full font-semibold ${
            !selectedCategory
              ? 'bg-accent-foreground/20'
              : 'bg-muted text-muted-foreground'
          }`}>
            {products.length}
          </span>
        </button>

        {/* Category Buttons */}
        {CATEGORIES.map((category) => {
          const categoryCount = products.filter(p => p.category === category).length
          const isSelected = selectedCategory === category

          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center group ${
                isSelected
                  ? 'bg-accent text-accent-foreground font-bold shadow-md'
                  : 'text-primary hover:bg-muted/60'
              }`}
            >
              <span className="text-base group-hover:translate-x-1 transition-transform">
                {category}
              </span>
              <span className={`text-sm px-3 py-1 rounded-full font-semibold ${
                isSelected
                  ? 'bg-accent-foreground/20'
                  : 'bg-muted text-muted-foreground group-hover:bg-muted/80'
              }`}>
                {categoryCount}
              </span>
            </button>
          )
        })}
      </div>

      {/* Category Description */}
      {selectedCategory && (
        <div className="mt-6 p-4 bg-accent/10 border border-accent/30 rounded-lg">
          <p className="text-sm text-primary">
            <span className="font-semibold">{selectedCategory}</span>
            <br />
            <span className="text-muted-foreground">
              {products.filter(p => p.category === selectedCategory).length} items available
            </span>
          </p>
        </div>
      )}
    </div>
  )
}
