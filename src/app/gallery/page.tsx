"use client"

import * as React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Badge } from "@/components/ui/badge"

const galleryItems = [
  { id: 1, category: "Wedding Cakes", image: PlaceHolderImages.find(i => i.id === 'hero-cake')?.imageUrl || "/logo.jpg" },
  { id: 2, category: "Birthday Cakes", image: PlaceHolderImages.find(i => i.id === 'bday-1')?.imageUrl || "/logo.jpg" },
  { id: 3, category: "Custom Designs", image: PlaceHolderImages.find(i => i.id === 'gallery-1')?.imageUrl || "/logo.jpg" },
  { id: 4, category: "Wedding Cakes", image: PlaceHolderImages.find(i => i.id === 'wed-2')?.imageUrl || "/logo.jpg" },
  { id: 5, category: "Custom Designs", image: PlaceHolderImages.find(i => i.id === 'cust-2')?.imageUrl || "/logo.jpg" },
  { id: 6, category: "Birthday Cakes", image: PlaceHolderImages.find(i => i.id === 'bday-2')?.imageUrl || "/logo.jpg" },
  { id: 7, category: "Cupcakes", image: PlaceHolderImages.find(i => i.id === 'cupcake-1')?.imageUrl || "/logo.jpg" },
  { id: 8, category: "Pastries", image: PlaceHolderImages.find(i => i.id === 'pastry-1')?.imageUrl || "/logo.jpg" },
]

export default function GalleryPage() {
  const [filter, setFilter] = React.useState("All")
  const categories = ["All", "Wedding Cakes", "Birthday Cakes", "Custom Designs"]

  const filteredItems = filter === "All" ? galleryItems : galleryItems.filter(i => i.category === filter)

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16 space-y-4">
        <h1 className="font-headline text-5xl font-bold text-accent">Our Creations Gallery</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto font-body">A visual feast of our finest hand-crafted cakes and pastries. Every piece is a unique work of art.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              filter === cat ? "bg-primary text-white shadow-lg scale-105" : "bg-secondary text-accent hover:bg-primary/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500">
            <Image
              src={item.image}
              alt={item.category}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-accent/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Badge className="bg-white text-accent text-lg py-1 px-4 rounded-full font-headline">{item.category}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
