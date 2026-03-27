
import { Card, CardContent } from "@/components/ui/card"
import { Play } from "lucide-react"

export default function WatchPage() {
  const videos = [
    { title: "The Art of Frosting", category: "Tutorial", id: "frosting", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { title: "Behind the Scenes: Wedding Season", category: "BTS", id: "bts", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { title: "Perfect Brownie Recipe", category: "Recipe", id: "recipe", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  ]

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16 space-y-4">
        <h1 className="font-headline text-5xl font-bold text-accent">Watch & Learn</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto font-body">Step inside our kitchen and see the magic happen. From tutorials to behind-the-scenes glimpses.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {videos.map((vid, i) => (
          <Card key={vid.id} className={`overflow-hidden border-none shadow-xl ${i === 0 ? "lg:col-span-2" : ""}`}>
            <div className={`relative ${i === 0 ? "aspect-video" : "aspect-video"}`}>
              <iframe
                src={vid.url}
                title={vid.title}
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <CardContent className="p-6 bg-white">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-primary text-xs font-bold uppercase tracking-widest">{vid.category}</span>
                  <h3 className="font-headline text-2xl font-bold text-accent">{vid.title}</h3>
                </div>
                <div className="bg-secondary p-3 rounded-full text-accent">
                  <Play className="h-6 w-6 fill-current" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
