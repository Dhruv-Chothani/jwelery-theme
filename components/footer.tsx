import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-lg mb-4">LUXE</h4>
            <p className="text-sm opacity-80">Timeless luxury jewelry for those who appreciate fine craftsmanship.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link href="/shop" className="hover:opacity-100 transition-opacity">All Products</Link></li>
              <li><Link href="/shop?category=Rings" className="hover:opacity-100 transition-opacity">Rings</Link></li>
              <li><Link href="/shop?category=Necklaces" className="hover:opacity-100 transition-opacity">Necklaces</Link></li>
              <li><Link href="/shop?category=Earrings" className="hover:opacity-100 transition-opacity">Earrings</Link></li>
              <li><Link href="/shop?category=Bracelets" className="hover:opacity-100 transition-opacity">Bracelets</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link href="/about" className="hover:opacity-100 transition-opacity">About Us</Link></li>
              <li><Link href="/contact" className="hover:opacity-100 transition-opacity">Contact Us</Link></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>support@luxejewelry.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Mon - Fri: 9am - 6pm EST</li>
              <li>Weekend Support Available</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center sm:text-left text-sm opacity-80">
            <p>&copy; 2024 LUXE Jewelry. All rights reserved.</p>
            <div className="flex gap-4 justify-center sm:justify-end">
              <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Facebook</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Twitter</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
