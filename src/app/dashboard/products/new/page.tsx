import 'server-only'
import {
  ChevronLeft
} from "lucide-react"
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { generateProductDescription } from '@/ai/flows/generate-product-description'
import { ProductDescriptionForm } from "./product-description-form"
import { addProduct } from '@/lib/database';
import type { Product } from '@/lib/placeholder-data';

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

  async function saveProductAction(formData: FormData) {
    'use server'
    const newProduct: Omit<Product, 'id'> = {
      name: formData.get('name') as string,
      category: formData.get('category') as Product['category'],
      price: Number(formData.get('price')),
      description: formData.get('description') as string,
      dimensions: formData.get('dimensions') as string,
      creationTime: formData.get('creation-time') as string,
      // For now, using placeholder images. A file upload solution would be needed.
      imageUrl: 'https://picsum.photos/seed/newproduct/400/300',
      imageHint: 'new product',
      artisanId: 'artisan-1',
    };
    await addProduct(newProduct);
    revalidatePath('/dashboard/products');
    redirect('/dashboard/products');
  }

  return (
    <div className="mx-auto grid max-w-[59rem] flex-1 auto-rows-max gap-4">
      <form action={saveProductAction}>
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" className="h-7 w-7" asChild>
            <Link href="/dashboard/products"><ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Back</span></Link>
          </Button>
          <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
            New Artisan Product
          </h1>
          <div className="hidden items-center gap-2 md:ml-auto md:flex">
            <Button variant="outline" size="sm" type="reset">
              Discard
            </Button>
            <Button size="sm" type="submit">Save Product</Button>
          </div>
        </div>
        <ProductDescriptionForm generateDescriptionAction={generateDescriptionAction} />
        <div className="flex items-center justify-center gap-2 md:hidden mt-4">
          <Button variant="outline" size="sm" type="reset">
            Discard
          </Button>
          <Button size="sm" type="submit">Save Product</Button>
        </div>
      </form>
    </div>
  )
}
