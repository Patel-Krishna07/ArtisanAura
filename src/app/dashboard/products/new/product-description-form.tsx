'use client'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Bot, Upload, X } from "lucide-react"
import { useActionState, useState, useRef } from "react"
import { useFormStatus } from 'react-dom'
import Image from "next/image"

const initialState = {
  aiDescription: '',
}

function GenerateButton() {
  const { pending } = useFormStatus()
  return (
    <Button size="sm" type="submit" name="intent" value="generate" aria-disabled={pending} disabled={pending} className="gap-1">
      <Bot className="h-3.5 w-3.5" />
      {pending ? "Generating..." : "Generate with AI"}
    </Button>
  )
}

export function ProductDescriptionForm({ generateDescriptionAction }: { generateDescriptionAction: (state: any, data: FormData) => Promise<any> }) {
  const [state, formAction] = useActionState(generateDescriptionAction, initialState);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    handleFileChange(file);
  };

  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0] || null;
    if (fileInputRef.current) {
        const dataTransfer = new DataTransfer();
        if (file) {
            dataTransfer.items.add(file);
        }
        fileInputRef.current.files = dataTransfer.files;
    }
    handleFileChange(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
      <div className="grid gap-4 lg:grid-cols-8 mt-4">
        <div className="grid auto-rows-max items-start gap-4 lg:col-span-5 lg:gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Product Details</CardTitle>
              <CardDescription>
                Fill in the details of your new product.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    className="w-full"
                    defaultValue="Hand-painted Ceramic Mug"
                  />
                </div>
                 <div className="grid gap-3">
                  <Label htmlFor="user-description">Key Features & Inspiration</Label>
                  <Textarea
                    id="user-description"
                    name="user-description"
                    defaultValue="Inspired by spring wildflowers. Made with stoneware clay, hand-painted with underglaze. Food-safe and microwave-safe."
                    placeholder="Describe the materials, techniques, and inspiration for your product. This will be used by the AI."
                  />
                </div>
                 <div className="grid gap-3">
                  <Label htmlFor="description">AI-Generated Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    readOnly
                    value={state.aiDescription}
                    placeholder="Your AI-generated description will appear here..."
                    className="bg-secondary"
                  />
                </div>
                 <div className="flex items-center">
                    <GenerateButton />
                </div>
              </div>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Additional Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-3">
                <div className="grid gap-3">
                  <Label htmlFor="price">Price</Label>
                  <Input id="price" name="price" type="number" defaultValue="45" />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="dimensions">Dimensions</Label>
                  <Input id="dimensions" name="dimensions" type="text" defaultValue={`4" H x 3.5" W`} />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="creation-time">Creation Time</Label>
                  <Input id="creation-time" name="creation-time" type="text" defaultValue="5 hours" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="grid auto-rows-max items-start gap-4 lg:col-span-3 lg:gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Product Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="category">Category</Label>
                  <Select name="category">
                    <SelectTrigger
                      id="category"
                      aria-label="Select category"
                    >
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pottery">Pottery</SelectItem>
                      <SelectItem value="jewelry">Jewelry</SelectItem>
                      <SelectItem value="painting">Painting</SelectItem>
                      <SelectItem value="textiles">Textiles</SelectItem>
                      <SelectItem value="woodwork">Woodwork</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>Product Images</CardTitle>
              <CardDescription>
                Upload images for your product.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                ref={fileInputRef}
                type="file"
                name="product-image"
                className="hidden"
                accept="image/*"
                onChange={onFileSelect}
              />
              {imagePreview ? (
                <div className="relative group">
                  <Image
                    src={imagePreview}
                    alt="Product preview"
                    width={200}
                    height={200}
                    className="w-full h-48 object-cover rounded-md"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={removeImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`grid h-48 w-full cursor-pointer grid-cols-1 items-center justify-center rounded-md border-2 border-dashed  text-center transition-colors ${isDragging ? 'border-primary bg-primary/10' : 'border-muted-foreground/25 bg-secondary'}`}
                >
                  <div className="text-muted-foreground">
                    <Upload className="mx-auto h-8 w-8" />
                    <p className="mt-2 text-sm">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs">PNG, JPG, GIF up to 10MB</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
  )
}
