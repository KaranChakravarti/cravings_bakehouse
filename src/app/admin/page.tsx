"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash, LayoutDashboard, Package, Calendar as CalendarIcon, FileText, Wand2, Loader2, RefreshCw } from "lucide-react"
import { aiAdminContentAssistant } from "@/ai/flows/ai-admin-content-assistant-flow"
import { useToast } from "@/hooks/use-toast"
import { getProducts, getEvents, getBlogs, addProduct, addEvent, addBlog, deleteProduct, deleteEvent, deleteBlog } from "@/app/actions/db-actions"

export default function AdminDashboard() {
  const { toast } = useToast()
  const [isAiLoading, setIsAiLoading] = React.useState(false)
  const [isDataLoading, setIsDataLoading] = React.useState(true)
  
  const [products, setProducts] = React.useState<any[]>([])
  const [events, setEvents] = React.useState<any[]>([])
  const [blogs, setBlogs] = React.useState<any[]>([])

  // AI Blog States
  const [blogContext, setBlogContext] = React.useState("")
  const [generatedBlog, setGeneratedBlog] = React.useState("")
  const [blogTitle, setBlogTitle] = React.useState("")

  // Modals
  const [isProductModalOpen, setIsProductModalOpen] = React.useState(false)
  const [isEventModalOpen, setIsEventModalOpen] = React.useState(false)

  const loadData = async () => {
    setIsDataLoading(true)
    try {
      const [p, e, b] = await Promise.all([getProducts(), getEvents(), getBlogs()])
      setProducts(p)
      setEvents(e)
      setBlogs(b)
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
      toast({ title: "Draft Generated!", description: "AI has drafted your blog post content." })
    } catch (error) {
      toast({ title: "AI Error", description: "Could not generate content.", variant: "destructive" })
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
      image_id: "cake6" // Standard fallback for now
    }

    try {
      await addProduct(productData)
      toast({ title: "Success", description: "Product added to the bakery database." })
      setIsProductModalOpen(false)
      loadData()
    } catch (error) {
      toast({ title: "Error", description: "Could not add product.", variant: "destructive" })
    }
  }

  const handleAddEvent = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const eventData = {
      title: formData.get("title") as string,
      date: formData.get("date") as string,
      time: formData.get("time") as string,
      image_id: "workshop-1"
    }

    try {
      await addEvent(eventData)
      toast({ title: "Success", description: "Event published." })
      setIsEventModalOpen(false)
      loadData()
    } catch (error) {
      toast({ title: "Error", description: "Could not add event.", variant: "destructive" })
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
        image_id: "blog-1"
      })
      toast({ title: "Blog Published!", description: "Your story is now live." })
      setBlogTitle("")
      setGeneratedBlog("")
      setBlogContext("")
      loadData()
    } catch (error) {
      toast({ title: "Error", description: "Failed to publish blog.", variant: "destructive" })
    }
  }

  const handleDeleteProduct = async (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id)
      loadData()
      toast({ title: "Deleted", description: "Product removed." })
    }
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
              <p className="text-muted-foreground font-body">Manage your products, events, and stories.</p>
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
                 <form onSubmit={handleAddProduct}>
                   <DialogHeader>
                     <DialogTitle>Add New Product</DialogTitle>
                     <DialogDescription>Add a sweet treat to your menu catalog.</DialogDescription>
                   </DialogHeader>
                   <div className="grid gap-4 py-4">
                     <div className="grid gap-2">
                       <Label htmlFor="name">Product Name</Label>
                       <Input id="name" name="name" placeholder="e.g. Belgian Truffle Cake" required />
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
                       <Label htmlFor="price">Price (with currency symbol)</Label>
                       <Input id="price" name="price" placeholder="₹1,200" required />
                     </div>
                     <div className="grid gap-2">
                       <Label htmlFor="description">Short Description</Label>
                       <Textarea id="description" name="description" placeholder="Describe the flavors..." />
                     </div>
                   </div>
                   <DialogFooter>
                     <Button type="submit">Save Product</Button>
                   </DialogFooter>
                 </form>
               </DialogContent>
             </Dialog>
          </div>
        </div>

        <Tabs defaultValue="products" className="space-y-8">
          <TabsList className="bg-white border p-1 rounded-xl h-auto flex flex-wrap">
            <TabsTrigger value="products" className="flex items-center gap-2 rounded-lg px-6 py-3 data-[state=active]:bg-accent data-[state=active]:text-white">
              <Package className="h-4 w-4" /> Products ({products.length})
            </TabsTrigger>
            <TabsTrigger value="events" className="flex items-center gap-2 rounded-lg px-6 py-3 data-[state=active]:bg-accent data-[state=active]:text-white">
              <CalendarIcon className="h-4 w-4" /> Events ({events.length})
            </TabsTrigger>
            <TabsTrigger value="blogs" className="flex items-center gap-2 rounded-lg px-6 py-3 data-[state=active]:bg-accent data-[state=active]:text-white">
              <FileText className="h-4 w-4" /> Blogs ({blogs.length})
            </TabsTrigger>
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
                  ) : products.length === 0 ? (
                    <TableRow><TableCell colSpan={4} className="text-center py-10">No products found.</TableCell></TableRow>
                  ) : products.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-bold text-accent">{p.name}</TableCell>
                      <TableCell className="capitalize">{p.category}</TableCell>
                      <TableCell className="font-mono">{p.price}</TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="outline" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDeleteProduct(p.id)}><Trash className="h-4 w-4" /></Button>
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
                  <CardTitle className="font-headline text-2xl text-accent">AI Story Assistant</CardTitle>
                  <CardDescription>Draft an engaging baking story with AI help.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Briefly describe the topic</Label>
                    <Textarea
                      placeholder="E.g. The benefits of using high quality cocoa butter..."
                      value={blogContext}
                      onChange={(e) => setBlogContext(e.target.value)}
                      className="min-h-[100px]"
                    />
                  </div>
                  <Button
                    onClick={handleAiDraft}
                    disabled={isAiLoading}
                    className="w-full bg-primary hover:bg-primary/90 text-white rounded-full"
                  >
                    {isAiLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Wand2 className="h-4 w-4 mr-2" />}
                    Generate Draft
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-accent">Blog Editor</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input 
                    placeholder="Blog Title" 
                    className="font-bold text-lg" 
                    value={blogTitle}
                    onChange={(e) => setBlogTitle(e.target.value)}
                  />
                  <Textarea
                    placeholder="Content will appear here..."
                    className="min-h-[300px]"
                    value={generatedBlog}
                    onChange={(e) => setGeneratedBlog(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <Button 
                      className="bg-accent hover:bg-accent/90 text-white rounded-full"
                      onClick={handlePublishBlog}
                    >
                      Publish Story
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8 border-none shadow-xl overflow-hidden">
               <Table>
                <TableHeader className="bg-secondary/50">
                  <TableRow>
                    <TableHead>Blog Title</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="bg-white">
                  {blogs.map((b) => (
                    <TableRow key={b.id}>
                      <TableCell className="font-bold text-accent">{b.title}</TableCell>
                      <TableCell>{b.date}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="icon" className="h-8 w-8 text-destructive" onClick={async () => { await deleteBlog(b.id); loadData(); }}><Trash className="h-4 w-4" /></Button>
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
                   <form onSubmit={handleAddEvent}>
                     <DialogHeader>
                       <DialogTitle>Schedule Workshop/Event</DialogTitle>
                       <DialogDescription>Promote your next baking class.</DialogDescription>
                     </DialogHeader>
                     <div className="grid gap-4 py-4">
                       <div className="grid gap-2">
                         <Label htmlFor="title">Event Title</Label>
                         <Input id="title" name="title" required />
                       </div>
                       <div className="grid gap-2">
                         <Label htmlFor="date">Date (e.g. Oct 12, 2024)</Label>
                         <Input id="date" name="date" required />
                       </div>
                       <div className="grid gap-2">
                         <Label htmlFor="time">Time</Label>
                         <Input id="time" name="time" placeholder="11:00 AM - 1:00 PM" required />
                       </div>
                     </div>
                     <DialogFooter>
                       <Button type="submit">Publish Event</Button>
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
        </Tabs>
      </div>
    </div>
  )
}
