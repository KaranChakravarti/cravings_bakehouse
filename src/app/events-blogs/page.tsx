
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { getBakeryImage } from "@/lib/placeholder-images"
import { getEvents, getBlogs } from "../actions/db-actions"

export default async function EventsBlogsPage() {
  const events = (await getEvents()) as any[];
  const blogs = (await getBlogs()) as any[];

  return (
    <div className="container mx-auto px-4 py-20 space-y-20">
      {/* Events Section */}
      <section>
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <h2 className="font-headline text-4xl font-bold text-accent">Upcoming Events</h2>
            <p className="text-muted-foreground font-body">Join our workshops and master the art of baking.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event, i) => (
            <Card key={i} className="overflow-hidden group cursor-pointer border-none shadow-sm hover:shadow-xl transition-all bg-white">
              <div className="relative h-64">
                <Image src={getBakeryImage(event.image_id)} alt={event.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white space-y-2">
                  <h3 className="text-2xl font-headline font-bold">{event.title}</h3>
                  <div className="flex gap-4 text-sm font-body">
                    <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {event.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {event.time}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Blogs Section */}
      <section>
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <h2 className="font-headline text-4xl font-bold text-accent">Baking Stories & Tips</h2>
            <p className="text-muted-foreground font-body">Insightful articles for every home baker.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, i) => (
            <Card key={i} className="overflow-hidden group border-none shadow-sm hover:shadow-lg transition-all bg-white flex flex-col">
              <div className="relative h-56">
                <Image src={getBakeryImage(blog.image_id)} alt={blog.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <CardContent className="p-6 flex flex-col flex-grow">
                <p className="text-primary text-xs font-bold mb-2 uppercase tracking-widest">{blog.date}</p>
                <h3 className="font-headline text-2xl font-bold text-accent mb-4 line-clamp-2 group-hover:text-primary transition-colors">{blog.title}</h3>
                <Link href="#" className="mt-auto inline-flex items-center gap-2 text-accent font-bold group-hover:gap-4 transition-all">
                  Read Full Post <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
