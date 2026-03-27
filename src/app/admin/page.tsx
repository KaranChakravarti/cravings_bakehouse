
"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Edit, Trash, LayoutDashboard, Package, Calendar as CalendarIcon, FileText, Wand2, Loader2 } from "lucide-react"
import { aiAdminContentAssistant } from "@/ai/flows/ai-admin-content-assistant-flow"
import { useToast } from "@/hooks/use-toast"

export default function AdminDashboard() {
  const { toast } = useToast()
  const [isAiLoading, setIsAiLoading] = React.useState(false)
  const [blogContext, setBlogContext] = React.useState("")
  const [generatedBlog, setGeneratedBlog] = React.useState("")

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
          <Button className="bg-primary hover:bg-primary/90 rounded-full font-bold">
            <Plus className="h-4 w-4 mr-2" /> Add New Product
          </Button>
        </div>

        <Tabs defaultValue="products" className="space-y-8">
          <TabsList className="bg-white border p-1 rounded-xl h-auto flex flex-wrap">
            <TabsTrigger value="products" className="flex items-center gap-2 rounded-lg px-6 py-3 data-[state=active]:bg-accent data-[state=active]:text-white">
              <Package className="h-4 w-4" /> Products
            </TabsTrigger>
            <TabsTrigger value="events" className="flex items-center gap-2 rounded-lg px-6 py-3 data-[state=active]:bg-accent data-[state=active]:text-white">
              <CalendarIcon className="h-4 w-4" /> Events
            </TabsTrigger>
            <TabsTrigger value="blogs" className="flex items-center gap-2 rounded-lg px-6 py-3 data-[state=active]:bg-accent data-[state=active]:text-white">
              <FileText className="h-4 w-4" /> Blogs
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
                  {[
                    { name: "Chocolate Truffle Cake", cat: "Cakes", price: "₹1,200" },
                    { name: "Butter Croissant", cat: "Pastries", price: "₹120" },
                    { name: "Vanilla Cupcake", cat: "Cupcakes", price: "₹95" },
                  ].map((p, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-bold text-accent">{p.name}</TableCell>
                      <TableCell>{p.cat}</TableCell>
                      <TableCell className="font-mono">{p.price}</TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="outline" size="icon" className="h-8 w-8 text-blue-600"><Edit className="h-4 w-4" /></Button>
                        <Button variant="outline" size="icon" className="h-8 w-8 text-destructive"><Trash className="h-4 w-4" /></Button>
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
                  <CardTitle className="font-headline text-2xl text-accent">Create Blog Post</CardTitle>
                  <CardDescription>Use AI to draft an engaging baking story.</CardDescription>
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
                    Generate Draft with AI
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-accent">Editor</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input placeholder="Blog Title" className="font-bold text-lg" />
                  <Textarea
                    placeholder="Content will appear here..."
                    className="min-h-[300px]"
                    value={generatedBlog}
                    onChange={(e) => setGeneratedBlog(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" className="rounded-full">Save Draft</Button>
                    <Button className="bg-accent hover:bg-accent/90 text-white rounded-full">Publish Now</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="events">
             <Card className="border-none shadow-xl p-12 text-center space-y-4">
                <CalendarIcon className="h-12 w-12 mx-auto text-primary" />
                <h3 className="text-2xl font-headline font-bold text-accent">Event Management</h3>
                <p className="text-muted-foreground font-body">Manage your workshops and special bakery events here.</p>
                <Button className="rounded-full bg-primary">Create New Event</Button>
             </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
