'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import CategoryFilter from '@/components/category-filter'
import ProductCard from '@/components/product-card'
import { products } from '@/lib/products'
import { ChevronDown } from 'lucide-react'

export default function ShopContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category')

  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [sortBy, setSortBy] = useState('featured')
  const [showFilters, setShowFilters] = useState(true)

  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const categoryMatch = !selectedCategory || product.category === selectedCategory
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1]
      return categoryMatch && priceMatch
    })

    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'newest') {
      filtered.reverse()
    }

    return filtered
  }, [selectedCategory, priceRange, sortBy])

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Page Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-2">Shop</h1>
          <p className="text-muted-foreground">Discover our complete collection of luxury jewelry</p>
        </div>
      </section>

      {/* Shop Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className={`lg:w-64 ${!showFilters && 'hidden lg:block'}`}>
              <div className="bg-white rounded-lg p-6 sticky top-20 border border-border shadow-sm">
                <h2 className="text-lg font-bold text-primary mb-6">Filters</h2>

                {/* Category Filter Component */}
                <CategoryFilter selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />

                {/* Price Filter */}
                <div className="mb-8">
                  <h3 className="font-semibold text-primary mb-4">Price Range</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Min: ${priceRange[0]}</label>
                      <input
                        type="range"
                        min="0"
                        max="10000"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                        className="w-full accent-accent"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">Max: ${priceRange[1]}</label>
                      <input
                        type="range"
                        min="0"
                        max="10000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full accent-accent"
                      />
                    </div>
                  </div>
                </div>

                {/* Reset Filters */}
                <button
                  onClick={() => {
                    setSelectedCategory(null)
                    setPriceRange([0, 10000])
                  }}
                  className="w-full py-2 px-4 bg-muted text-primary rounded-lg hover:bg-accent/20 transition-colors text-sm font-medium"
                >
                  Reset Filters
                </button>
              </div>
            </div>

            {/* Products Section */}
            <div className="flex-1">
              {/* Top Bar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Showing <span className="font-semibold text-primary">{filteredProducts.length}</span> products
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  {/* Sort */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none px-4 py-2 bg-white border border-border rounded-lg text-primary text-sm font-medium pr-8 cursor-pointer hover:border-accent transition-colors"
                    >
                      <option value="featured">Featured</option>
                      <option value="newest">Newest</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>

                  {/* Toggle Filters */}
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden px-4 py-2 bg-muted text-primary rounded-lg hover:bg-accent/20 transition-colors text-sm font-medium"
                  >
                    {showFilters ? 'Hide Filters' : 'Show Filters'}
                  </button>
                </div>
              </div>

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-lg text-muted-foreground mb-4">No products found matching your filters</p>
                  <button
                    onClick={() => {
                      setSelectedCategory(null)
                      setPriceRange([0, 10000])
                    }}
                    className="px-6 py-2 bg-accent text-accent-foreground rounded-lg hover:shadow-lg transition-all"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
