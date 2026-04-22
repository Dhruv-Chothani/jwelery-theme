'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import { useState } from 'react'

interface ProductCardProps {
  id: string
  name: string
  price: number
  image: string
  category: string
  rating?: number
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  category,
  rating,
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <Link href={`/product/${id}`}>
      <div className="group cursor-pointer">
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-lg bg-muted aspect-square mb-4">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <button
            onClick={(e) => {
              e.preventDefault()
              setIsFavorite(!isFavorite)
            }}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white transition-all"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
              }`}
            />
          </button>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
        </div>

        {/* Content */}
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground font-medium tracking-wide uppercase">
            {category}
          </p>
          <h3 className="text-lg font-semibold text-primary group-hover:text-accent transition-colors line-clamp-2">
            {name}
          </h3>

          {/* Rating */}
          {rating && (
            <div className="flex items-center gap-1">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`text-xs ${
                      i < Math.floor(rating)
                        ? 'text-accent'
                        : 'text-muted'
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-xs text-muted-foreground">({rating.toFixed(1)})</span>
            </div>
          )}

          {/* Price */}
          <p className="text-xl font-bold text-primary">
            ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>
    </Link>
  )
}
