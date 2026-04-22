'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useCart } from '@/hooks/use-cart'
import { useState } from 'react'

export default function Navbar() {
  const { items } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const cartTotal = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/logo.jpg"
              alt="Luxe Jewelry"
              width={40}
              height={40}
              className="w-10 h-10 rounded-md object-cover group-hover:shadow-lg transition-shadow"
            />
            <span className="text-xl font-semibold text-primary hidden sm:inline">LUXE</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            <Link href="/" className="text-primary hover:text-accent transition-colors font-medium">
              Home
            </Link>
            <Link href="/shop" className="text-primary hover:text-accent transition-colors font-medium">
              Shop
            </Link>
            <Link href="/about" className="text-primary hover:text-accent transition-colors font-medium">
              About
            </Link>
            <Link href="/contact" className="text-primary hover:text-accent transition-colors font-medium">
              Contact
            </Link>
          </div>

          {/* Cart Icon */}
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative p-2 text-primary hover:text-accent transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {cartTotal > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-accent text-primary text-xs rounded-full flex items-center justify-center font-bold">
                  {cartTotal}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-primary"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block px-4 py-2 text-primary hover:bg-muted rounded-md transition-colors">
              Home
            </Link>
            <Link href="/shop" className="block px-4 py-2 text-primary hover:bg-muted rounded-md transition-colors">
              Shop
            </Link>
            <Link href="/about" className="block px-4 py-2 text-primary hover:bg-muted rounded-md transition-colors">
              About
            </Link>
            <Link href="/contact" className="block px-4 py-2 text-primary hover:bg-muted rounded-md transition-colors">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
