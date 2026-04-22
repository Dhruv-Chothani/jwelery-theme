'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { products } from '@/lib/products'
import { useCart } from '@/hooks/use-cart'
import { ChevronLeft, Heart, Share2, ShoppingCart } from 'lucide-react'
import { useParams } from 'next/navigation'

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const product = products.find((p) => p.id === productId)
  const { addItem } = useCart()

  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || 'One Size')
  const [selectedMaterial, setSelectedMaterial] = useState(product?.material[0] || '')
  const [isFavorite, setIsFavorite] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-primary mb-4">Product not found</h1>
            <Link href="/shop" className="text-accent hover:underline">
              Back to shop
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      size: selectedSize,
      metal: selectedMaterial,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Breadcrumb */}
      <div className="px-4 sm:px-6 lg:px-8 py-4 max-w-7xl mx-auto">
        <Link
          href="/shop"
          className="flex items-center gap-2 text-accent hover:text-primary transition-colors w-fit"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Shop
        </Link>
      </div>

      {/* Product Section */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="flex items-center justify-center">
            <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-muted">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white hover:bg-white/90 transition-all shadow-md"
              >
                <Heart
                  className={`w-6 h-6 transition-colors ${
                    isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <p className="text-sm text-muted-foreground font-semibold tracking-wide uppercase mb-3">
                {product.category}
              </p>
              <h1 className="text-4xl font-bold text-primary mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-lg ${
                        i < Math.floor(product.rating)
                          ? 'text-accent'
                          : 'text-muted'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} out of 5 ({Math.floor(Math.random() * 300) + 50} reviews)
                </span>
              </div>

              {/* Price */}
              <p className="text-3xl font-bold text-primary">
                ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">About This Piece</h3>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Materials */}
            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">Materials</h3>
              <div className="flex flex-wrap gap-2">
                {product.material.map((mat) => (
                  <button
                    key={mat}
                    onClick={() => setSelectedMaterial(mat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedMaterial === mat
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-primary hover:bg-accent/20'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            {product.sizes[0] !== 'One Size' && (
              <div>
                <h3 className="text-lg font-semibold text-primary mb-3">Size</h3>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-lg border-2 font-semibold transition-all ${
                        selectedSize === size
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border text-primary hover:border-accent'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-border hover:bg-muted transition-colors text-primary"
                >
                  −
                </button>
                <span className="text-xl font-semibold text-primary w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-border hover:bg-muted transition-colors text-primary"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                className={`flex-1 px-6 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                  isAdded
                    ? 'bg-green-600 text-white'
                    : 'bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/50'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {isAdded ? 'Added to Cart!' : 'Add to Cart'}
              </button>
              <button className="px-6 py-4 border-2 border-border rounded-lg text-primary hover:bg-muted transition-colors flex items-center justify-center gap-2 font-semibold">
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>

            {/* Stock Status */}
            <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg">
              <p className="text-sm text-primary font-semibold">
                {product.inStock ? '✓ In Stock' : 'Out of Stock'}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Ships within 2-3 business days
              </p>
            </div>

            {/* Details */}
            <div className="space-y-3 py-4 border-t border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Category:</span>
                <span className="text-primary font-medium">{product.category}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Materials:</span>
                <span className="text-primary font-medium">{product.material.join(', ')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Availability:</span>
                <span className="text-primary font-medium">{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-border">
          <h2 className="text-3xl font-bold text-primary mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((relatedProduct) => (
              <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                <div className="group">
                  <div className="relative overflow-hidden rounded-lg bg-muted aspect-square mb-4">
                    <Image
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground font-medium tracking-wide uppercase mb-2">
                    {relatedProduct.category}
                  </p>
                  <h3 className="text-lg font-semibold text-primary group-hover:text-accent transition-colors mb-2 line-clamp-2">
                    {relatedProduct.name}
                  </h3>
                  <p className="text-xl font-bold text-primary">
                    ${relatedProduct.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}
