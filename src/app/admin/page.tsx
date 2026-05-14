
"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash, LayoutDashboard, Wand2, Loader2, RefreshCw, Upload, CheckCircle2 } from "lucide-react"
import { aiAdminContentAssistant } from "@/ai/flows/ai-admin-content-assistant-flow"
import { useToast } from "@/hooks/use-toast"
import { getProducts, getEvents, getBlogs, addProduct, addEvent, addBlog, deleteProduct, deleteEvent, deleteBlog } from "@/app/actions/db-actions"

// Resilient dynamic imports for ImageKit components
const ImageKitProvider = dynamic(
  () => import("imagekitio-next").then((mod: any) => {
    const component = mod.ImageKitProvider || mod.default?.ImageKitProvider || mod.IKContext || mod.default?.IKContext;
    return (component && component.Provider) ? component : component;
  }),
  { ssr: false }
);

const IKUpload = dynamic(
  () => import("imagekitio-next").then((mod: any) => mod.IKUpload || mod.default?.IKUpload),
  { ssr: false }
);

const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY;
const urlEndpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT;

const authenticator = async () => {
  try {
    const response = await fetch("/api/imagekit-auth");
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Request failed with status ${response.status}: ${errorText}`);
    }
    const data = await response.json();
    return { signature: data.signature, token: data.token, expire: data.expire };
  } catch (error: any) {
    throw new Error(`Authentication request failed: ${error.message}`);
  }
};

export default function AdminDashboard() {
  const { toast } = useToast()
  const [isAiLoading, setIsAiLoading] = React.useState(false)
  const [isDataLoading, setIsDataLoading] = React.useState(true)
  const [isUploading, setIsUploading] = React.useState(false)
  const [uploadedImageUrl, setUploadedImageUrl] = React.useState<string | null>(null)
  
  const [products, setProducts] = React.useState<any[]>([])
  const [events, setEvents] = React.useState<any[]>([])
  const [blogs, setBlogs] = React.useState<any[]>([])

  const [blogContext, setBlogContext] = React.useState("")
  const [generatedBlog, setGeneratedBlog] = React.useState("")
  const [blogTitle, setBlogTitle] = React.useState("")

  const [isProductModalOpen, setIsProductModalOpen] = React.useState(false)
  const [isEventModalOpen, setIsEventModalOpen] = React.useState(false)

  const loadData = async () => {
    setIsDataLoading(true)
    try {
      const [p, e, b] = await Promise.all([getProducts(), getEvents(), getBlogs()])
      setProducts(p || [])
      setEvents(e || [])
      setBlogs(b || [])
    } catch (error) {
      toast({ title: "Error", description: "Failed to load database content.", variant: "destructive" })
    } finally {
      setIsDataLoading(false)
    }
  }

  React.useEffect(() => {
    loadData()
  }, [])

  const handleAiDraft = async () => {
    if (!blogContext) {
      toast({ title: "Error", description: "Please provide some context for the AI.", variant: "destructive" })
      return
    }
    setIsAiLoading(true)
    try {
      const result = await aiAdminContentAssistant({
        contentType: 'blog',
        context: blogContext,
      })
      setGeneratedBlog(result.generatedContent)
      toast({ title: "Draft Generated!" })
    } catch (error) {
      toast({ title: "AI Error", variant: "destructive" })
    } finally {
      setIsAiLoading(false)
    }
  }

  const handleAddProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const productData = {
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      price: formData.get("price") as string,
      description: formData.get("description") as string,
      image_id: uploadedImageUrl || "hero-cake"
    }

    try {
      await addProduct(productData)
      toast({ title: "Success", description: "Product added." })
      setIsProductModalOpen(false)
      setUploadedImageUrl(null)
      loadData()
    } catch (error) {
      toast({ title: "Error", variant: "destructive" })
    }
  }

  const handleAddEvent = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const eventData = {
      title: formData.get("title") as string,
      date: formData.get("date") as string,
      time: formData.get("time") as string,
      image_id: uploadedImageUrl || "workshop-1"
    }

    try {
      await addEvent(eventData)
      toast({ title: "Success", description: "Event published." })
      setIsEventModalOpen(false)
      setUploadedImageUrl(null)
      loadData()
    } catch (error) {
      toast({ title: "Error", variant: "destructive" })
    }
  }

  const handlePublishBlog = async () => {
    if (!blogTitle || !generatedBlog) {
      toast({ title: "Missing Information", variant: "destructive" })
      return
    }

    try {
      await addBlog({
        title: blogTitle,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        content: generatedBlog,
        image_id: "blog-1"
      })
      toast({ title: "Blog Published!" })
      setBlogTitle("")
      setGeneratedBlog("")
      setBlogContext("")
      loadData()
    } catch (error) {
      toast({ title: "Error", variant: "destructive" })
    }
  }

  const onUploadSuccess = (res: any) => {
    setUploadedImageUrl(res.url)
    setIsUploading(false)
    toast({ title: "Image Uploaded", description: "Ready to save item." })
  }

  const onUploadError = (err: any) => {
    setIsUploading(false)
    toast({ title: "Upload Failed", description: err.message, variant: "destructive" })
  }

  return (
    <div className="min-h-screen bg-secondary/20 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-accent p-3 rounded-xl text-white shadow-lg">
              <LayoutDashboard className="h-8 w-8" />
            </div>
            <div>
              <h1 className="font-headline text-3xl font-bold text-accent">Admin Console</h1>
              <p className="text-muted-foreground font-body">Manage your products and events.</p>
            </div>
          </div>
          <div className="flex gap-2">
             <Button variant="outline" onClick={loadData} disabled={isDataLoading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${isDataLoading ? 'animate-spin' : ''}`} /> Sync
             </Button>
             
             <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
               <DialogTrigger asChild>
                 <Button className="bg-primary hover:bg-primary/90 rounded-full font-bold">
                   <Plus className="h-4 w-4 mr-2" /> New Product
                 </Button>
               </DialogTrigger>
               <DialogContent className="sm:max-w-[425px]">
                 <form onSubmit={handleAddProduct} className="space-y-4">
                   <DialogHeader>
                     <DialogTitle>Add New Product</DialogTitle>
                     <DialogDescription>Enter product details and upload an image.</DialogDescription>
                   </DialogHeader>
                   <div className="grid gap-4">
                     <div className="grid gap-2">
                       <Label htmlFor="name">Product Name</Label>
                       <Input id="name" name="name" required />
                     </div>
                     <div className="grid gap-2">
                       <Label htmlFor="category">Category</Label>
                       <Select name="category" defaultValue="cakes">
                         <SelectTrigger>
                           <SelectValue placeholder="Select category" />
                         </SelectTrigger>
                         <SelectContent>
                           <SelectItem value="cakes">Cakes</SelectItem>
                           <SelectItem value="pastries">Pastries</SelectItem>
                           <SelectItem value="cupcakes">Cupcakes</SelectItem>
                           <SelectItem value="brownies">Brownies</SelectItem>
                         </SelectContent>
                       </Select>
                     </div>
                     <div className="grid gap-2">
                       <Label htmlFor="price">Price</Label>
                       <Input id="price" name="price" placeholder="₹1,200" required />
                     </div>
                     <div className="grid gap-2">
                       <Label htmlFor="description">Description</Label>
                       <Textarea id="description" name="description" />
                     </div>
                     <div className="space-y-2">
                        <Label>Product Image</Label>
                        <ImageKitProvider publicKey={publicKey} urlEndpoint={urlEndpoint} authenticator={authenticator}>
                          <div className="flex items-center gap-4">
                            <label className="flex-1 cursor-pointer">
                               <div className={`border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center transition-colors ${uploadedImageUrl ? 'bg-green-50 border-green-200' : 'bg-secondary/20 hover:bg-secondary/30'}`}>
                                  {isUploading ? (
                                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                                  ) : uploadedImageUrl ? (
                                    <CheckCircle2 className="h-6 w-6 text-green-500" />
                                  ) : (
                                    <Upload className="h-6 w-6 text-muted-foreground" />
                                  )}
                                  <span className="text-xs mt-2">{uploadedImageUrl ? 'Change Image' : 'Click to Upload'}</span>
                               </div>
                               <IKUpload
                                 onUploadStart={() => setIsUploading(true)}
                                 onSuccess={onUploadSuccess}
                                 onError={onUploadError}
                                 className="hidden"
                               />
                            </label>
                          </div>
                        </ImageKitProvider>
                     </div>
                   </div>
                   <DialogFooter>
                     <Button type="submit" disabled={isUploading}>Save Product</Button>
                   </DialogFooter>
                 </form>
               </DialogContent>
             </Dialog>
          </div>
        </div>

        <Tabs defaultValue="products" className="space-y-8">
          <TabsList className="bg-white border p-1 rounded-xl h-auto flex flex-wrap">
            <TabsTrigger value="products" className="rounded-lg px-6 py-3 data-[state=active]:bg-accent data-[state=active]:text-white">Products</TabsTrigger>
            <TabsTrigger value="events" className="rounded-lg px-6 py-3 data-[state=active]:bg-accent data-[state=active]:text-white">Events</TabsTrigger>
            <TabsTrigger value="blogs" className="rounded-lg px-6 py-3 data-[state=active]:bg-accent data-[state=active]:text-white">Blogs</TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <Card className="border-none shadow-xl overflow-hidden">
              <Table>
                <TableHeader className="bg-secondary/50">
                  <TableRow>
                    <TableHead>Product Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="bg-white">
                  {isDataLoading ? (
                    <TableRow><TableCell colSpan={4} className="text-center py-10"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></TableCell></TableRow>
                  ) : products.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-bold text-accent">{p.name}</TableCell>
                      <TableCell className="capitalize">{p.category}</TableCell>
                      <TableCell>{p.price}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="icon" className="h-8 w-8 text-destructive" onClick={async () => { await deleteProduct(p.id); loadData(); }}><Trash className="h-4 w-4" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="events">
             <div className="flex justify-end mb-4">
               <Dialog open={isEventModalOpen} onOpenChange={setIsEventModalOpen}>
                 <DialogTrigger asChild>
                   <Button className="bg-accent text-white rounded-full"><Plus className="h-4 w-4 mr-2" /> Create Event</Button>
                 </DialogTrigger>
                 <DialogContent>
                   <form onSubmit={handleAddEvent} className="space-y-4">
                     <DialogHeader>
                       <DialogTitle>Schedule Workshop</DialogTitle>
                       <DialogDescription>Promote your next baking class.</DialogDescription>
                     </DialogHeader>
                     <div className="grid gap-4">
                       <div className="grid gap-2">
                         <Label htmlFor="title">Event Title</Label>
                         <Input id="title" name="title" required />
                       </div>
                       <div className="grid gap-2">
                         <Label htmlFor="date">Date</Label>
                         <Input id="date" name="date" required />
                       </div>
                       <div className="grid gap-2">
                         <Label htmlFor="time">Time</Label>
                         <Input id="time" name="time" placeholder="11:00 AM" required />
                       </div>
                       <div className="space-y-2">
                          <Label>Event Poster</Label>
                          <ImageKitProvider publicKey={publicKey} urlEndpoint={urlEndpoint} authenticator={authenticator}>
                            <label className="block cursor-pointer">
                               <div className={`border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center ${uploadedImageUrl ? 'bg-green-50 border-green-200' : 'bg-secondary/20'}`}>
                                  {isUploading ? <Loader2 className="h-6 w-6 animate-spin" /> : uploadedImageUrl ? <CheckCircle2 className="h-6 w-6 text-green-500" /> : <Upload className="h-6 w-6" />}
                                  <span className="text-xs mt-2">Upload Poster</span>
                               </div>
                               <IKUpload onUploadStart={() => setIsUploading(true)} onSuccess={onUploadSuccess} onError={onUploadError} className="hidden" />
                            </label>
                          </ImageKitProvider>
                       </div>
                     </div>
                     <DialogFooter>
                       <Button type="submit" disabled={isUploading}>Publish Event</Button>
                     </DialogFooter>
                   </form>
                 </DialogContent>
               </Dialog>
             </div>
             <Card className="border-none shadow-xl overflow-hidden">
                <Table>
                  <TableHeader className="bg-secondary/50">
                    <TableRow>
                      <TableHead>Event Title</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="bg-white">
                    {events.map((e) => (
                      <TableRow key={e.id}>
                        <TableCell className="font-bold text-accent">{e.title}</TableCell>
                        <TableCell>{e.date} at {e.time}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="icon" className="h-8 w-8 text-destructive" onClick={async () => { await deleteEvent(e.id); loadData(); }}><Trash className="h-4 w-4" /></Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
             </Card>
          </TabsContent>

          <TabsContent value="blogs">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="border-none shadow-xl">
                <CardHeader>
                  <CardTitle>AI Story Assistant</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Textarea placeholder="Topic..." value={blogContext} onChange={(e) => setBlogContext(e.target.value)} />
                  <Button onClick={handleAiDraft} disabled={isAiLoading} className="w-full">
                    {isAiLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Wand2 className="h-4 w-4 mr-2" />}
                    Generate Draft
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-none shadow-xl">
                <CardHeader><CardTitle>Blog Editor</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <Input placeholder="Blog Title" value={blogTitle} onChange={(e) => setBlogTitle(e.target.value)} />
                  <Textarea placeholder="Content..." className="min-h-[300px]" value={generatedBlog} onChange={(e) => setGeneratedBlog(e.target.value)} />
                  <Button onClick={handlePublishBlog} className="w-full">Publish Story</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
