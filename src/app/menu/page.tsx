
import * as React from "react"
import Image from "next/image"
import { getBakeryImage } from "@/lib/placeholder-images"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getProducts } from "../actions/db-actions"

export default async function MenuPage() {
  const products = (await getProducts()) as any[];

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold text-accent mb-4">Our Sweet Menu</h1>
        <p className="text-muted-foreground font-body max-w-2xl mx-auto">Explore our range of artisanal baked goods, crafted with the finest ingredients and a touch of magic.</p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <div className="flex justify-center mb-12">
          <TabsList className="bg-secondary p-1 rounded-full h-auto">
            <TabsTrigger value="all" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">All Items</TabsTrigger>
            <TabsTrigger value="cakes" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Cakes</TabsTrigger>
            <TabsTrigger value="pastries" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Pastries</TabsTrigger>
            <TabsTrigger value="cupcakes" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Cupcakes</TabsTrigger>
            <TabsTrigger value="brownies" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Brownies</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="all" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in zoom-in duration-500">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </TabsContent>
        {["cakes", "pastries", "cupcakes", "brownies"].map((cat) => (
          <TabsContent key={cat} value={cat} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in zoom-in duration-500">
            {products.filter(p => p.category === cat).map((p) => <ProductCard key={p.id} product={p} />)}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

function ProductCard({ product }: { product: any }) {
  return (
    <Card className="overflow-hidden group hover:shadow-xl transition-all border-none shadow-sm bg-white">
      <div className="relative h-60 overflow-hidden">
        <Image
          src={getBakeryImage(product.image_id)}
          alt={product.name}
          fill
          className="object-cover transition-transform group-hover:scale-110"
        />
        <Badge className="absolute top-4 left-4 bg-primary text-white capitalize">
          {product.category}
        </Badge>
      </div>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-headline text-2xl font-bold text-accent">{product.name}</h3>
          <span className="text-primary font-bold text-lg">{product.price}</span>
        </div>
        <p className="text-muted-foreground text-sm font-body mb-6 line-clamp-2">
          {product.description}
        </p>
        <Button className="w-full bg-accent hover:bg-accent/90 text-white rounded-full">
          Order Now
        </Button>
      </CardContent>
    </Card>
  )
}
