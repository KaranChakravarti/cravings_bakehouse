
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
import { Plus, Trash, LayoutDashboard, Wand2, Loader2, RefreshCw, Upload, CheckCircle2, Calendar, FileText, ShoppingBag, LogOut } from "lucide-react"
import { aiAdminContentAssistant } from "@/ai/flows/ai-admin-content-assistant-flow"
import { useToast } from "@/hooks/use-toast"
import { getProducts, getEvents, getBlogs, addProduct, addEvent, addBlog, deleteProduct, deleteEvent, deleteBlog } from "@/app/actions/db-actions"
import { logoutAdmin } from "@/app/actions/auth-actions"

// Resilient dynamic imports for ImageKit components
const ImageKitProvider = dynamic(
  () => import("imagekitio-next").then((mod: any) => {
    const component = mod.ImageKitProvider || mod.default?.ImageKitProvider || mod.ImageKitContext?.Provider || mod.IKContext?.Provider || mod.default?.IKContext?.Provider;
    return component;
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
      toast({ title: "Missing Information", description: "Title and content are required.", variant: "destructive" })
      return
    }

    try {
      await addBlog({
        title: blogTitle,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        content: generatedBlog,
        image_id: uploadedImageUrl || "blog-1"
      })
      toast({ title: "Blog Published!" })
      setBlogTitle("")
      setGeneratedBlog("")
      setBlogContext("")
      setUploadedImageUrl(null)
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
    <div className="min-h-screen bg-secondary/10 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-accent p-4 rounded-2xl text-white shadow-xl">
              <LayoutDashboard className="h-8 w-8" />
            </div>
            <div>
              <h1 className="font-headline text-4xl font-bold text-accent">Admin Console</h1>
              <p className="text-muted-foreground font-body">Manage Cravings Bake House content.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="outline" onClick={loadData} disabled={isDataLoading} className="rounded-full bg-white">
                <RefreshCw className={`h-4 w-4 mr-2 ${isDataLoading ? 'animate-spin' : ''}`} /> Sync Data
             </Button>
             <Button variant="destructive" onClick={() => logoutAdmin()} className="rounded-full shadow-lg">
                <LogOut className="h-4 w-4 mr-2" /> Logout
             </Button>
          </div>
        </div>

        <Tabs defaultValue="products" className="space-y-8">
          <TabsList className="bg-white/50 backdrop-blur-sm border p-1 rounded-2xl h-auto flex flex-wrap shadow-sm">
            <TabsTrigger value="products" className="rounded-xl px-8 py-3 data-[state=active]:bg-accent data-[state=active]:text-white flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" /> Products
            </TabsTrigger>
            <TabsTrigger value="events" className="rounded-xl px-8 py-3 data-[state=active]:bg-accent data-[state=active]:text-white flex items-center gap-2">
              <Calendar className="h-4 w-4" /> Events
            </TabsTrigger>
            <TabsTrigger value="blogs" className="rounded-xl px-8 py-3 data-[state=active]:bg-accent data-[state=active]:text-white flex items-center gap-2">
              <FileText className="h-4 w-4" /> Blogs
            </TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-accent">Menu Items</h2>
              <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary hover:bg-primary/90 rounded-full font-bold shadow-lg">
                    <Plus className="h-4 w-4 mr-2" /> Add New Product
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <form onSubmit={handleAddProduct} className="space-y-4">
                    <DialogHeader>
                      <DialogTitle>Add New Product</DialogTitle>
                      <DialogDescription>Fill in the details for your new menu item.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="name">Product Name</Label>
                        <Input id="name" name="name" required />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="category">Category</Label>
                        <Select name="category" defaultValue="cakes">
                          <SelectContent>
                            <SelectItem value="cakes">Cakes</SelectItem>
                            <SelectItem value="pastries">Pastries</SelectItem>
                            <SelectItem value="cupcakes">Cupcakes</SelectItem>
                            <SelectItem value="brownies">Brownies</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="price">Price (e.g., ₹1,200)</Label>
                        <Input id="price" name="price" placeholder="₹" required />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" name="description" />
                      </div>
                      <div className="space-y-2">
                        <Label>Product Image</Label>
                        <ImageKitProvider publicKey={publicKey} urlEndpoint={urlEndpoint} authenticator={authenticator}>
                          <div className="flex flex-col gap-2">
                            <label className="cursor-pointer group">
                               <div className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all ${uploadedImageUrl ? 'bg-green-50 border-green-200' : 'bg-secondary/20 border-primary/20 hover:border-primary group-hover:bg-secondary/30'}`}>
                                  {isUploading ? (
                                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                  ) : uploadedImageUrl ? (
                                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                                  ) : (
                                    <Upload className="h-8 w-8 text-muted-foreground" />
                                  )}
                                  <span className="text-sm mt-2 font-medium">{uploadedImageUrl ? 'Image Uploaded' : 'Click to Upload Image'}</span>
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
                      <Button type="submit" className="w-full" disabled={isUploading}>
                        {isUploading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                        Save Product
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
            <Card className="border-none shadow-2xl rounded-2xl overflow-hidden">
              <Table>
                <TableHeader className="bg-secondary/30">
                  <TableRow>
                    <TableHead className="font-bold">Item Name</TableHead>
                    <TableHead className="font-bold">Category</TableHead>
                    <TableHead className="font-bold">Price</TableHead>
                    <TableHead className="text-right font-bold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="bg-white">
                  {isDataLoading ? (
                    <TableRow><TableCell colSpan={4} className="text-center py-20"><Loader2 className="h-10 w-10 animate-spin mx-auto text-primary" /></TableCell></TableRow>
                  ) : products.length === 0 ? (
                    <TableRow><TableCell colSpan={4} className="text-center py-20 text-muted-foreground">No products found.</TableCell></TableRow>
                  ) : products.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-bold text-accent">{p.name}</TableCell>
                      <TableCell className="capitalize">{p.category}</TableCell>
                      <TableCell>{p.price}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive hover:bg-destructive/10" onClick={async () => { await deleteProduct(p.id); loadData(); }}>
                          <Trash className="h-5 w-5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-6">
             <div className="flex justify-between items-center">
               <h2 className="text-2xl font-bold text-accent">Upcoming Workshops & Events</h2>
               <Dialog open={isEventModalOpen} onOpenChange={setIsEventModalOpen}>
                 <DialogTrigger asChild>
                   <Button className="bg-accent text-white rounded-full font-bold shadow-lg">
                     <Plus className="h-4 w-4 mr-2" /> Create Event
                   </Button>
                 </DialogTrigger>
                 <DialogContent>
                   <form onSubmit={handleAddEvent} className="space-y-4">
                     <DialogHeader>
                       <DialogTitle>New Event Details</DialogTitle>
                       <DialogDescription>Promote a workshop or seasonal sale.</DialogDescription>
                     </DialogHeader>
                     <div className="grid gap-4 py-4">
                       <div className="grid gap-2">
                         <Label htmlFor="title">Event Title</Label>
                         <Input id="title" name="title" required />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="date">Date</Label>
                          <Input id="date" name="date" placeholder="May 20, 2024" required />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="time">Time</Label>
                          <Input id="time" name="time" placeholder="2:00 PM" required />
                        </div>
                       </div>
                       <div className="space-y-2">
                          <Label>Event Poster</Label>
                          <ImageKitProvider publicKey={publicKey} urlEndpoint={urlEndpoint} authenticator={authenticator}>
                            <label className="block cursor-pointer">
                               <div className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all ${uploadedImageUrl ? 'bg-green-50 border-green-200' : 'bg-secondary/20 border-primary/20 hover:border-primary'}`}>
                                  {isUploading ? <Loader2 className="h-8 w-8 animate-spin" /> : uploadedImageUrl ? <CheckCircle2 className="h-8 w-8 text-green-500" /> : <Upload className="h-8 w-8" />}
                                  <span className="text-sm mt-2">{uploadedImageUrl ? 'Poster Uploaded' : 'Upload Poster'}</span>
                               </div>
                               <IKUpload onUploadStart={() => setIsUploading(true)} onSuccess={onUploadSuccess} onError={onUploadError} className="hidden" />
                            </label>
                          </ImageKitProvider>
                       </div>
                     </div>
                     <DialogFooter>
                       <Button type="submit" className="w-full" disabled={isUploading}>Publish Event</Button>
                     </DialogFooter>
                   </form>
                 </DialogContent>
               </Dialog>
             </div>
             <Card className="border-none shadow-2xl rounded-2xl overflow-hidden">
                <Table>
                  <TableHeader className="bg-secondary/30">
                    <TableRow>
                      <TableHead className="font-bold">Event Title</TableHead>
                      <TableHead className="font-bold">Schedule</TableHead>
                      <TableHead className="text-right font-bold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="bg-white">
                    {isDataLoading ? (
                      <TableRow><TableCell colSpan={3} className="text-center py-20"><Loader2 className="h-10 w-10 animate-spin mx-auto text-primary" /></TableCell></TableRow>
                    ) : events.length === 0 ? (
                      <TableRow><TableCell colSpan={3} className="text-center py-20 text-muted-foreground">No events scheduled.</TableCell></TableRow>
                    ) : events.map((e) => (
                      <TableRow key={e.id}>
                        <TableCell className="font-bold text-accent">{e.title}</TableCell>
                        <TableCell>{e.date} at {e.time}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive hover:bg-destructive/10" onClick={async () => { await deleteEvent(e.id); loadData(); }}>
                            <Trash className="h-5 w-5" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
             </Card>
          </TabsContent>

          {/* Blogs Tab */}
          <TabsContent value="blogs" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="border-none shadow-2xl rounded-2xl overflow-hidden">
                <CardHeader className="bg-accent text-white">
                  <CardTitle className="flex items-center gap-2"><Wand2 className="h-6 w-6" /> AI Story Assistant</CardTitle>
                  <CardDescription className="text-white/80">Let AI help you draft a captivating blog post.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="blogContext">What's the topic?</Label>
                    <Textarea 
                      id="blogContext"
                      placeholder="e.g. Tips for baking the perfect red velvet cake..." 
                      className="min-h-[120px] bg-secondary/10"
                      value={blogContext} 
                      onChange={(e) => setBlogContext(e.target.value)} 
                    />
                  </div>
                  <Button onClick={handleAiDraft} disabled={isAiLoading} className="w-full h-12 text-lg font-bold">
                    {isAiLoading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <Wand2 className="h-5 w-5 mr-2" />}
                    Draft Story
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-2xl rounded-2xl overflow-hidden">
                <CardHeader className="bg-primary text-white">
                  <CardTitle>Content Editor</CardTitle>
                  <CardDescription className="text-white/80">Refine and publish your blog post.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-4">
                    <div className="grid gap-2">
                      <Label htmlFor="blogTitle">Headline</Label>
                      <Input id="blogTitle" placeholder="Catchy title..." value={blogTitle} onChange={(e) => setBlogTitle(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="blogContent">Story Body</Label>
                      <Textarea 
                        id="blogContent"
                        placeholder="Write your story here..." 
                        className="min-h-[200px]" 
                        value={generatedBlog} 
                        onChange={(e) => setGeneratedBlog(e.target.value)} 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Blog Header Image</Label>
                      <ImageKitProvider publicKey={publicKey} urlEndpoint={urlEndpoint} authenticator={authenticator}>
                        <label className="block cursor-pointer">
                          <div className={`border-2 border-dashed rounded-xl p-4 flex items-center justify-center gap-3 transition-all ${uploadedImageUrl ? 'bg-green-50 border-green-200' : 'bg-secondary/20 border-primary/20'}`}>
                            {isUploading ? <Loader2 className="h-5 w-5 animate-spin" /> : uploadedImageUrl ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : <Upload className="h-5 w-5" />}
                            <span className="text-sm font-medium">{uploadedImageUrl ? 'Header Image Ready' : 'Add Cover Image'}</span>
                          </div>
                          <IKUpload onUploadStart={() => setIsUploading(true)} onSuccess={onUploadSuccess} onError={onUploadError} className="hidden" />
                        </label>
                      </ImageKitProvider>
                    </div>
                  </div>
                  <Button onClick={handlePublishBlog} className="w-full h-12 bg-accent hover:bg-accent/90 text-white text-lg font-bold" disabled={isUploading}>
                    Publish Post
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-accent">Published Stories</h2>
              <Card className="border-none shadow-2xl rounded-2xl overflow-hidden">
                <Table>
                  <TableHeader className="bg-secondary/30">
                    <TableRow>
                      <TableHead className="font-bold">Title</TableHead>
                      <TableHead className="font-bold">Date Published</TableHead>
                      <TableHead className="text-right font-bold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="bg-white">
                    {isDataLoading ? (
                      <TableRow><TableCell colSpan={3} className="text-center py-10"><Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" /></TableCell></TableRow>
                    ) : blogs.length === 0 ? (
                      <TableRow><TableCell colSpan={3} className="text-center py-10 text-muted-foreground">No blog posts yet.</TableCell></TableRow>
                    ) : blogs.map((b) => (
                      <TableRow key={b.id}>
                        <TableCell className="font-bold text-accent">{b.title}</TableCell>
                        <TableCell>{b.date}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive hover:bg-destructive/10" onClick={async () => { await deleteBlog(b.id); loadData(); }}>
                            <Trash className="h-5 w-5" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
