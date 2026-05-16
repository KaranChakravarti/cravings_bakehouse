"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/nextjs"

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
  const { user } = useUser()

  // Case-insensitive email check for admin privileges
  const userEmail = user?.primaryEmailAddress?.emailAddress?.toLowerCase();
  const userRole = user?.publicMetadata?.role;
  const ADMIN_EMAIL = "kk296231555@gmail.com".toLowerCase();

  const isAdmin = userEmail === ADMIN_EMAIL || userRole === "admin";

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
          
          <SignedIn>
            {isAdmin && (
              <Link
                href="/admin"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === "/admin" ? "text-primary font-bold" : "text-muted-foreground"
                )}
              >
                Admin
              </Link>
            )}
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          
          <SignedOut>
            <SignInButton mode="modal">
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-white">
                Staff Login
              </Button>
            </SignInButton>
          </SignedOut>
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
            
            <SignedIn>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="text-lg font-medium text-accent"
                  onClick={() => setIsOpen(false)}
                >
                  Admin Panel
                </Link>
              )}
              <div className="pt-2">
                <UserButton afterSignOutUrl="/" showName />
              </div>
            </SignedIn>
            
            <SignedOut>
              <SignInButton mode="modal">
                <Button className="w-full bg-accent text-white">Staff Login</Button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>
      )}
    </nav>
  )
}
