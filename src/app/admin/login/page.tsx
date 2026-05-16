
"use client"

import * as React from "react"
import { loginAdmin } from "@/app/actions/auth-actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Lock, User, AlertCircle, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function AdminLoginPage() {
  const [error, setError] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    const result = await loginAdmin(formData)
    
    if (result?.error) {
      setError(result.error)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/20 px-4">
      <Card className="w-full max-w-md shadow-2xl border-none rounded-3xl overflow-hidden">
        <CardHeader className="bg-accent text-white p-8 text-center space-y-2">
          <div className="mx-auto bg-white/20 p-3 rounded-full w-fit mb-2">
            <Lock className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="font-headline text-3xl">Admin Access</CardTitle>
          <CardDescription className="text-white/80">Please enter your credentials to manage Cravings Bake House.</CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-6 bg-white">
          {error && (
            <Alert variant="destructive" className="rounded-xl bg-destructive/10 border-destructive/20 text-destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="username" 
                  name="username" 
                  placeholder="Admin Username" 
                  className="pl-10 h-12 bg-secondary/10 border-secondary focus:ring-primary rounded-xl"
                  required 
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="password" 
                  name="password" 
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-10 h-12 bg-secondary/10 border-secondary focus:ring-primary rounded-xl"
                  required 
                />
              </div>
            </div>
            <Button 
              type="submit" 
              className="w-full h-12 text-lg font-bold rounded-xl bg-accent hover:bg-accent/90 shadow-lg" 
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : null}
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
