
"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  message: z.string().min(10, "Please enter at least 10 characters"),
})

export default function ContactPage() {
  const { toast } = useToast()
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(contactSchema)
  })

  const onSubmit = (data: any) => {
    toast({
      title: "Inquiry Sent",
      description: "Thank you for reaching out! We will get back to you soon.",
    })
    reset()
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16 space-y-4">
        <h1 className="font-headline text-5xl font-bold text-accent">Let's Connect</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto font-body">Questions about an order? Want to discuss a custom design? We're here to help.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-accent">
                <Phone className="h-6 w-6 text-primary" />
                <h3 className="font-headline text-xl font-bold">Phone</h3>
              </div>
              <p className="text-muted-foreground font-body">+91 97044 58596</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-accent">
                <Mail className="h-6 w-6 text-primary" />
                <h3 className="font-headline text-xl font-bold">Email</h3>
              </div>
              <p className="text-muted-foreground font-body">hello@cravingsbakehouse.com</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-accent">
                <MapPin className="h-6 w-6 text-primary" />
                <h3 className="font-headline text-xl font-bold">Location</h3>
              </div>
              <p className="text-muted-foreground font-body">Banjara Hills, Hyderabad, India</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-accent">
                <Instagram className="h-6 w-6 text-primary" />
                <h3 className="font-headline text-xl font-bold">Socials</h3>
              </div>
              <div className="flex gap-4">
                <Instagram className="h-6 w-6 text-muted-foreground cursor-pointer hover:text-primary transition-colors" />
                <Facebook className="h-6 w-6 text-muted-foreground cursor-pointer hover:text-primary transition-colors" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden h-[400px] shadow-lg border border-secondary">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.0123456789012!2d78.4412345!3d17.4123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb973a12345678%3A0x1234567890abcdef!2sBanjara%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <Card className="border-none shadow-2xl p-4 sm:p-8 bg-white rounded-3xl">
          <CardContent className="space-y-8 pt-6">
            <div className="space-y-2">
              <h2 className="font-headline text-3xl font-bold text-accent">Send an Inquiry</h2>
              <p className="text-muted-foreground font-body">Fill out the form below and we'll get back to you within 24 hours.</p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" {...register("name")} placeholder="Your Name" className="bg-background/50 border-secondary focus:ring-primary" />
                {errors.name && <p className="text-destructive text-xs">{errors.name.message as string}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" {...register("phone")} placeholder="+91 XXX XXX XXXX" className="bg-background/50 border-secondary focus:ring-primary" />
                {errors.phone && <p className="text-destructive text-xs">{errors.phone.message as string}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Your Message</Label>
                <Textarea id="message" {...register("message")} placeholder="How can we help you?" className="min-h-[150px] bg-background/50 border-secondary focus:ring-primary" />
                {errors.message && <p className="text-destructive text-xs">{errors.message.message as string}</p>}
              </div>
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white rounded-full py-6 text-lg">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
