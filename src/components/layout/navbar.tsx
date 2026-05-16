
"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navItems = [
  { name: "Products", href: "/menu" },
  { name: "Custom Cakes", href: "/custom-cakes" },
  { name: "Events & Blogs", href: "/events-blogs" },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Upload", href: "/upload" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-primary">
            <Image 
              src="/logo.jpg" 
              alt="Cravings Logo" 
              fill 
              className="object-cover"
            />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight text-accent">
            Cravings <span className="text-primary">BakeHouse</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href ? "text-primary font-bold" : "text-muted-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
          
          <Button asChild size="sm" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white rounded-full">
            <Link href="/admin">
              <ShieldCheck className="h-4 w-4 mr-2" /> Admin Panel
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden border-t bg-background">
          <div className="flex flex-col space-y-4 p-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-lg font-medium transition-colors hover:text-primary",
                  pathname === item.href ? "text-primary font-bold" : "text-muted-foreground"
                )}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            <Link
              href="/admin"
              className="text-lg font-medium text-accent flex items-center"
              onClick={() => setIsOpen(false)}
            >
              <ShieldCheck className="h-5 w-5 mr-2" /> Admin Panel
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
