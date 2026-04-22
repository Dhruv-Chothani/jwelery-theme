import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Link from 'next/link'
import { Award, Users, Sparkles } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-primary mb-6">About LUXE</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            For over 25 years, LUXE has been the destination for discerning individuals who appreciate the finest jewelry craftsmanship. Each piece is a testament to our commitment to excellence, quality, and timeless elegance.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-primary mb-6">Our Story</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Founded in 1999, LUXE began as a small atelier in the heart of the jewelry district. Our founder, Marie Dubois, had a vision: to create jewelry that transcends trends and becomes a cherished heirloom.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              What started with a single craftsman and a passion for perfection has grown into a renowned brand trusted by thousands of clients worldwide. Yet, our core values remain unchanged—integrity, craftsmanship, and an unwavering dedication to quality.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, LUXE continues to be synonymous with luxury, exclusivity, and timeless beauty. Every piece we create tells a story of masterful artistry and genuine care.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=500&fit=crop"
              alt="LUXE Jewelry Studio"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-primary mb-16 text-center">Our Values</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Award,
              title: 'Excellence',
              description:
                'Every piece is crafted with meticulous attention to detail and the finest materials, ensuring perfection in every aspect.',
            },
            {
              icon: Users,
              title: 'Client First',
              description:
                'Your satisfaction is our priority. We provide personalized service and lifetime support for every purchase.',
            },
            {
              icon: Sparkles,
              title: 'Timeless Beauty',
              description:
                'We create pieces that transcend trends and become cherished heirlooms passed down through generations.',
            },
          ].map((value, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                <value.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-primary">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Our Craftsmanship</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                number: '25+',
                label: 'Years of Excellence',
              },
              {
                number: '500+',
                label: 'Unique Pieces',
              },
              {
                number: '10K+',
                label: 'Satisfied Clients',
              },
              {
                number: '100%',
                label: 'Authentic Materials',
              },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-bold text-accent mb-2">{stat.number}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-primary mb-16 text-center">The LUXE Process</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              number: '01',
              title: 'Design',
              description: 'Our master designers conceptualize each piece, ensuring unique aesthetics and structural integrity.',
            },
            {
              number: '02',
              title: 'Selection',
              description: 'We hand-select only the finest gems and materials from trusted sources worldwide.',
            },
            {
              number: '03',
              title: 'Crafting',
              description: 'Expert artisans meticulously craft each piece using traditional and modern techniques.',
            },
            {
              number: '04',
              title: 'Quality Check',
              description: 'Every piece undergoes rigorous quality control to ensure absolute perfection.',
            },
          ].map((step, i) => (
            <div key={i} className="space-y-4">
              <p className="text-5xl font-bold text-accent opacity-20">{step.number}</p>
              <h3 className="text-xl font-bold text-primary">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-primary mb-6">Meet Our Team</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            Our team consists of master jewelers, gemologists, designers, and craftspeople from around the world, each bringing decades of expertise and passion for their craft.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Marie Dubois', role: 'Founder & Creative Director' },
              { name: 'Jean-Pierre Laurent', role: 'Master Craftsman' },
              { name: 'Sofia Rossi', role: 'Lead Designer' },
            ].map((member, i) => (
              <div key={i} className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-20 h-20 bg-accent/10 rounded-full mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-primary">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-primary text-primary-foreground rounded-2xl p-12 text-center space-y-6">
          <h2 className="text-3xl font-bold">Experience LUXE Today</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Discover our exquisite collection and find the perfect piece for life&apos;s most meaningful moments.
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all"
          >
            Explore Collection
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
