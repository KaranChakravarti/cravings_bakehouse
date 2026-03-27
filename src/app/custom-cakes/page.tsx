
"use client"

import * as React from "react"
import Image from "next/image"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { aiCustomCakeAssistant } from "@/ai/flows/ai-custom-cake-assistant"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Wand2, Upload } from "lucide-react"

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  vision: z.string().min(10, "Please describe your vision in at least 10 characters"),
  image: z.any().optional(),
})

export default function CustomCakesPage() {
  const { toast } = useToast()
  const [isAiProcessing, setIsAiProcessing] = React.useState(false)
  const [structuredRequest, setStructuredRequest] = React.useState<any>(null)

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      vision: "",
    }
  })

  const cakeVision = watch("vision")

  const handleAiAssist = async () => {
    if (!cakeVision || cakeVision.length < 10) {
      toast({
        title: "Please provide more detail",
        description: "Write at least a sentence about your cake vision so the AI can help.",
        variant: "destructive"
      })
      return
    }

    setIsAiProcessing(true)
    try {
      const result = await aiCustomCakeAssistant({
        customerName: watch("name") || "Guest",
        customerPhone: watch("phone") || "N/A",
        initialCakeVision: cakeVision,
      })
      setStructuredRequest(result.structuredCakeRequest)
      toast({
        title: "Vision Clarified!",
        description: "Our AI has structured your request for the bakers.",
      })
    } catch (error) {
      toast({
        title: "AI Error",
        description: "Failed to process your request. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsAiProcessing(false)
    }
  }

  const onSubmit = (data: any) => {
    toast({
      title: "Request Received",
      description: "We'll contact you shortly to confirm your custom order!",
    })
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="font-headline text-5xl font-bold text-accent">Order a Masterpiece</h1>
            <p className="text-xl text-muted-foreground font-body leading-relaxed">
              Have a specific design in mind? Whether it's a 5-tier wedding cake or a superhero-themed birthday surprise, our bakers can bring your vision to life.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg transform -rotate-2">
              <Image src={PlaceHolderImages.find(i => i.id === 'gallery-1')?.imageUrl || ""} alt="Design 1" fill className="object-cover" />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg transform rotate-2 translate-y-8">
              <Image src={PlaceHolderImages.find(i => i.id === 'hero-cake')?.imageUrl || ""} alt="Design 2" fill className="object-cover" />
            </div>
          </div>

          <div className="pt-8 space-y-4">
            <h3 className="font-headline text-2xl font-bold text-accent">How it works:</h3>
            <ul className="space-y-4 font-body text-accent/80">
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-bold">1</span>
                <span>Share your vision or upload a reference image.</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-bold">2</span>
                <span>Our AI assistant helps clarify your requirements.</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-bold">3</span>
                <span>We reach out with a quote and timeline.</span>
              </li>
            </ul>
          </div>
        </div>

        <Card className="shadow-2xl border-none">
          <CardHeader className="bg-secondary/50 rounded-t-lg">
            <CardTitle className="font-headline text-2xl text-accent">Request Custom Quote</CardTitle>
            <CardDescription>Tell us about your dream cake.</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input id="name" {...register("name")} placeholder="Full Name" />
                  {errors.name && <p className="text-destructive text-xs">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" {...register("phone")} placeholder="+91 XXX XXX XXXX" />
                  {errors.phone && <p className="text-destructive text-xs">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="vision">Describe Your Vision</Label>
                <div className="relative">
                  <Textarea
                    id="vision"
                    {...register("vision")}
                    placeholder="E.g. A 2-tier chocolate cake for my son's 5th birthday with a space theme..."
                    className="min-h-[120px] pr-12"
                  />
                  <Button
                    type="button"
                    onClick={handleAiAssist}
                    disabled={isAiProcessing}
                    size="icon"
                    className="absolute bottom-3 right-3 bg-primary hover:bg-primary/90 rounded-full h-8 w-8"
                  >
                    {isAiProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">Tip: Click the magic wand for AI design help!</p>
                {errors.vision && <p className="text-destructive text-xs">{errors.vision.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Reference Image (Optional)</Label>
                <div className="flex items-center justify-center w-full">
                  <label htmlFor="image-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-secondary/20 hover:bg-secondary/30 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-3 text-primary" />
                      <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                    </div>
                    <input id="image-upload" type="file" className="hidden" />
                  </label>
                </div>
              </div>

              {structuredRequest && (
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/20 space-y-2 animate-in fade-in slide-in-from-top-2">
                  <h4 className="font-headline font-bold text-accent">AI Structured Request:</h4>
                  <div className="text-sm font-body space-y-1 text-accent/80">
                    <p><strong>Occasion:</strong> {structuredRequest.occasion}</p>
                    <p><strong>Theme:</strong> {structuredRequest.cakeTheme}</p>
                    <p><strong>Description:</strong> {structuredRequest.designDescription}</p>
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white py-6 text-lg rounded-full">
                Submit Request
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
