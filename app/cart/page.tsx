'use client'

import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { useCart } from '@/hooks/use-cart'
import { Trash2, ArrowRight, ShoppingCart } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()

  const tax = total * 0.08
  const shipping = items.length > 0 ? 50 : 0
  const grandTotal = total + tax + shipping

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Page Header */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-primary">Shopping Cart</h1>
          <p className="text-muted-foreground mt-2">Review and manage your selections</p>
        </div>
      </section>

      {/* Cart Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {items.length === 0 ? (
            // Empty Cart
            <div className="text-center py-16">
              <ShoppingCart className="w-16 h-16 text-muted mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-primary mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Browse our luxury collection and add your favorite pieces to get started.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Continue Shopping
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  {items.map((item) => (
                    <div
                      key={`${item.id}-${item.size}-${item.metal}`}
                      className="bg-white rounded-lg border border-border p-6 flex gap-6 hover:shadow-md transition-shadow"
                    >
                      {/* Image */}
                      <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/product/${item.id}`}
                          className="font-semibold text-primary hover:text-accent transition-colors line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">
                          ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>

                        {/* Options */}
                        <div className="flex gap-4 mt-3 text-xs text-muted-foreground flex-wrap">
                          {item.size && <span>Size: {item.size}</span>}
                          {item.metal && <span>Material: {item.metal}</span>}
                        </div>
                      </div>

                      {/* Quantity & Actions */}
                      <div className="flex flex-col items-end justify-between">
                        {/* Quantity */}
                        <div className="flex items-center gap-2 bg-muted rounded-lg p-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center text-primary hover:bg-accent/20 rounded transition-colors"
                          >
                            −
                          </button>
                          <span className="w-6 text-center font-semibold text-primary text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center text-primary hover:bg-accent/20 rounded transition-colors"
                          >
                            +
                          </button>
                        </div>

                        {/* Price & Remove */}
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary">
                            ${(item.price * item.quantity).toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                            })}
                          </p>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="mt-2 text-red-600 hover:text-red-700 transition-colors flex items-center gap-1 text-xs font-medium"
                          >
                            <Trash2 className="w-4 h-4" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Continue Shopping */}
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 text-accent hover:text-primary transition-colors mt-8 font-medium"
                >
                  ← Continue Shopping
                </Link>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg border border-border p-6 sticky top-20 space-y-6">
                  <h3 className="text-lg font-bold text-primary">Order Summary</h3>

                  {/* Breakdown */}
                  <div className="space-y-3 pb-6 border-b border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-primary font-medium">
                        ${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-primary font-medium">
                        ${shipping.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax (8%)</span>
                      <span className="text-primary font-medium">
                        ${tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="flex justify-between items-end">
                    <span className="text-muted-foreground">Total</span>
                    <span className="text-2xl font-bold text-primary">
                      ${grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  {/* Checkout Button */}
                  <Link
                    href="/checkout"
                    className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all text-center"
                  >
                    Proceed to Checkout
                  </Link>

                  {/* Clear Cart */}
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to clear your cart?')) {
                        clearCart()
                      }
                    }}
                    className="w-full px-6 py-2 bg-muted text-primary rounded-lg hover:bg-accent/20 transition-colors text-sm font-medium"
                  >
                    Clear Cart
                  </button>

                  {/* Promo Code */}
                  <div className="pt-6 border-t border-border">
                    <label className="block text-sm font-medium text-primary mb-2">
                      Promo Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter code"
                        className="flex-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <button className="px-4 py-2 bg-muted text-primary rounded-lg hover:bg-accent/20 transition-colors text-sm font-medium">
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
