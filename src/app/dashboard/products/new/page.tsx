import 'server-only'
import {
  ChevronLeft,
  Upload,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
import Link from "next/link"
import { generateProductDescription } from '@/ai/flows/generate-product-description'
import { ProductDescriptionForm } from "./product-description-form"

export default function NewProductPage() {
  
  async function generateDescriptionAction(currentState: any, formData: FormData) {
    'use server'
    const data = Object.fromEntries(formData);
    const input = {
        productName: data.name as string,
        category: data.category as string,
        price: Number(data.price),
        description: data['user-description'] as string,
        dimensions: data.dimensions as string,
        creationTime: data['creation-time'] as string,
    }
    const result = await generateProductDescription(input)
    return {
      ...currentState,
      aiDescription: result.productDescription,
    }
  }

  return (
    <div className="mx-auto grid max-w-[59rem] flex-1 auto-rows-max gap-4">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" className="h-7 w-7" asChild>
          <Link href="/dashboard/products"><ChevronLeft className="h-4 w-4" />
          <span className="sr-only">Back</span></Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          New Artisan Product
        </h1>
        <div className="hidden items-center gap-2 md:ml-auto md:flex">
          <Button variant="outline" size="sm">
            Discard
          </Button>
          <Button size="sm">Save Product</Button>
        </div>
      </div>
       <ProductDescriptionForm generateDescriptionAction={generateDescriptionAction} />
      <div className="flex items-center justify-center gap-2 md:hidden">
        <Button variant="outline" size="sm">
          Discard
        </Button>
        <Button size="sm">Save Product</Button>
      </div>
    </div>
  )
}
