import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ProductCard from '@/components/product-card'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { products } from '@/lib/products'

export default function Home() {
  const featuredProducts = products.slice(0, 8)
  const categories = ['Rings', 'Necklaces', 'Earrings', 'Bracelets']

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img 
            src="/gold-banner.jpg" 
            alt="Luxury Jewelry Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-black/60" />
          <div className="absolute top-0 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-accent">Luxury Redefined</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold text-white mb-6 animate-fadeInUp">
            Timeless Elegance in Every Piece
          </h1>

          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            Discover our exquisite collection of handcrafted luxury jewelry. Each piece tells a story of sophistication and timeless beauty.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <Link
              href="/shop"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Explore Collection
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
            >
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-md mx-auto text-sm">
            <div>
              <p className="text-2xl font-bold text-white">500+</p>
              <p className="text-white/80">Pieces</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">10K+</p>
              <p className="text-white/80">Clients</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">25+</p>
              <p className="text-white/80">Years</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Shop by Category</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our carefully curated collections
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const categoryProducts = products.filter(p => p.category === category)
            return (
              <Link
                key={category}
                href={`/shop?category=${category}`}
                className="group"
              >
                <div className="relative h-48 rounded-lg overflow-hidden bg-muted mb-4 glass hover:shadow-xl transition-all duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=300&fit=crop"
                    alt={category}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <h3 className="text-white text-2xl font-semibold text-center">{category}</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground text-center">{categoryProducts.length} items</p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Featured Collection</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our most coveted pieces, handpicked for their exceptional quality
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all duration-300 group"
          >
            View All Products
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Client Testimonials</h2>
            <p className="text-lg text-muted-foreground">Trusted by luxury enthusiasts worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "The quality and craftsmanship of my ring is beyond exceptional. It&apos;s become my most treasured possession.",
                author: "Sarah Mitchell",
                title: "Art Collector",
              },
              {
                text: "Every detail is perfect. The customer service and attention to detail makes this truly a luxury experience.",
                author: "James Richardson",
                title: "Executive",
              },
              {
                text: "I&apos;ve been a customer for 5 years and the consistent excellence never wavers. Highly recommended.",
                author: "Victoria Chen",
                title: "Entrepreneur",
              },
            ].map((testimonial, i) => (
              <div key={i} className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent">★</span>
                  ))}
                </div>
                <p className="text-lg text-primary mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-primary">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center glass-dark rounded-2xl p-12 bg-primary/5 border border-primary/10">
          <h2 className="text-4xl font-bold text-primary mb-4">Ready to Find Your Perfect Piece?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Browse our complete collection or contact us for a personal consultation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
            >
              Shop Now
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
