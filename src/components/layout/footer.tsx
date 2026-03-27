
import Link from "next/link"
import Image from "next/image"
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="relative h-8 w-8 overflow-hidden rounded-full border border-primary/50">
                <Image 
                  src="/logo.jpg" 
                  alt="Cravings Logo" 
                  fill 
                  className="object-cover"
                />
              </div>
              <span className="font-headline text-2xl font-bold tracking-tight">
                Cravings BakeHouse
              </span>
            </Link>
            <p className="text-sm text-accent-foreground/80 font-body italic">
              "Freshly Baked Happiness in Every Bite"
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-primary"><Instagram className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-primary"><Facebook className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-primary"><Twitter className="h-5 w-5" /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/menu" className="hover:text-primary transition-colors">Products</Link></li>
              <li><Link href="/custom-cakes" className="hover:text-primary transition-colors">Custom Cakes</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-headline text-lg font-bold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/menu?cat=cakes" className="hover:text-primary transition-colors">Birthday Cakes</Link></li>
              <li><Link href="/menu?cat=cakes" className="hover:text-primary transition-colors">Wedding Cakes</Link></li>
              <li><Link href="/menu?cat=pastries" className="hover:text-primary transition-colors">Gourmet Pastries</Link></li>
              <li><Link href="/menu?cat=cupcakes" className="hover:text-primary transition-colors">Assorted Cupcakes</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-headline text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Banjara Hills, Hyderabad, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+91 97044 58596</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>hello@cravingsbakehouse.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-accent-foreground/10 text-center text-xs text-accent-foreground/60">
          <p>© {new Date().getFullYear()} Cravings Bake House. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
