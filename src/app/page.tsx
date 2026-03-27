import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Cake, Sparkles, Heart, Star } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const featuredCakes = [
    { name: "Chocolate Truffle", price: "₹1,200", image: PlaceHolderImages.find(img => img.id === 'featured-cake-1')?.imageUrl },
    { name: "Strawberry Delight", price: "₹1,400", image: PlaceHolderImages.find(img => img.id === 'featured-cake-2')?.imageUrl },
    { name: "Vanilla Bean", price: "₹1,000", image: PlaceHolderImages.find(img => img.id === 'hero-cake')?.imageUrl },
  ]

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-cake')?.imageUrl || "https://picsum.photos/seed/hero/1200/800"

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <Image
          src={heroImage}
          alt="Hero Cake"
          fill
          className="object-cover brightness-75"
          priority
          data-ai-hint="wedding cake"
        />
        <div className="relative z-10 text-center text-white px-4 space-y-6 max-w-4xl">
          <h1 className="font-headline text-5xl md:text-7xl font-bold drop-shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Freshly Baked Happiness in Every Bite
          </h1>
          <p className="text-xl md:text-2xl font-body italic drop-shadow-md animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
            Handcrafted with love in Hyderabad
          </p>
          <div className="pt-4 flex justify-center gap-4 animate-in fade-in zoom-in duration-1000 delay-500">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white border-none text-lg px-8 rounded-full">
              <Link href="/menu">Order Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white/20 text-lg px-8 rounded-full">
              <Link href="/custom-cakes">Custom Cakes</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-2">
            <h2 className="font-headline text-4xl font-bold text-accent">Special Categories</h2>
            <div className="h-1 w-24 bg-primary mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Birthday Cakes", icon: Cake, color: "bg-pink-100 text-pink-500" },
              { title: "Wedding Cakes", icon: Sparkles, color: "bg-purple-100 text-purple-500" },
              { title: "Anniversary Cakes", icon: Heart, color: "bg-rose-100 text-rose-500" },
            ].map((cat, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl border border-secondary">
                <div className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full ${cat.color} transition-transform group-hover:scale-110`}>
                  <cat.icon className="h-10 w-10" />
                </div>
                <h3 className="font-headline text-2xl font-bold text-accent">{cat.title}</h3>
                <p className="mt-4 text-muted-foreground font-body">Making your special moments even sweeter with our signature designs.</p>
                <Link href="/menu" className="mt-6 inline-block text-primary font-bold hover:underline">Explore More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="space-y-2">
              <h2 className="font-headline text-4xl font-bold text-accent">Our Featured Cakes</h2>
              <p className="text-muted-foreground max-w-lg">A selection of our most loved masterpieces, freshly baked and ready for your celebration.</p>
            </div>
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full">
              <Link href="/menu">View All Products</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCakes.map((cake, i) => (
              <Card key={i} className="overflow-hidden group border-none shadow-md hover:shadow-2xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={cake.image || "https://picsum.photos/seed/placeholder-cake/600/400"}
                    alt={cake.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint="cake"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-bold">
                    {cake.price}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-headline text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{cake.name}</h3>
                  <p className="text-muted-foreground text-sm font-body mb-4">Perfect balance of flavors with premium ingredients.</p>
                  <Button className="w-full bg-secondary hover:bg-primary text-accent hover:text-white transition-colors rounded-full font-bold">
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background overflow-hidden relative">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-4xl font-bold text-center mb-16 text-accent">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Ananya Sharma", review: "The wedding cake was absolutely breathtaking! Everyone loved the flavor.", rating: 5 },
              { name: "Rahul Varma", review: "Best brownies in Hyderabad. Period. They are so fudgy and delicious.", rating: 5 },
              { name: "Sita Reddy", review: "My daughter's birthday cake was perfect. The custom design was spot on!", rating: 4 },
            ].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-secondary italic font-body">
                <div className="flex mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}
                </div>
                <p className="text-lg text-accent/80 mb-6">"{t.review}"</p>
                <div className="not-italic font-headline font-bold text-accent">— {t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">Ready to make your life sweeter?</h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto font-body">Visit our menu to discover our range of delicious treats or request a custom cake for your next big event.</p>
          <div className="flex justify-center gap-6">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full text-lg px-8">
              <Link href="/menu">Order Online</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-accent rounded-full text-lg px-8">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}