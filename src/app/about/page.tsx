import Image from "next/image"
import { getBakeryImage } from "@/lib/placeholder-images"
import { Heart, ShieldCheck, MapPin, Phone, Instagram } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h1 className="font-headline text-5xl md:text-6xl font-bold text-accent">The Story of Cravings</h1>
            <p className="text-xl text-accent/80 font-body leading-relaxed">
              Founded in the heart of Hyderabad, Cravings Bake House started with a simple belief: that every celebration deserves a cake as special as the moment itself.
            </p>
            <p className="text-lg text-muted-foreground font-body">
              Our journey began in a small home kitchen, fueled by passion and the heavenly aroma of freshly baked bread. Today, we are proud to be one of the city's most beloved artisanal bakeries, serving thousands of happy customers.
            </p>
          </div>
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={getBakeryImage('hero-cake')}
              alt="Bakery Interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-accent">Made with Love</h3>
              <p className="text-muted-foreground font-body">Every ingredient is hand-picked, and every layer is stacked with care and affection.</p>
            </div>
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-accent">Quality Promise</h3>
              <p className="text-muted-foreground font-body">We use only premium Belgian chocolate, real dairy butter, and fresh seasonal fruits.</p>
            </div>
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-accent">Located in Hyderabad</h3>
              <p className="text-muted-foreground font-body">Conveniently located in Banjara Hills, serving the entire Hyderabad metropolitan area.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Quick Link */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-3xl text-center space-y-8">
          <h2 className="font-headline text-4xl font-bold text-accent">Get in Touch</h2>
          <div className="flex flex-col md:flex-row justify-center gap-8 font-body">
            <div className="flex items-center gap-3">
              <Phone className="h-6 w-6 text-primary" />
              <span className="text-xl">+91 97044 58596</span>
            </div>
            <div className="flex items-center gap-3">
              <Instagram className="h-6 w-6 text-primary" />
              <span className="text-xl">@cravings_bakehouse</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
