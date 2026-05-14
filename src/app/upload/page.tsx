
"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, Upload, CheckCircle2, AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

// Resilient dynamic imports for ImageKit components
const ImageKitProvider = dynamic(
  () => import("imagekitio-next").then((mod: any) => {
    const component = mod.ImageKitProvider || mod.default?.ImageKitProvider || mod.IKContext || mod.default?.IKContext;
    // If it's a Context object, we need its Provider component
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
    return { 
      signature: data.signature, 
      token: data.token, 
      expire: data.expire 
    };
  } catch (error: any) {
    throw new Error(`Authentication request failed: ${error.message}`);
  }
};

export default function UploadPage() {
  const { toast } = useToast()
  const [isUploading, setIsUploading] = React.useState(false)
  const [uploadedUrl, setUploadedUrl] = React.useState<string | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  const onError = (err: any) => {
    console.error("Upload Error:", err)
    setError(err.message || "An error occurred during upload")
    setIsUploading(false)
    toast({
      title: "Upload Failed",
      description: err.message || "Failed to upload image to ImageKit",
      variant: "destructive"
    })
  }

  const onSuccess = (res: any) => {
    setUploadedUrl(res.url)
    setIsUploading(false)
    setError(null)
    toast({
      title: "Upload Successful",
      description: "Your image has been uploaded to ImageKit.",
    })
  }

  const onUploadStart = () => {
    setIsUploading(true)
    setError(null)
    setUploadedUrl(null)
  }

  return (
    <div className="container mx-auto px-4 py-20 max-w-2xl">
      <Card className="shadow-2xl border-none">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="font-headline text-3xl text-accent">ImageKit Upload</CardTitle>
          <CardDescription className="font-body text-lg">
            Upload images directly to your ImageKit media library.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          <ImageKitProvider
            publicKey={publicKey}
            urlEndpoint={urlEndpoint}
            authenticator={authenticator}
          >
            <div className="flex flex-col items-center justify-center">
              <label 
                htmlFor="ik-upload-input" 
                className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-3xl transition-all ${
                  isUploading ? "bg-muted cursor-not-allowed border-muted-foreground/30" : "bg-secondary/20 hover:bg-secondary/30 border-primary/30 hover:border-primary"
                }`}
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
                  {isUploading ? (
                    <>
                      <Loader2 className="w-12 h-12 mb-4 text-primary animate-spin" />
                      <p className="text-lg font-bold text-accent">Uploading to ImageKit...</p>
                    </>
                  ) : uploadedUrl ? (
                    <>
                      <CheckCircle2 className="w-12 h-12 mb-4 text-green-500" />
                      <p className="text-lg font-bold text-accent">Upload Complete!</p>
                    </>
                  ) : error ? (
                    <>
                      <AlertCircle className="w-12 h-12 mb-4 text-destructive" />
                      <p className="text-lg font-bold text-destructive">Upload Error</p>
                      <p className="text-sm text-muted-foreground mt-2">{error}</p>
                    </>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 mb-4 text-primary" />
                      <p className="text-xl font-bold text-accent">Select an image</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Supported formats: JPEG, PNG, WEBP
                      </p>
                    </>
                  )}
                </div>
                <IKUpload
                  id="ik-upload-input"
                  fileName="bakery-upload.png"
                  onError={onError}
                  onSuccess={onSuccess}
                  onUploadStart={onUploadStart}
                  className="hidden"
                  disabled={isUploading}
                />
              </label>
            </div>
          </ImageKitProvider>

          {uploadedUrl && (
            <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
              <h3 className="font-headline text-xl font-bold text-accent text-center">Preview</h3>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <Image 
                  src={uploadedUrl} 
                  alt="Uploaded preview" 
                  fill 
                  className="object-cover"
                />
              </div>
              <div className="p-4 bg-muted rounded-xl flex flex-col gap-2">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Image URL</p>
                <code className="text-[10px] break-all bg-background p-2 rounded border">{uploadedUrl}</code>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => {
                    navigator.clipboard.writeText(uploadedUrl);
                    toast({ title: "Copied!", description: "URL copied to clipboard." });
                  }}
                >
                  Copy URL
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
