import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getProducts } from "@/lib/database";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Phone, MessageCircle } from "lucide-react";
import { RupeeIcon } from "@/components/rupee-icon";

export default async function MarketplacePage() {
  const products = await getProducts();
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1">
        <div className="container px-4 md:px-6 py-8">
          <div className="space-y-2 mb-8">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              Marketplace
            </h1>
            <p className="text-muted-foreground md:text-xl/relaxed">
              Discover unique, handcrafted goods from talented artisans around the country.
            </p>
          </div>

          <div className="mb-6 flex flex-col md:flex-row gap-4">
            <Input placeholder="Search for products..." className="max-w-xs" />
            <div className="flex gap-4">
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pottery">Pottery</SelectItem>
                  <SelectItem value="jewelry">Jewelry</SelectItem>
                  <SelectItem value="painting">Painting</SelectItem>
                  <SelectItem value="textiles">Textiles</SelectItem>
                  <SelectItem value="woodwork">Woodwork</SelectItem>
                </SelectContent>
              </Select>
               <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by price" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="low"><div className="flex items-center"><RupeeIcon className="h-4 w-4 mr-2" />0 - <RupeeIcon className="h-4 w-4 mx-2" />5000</div></SelectItem>
                    <SelectItem value="medium"><div className="flex items-center"><RupeeIcon className="h-4 w-4 mr-2" />5000 - <RupeeIcon className="h-4 w-4 mx-2" />15000</div></SelectItem>
                    <SelectItem value="high"><div className="flex items-center"><RupeeIcon className="h-4 w-4 mr-2" />15000+</div></SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Separator className="my-8"/>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="flex flex-col group overflow-hidden">
                <CardHeader className="p-0">
                  <div className="aspect-[4/3] relative overflow-hidden">
                     <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover rounded-t-lg transition-transform duration-300 ease-in-out group-hover:scale-105"
                      data-ai-hint={product.imageHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4 flex-1">
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                  <p className="font-bold text-xl mt-2 flex items-center"><RupeeIcon className="h-5 w-5 mr-1"/>{product.price.toLocaleString('en-IN')}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex justify-between items-center">
                   <p className="text-xs text-muted-foreground">Contact Artisan</p>
                   <div className="flex gap-2">
                     <Button variant="outline" size="icon">
                       <Phone className="h-4 w-4" />
                     </Button>
                      <Button variant="outline" size="icon">
                       <MessageCircle className="h-4 w-4" />
                     </Button>
                   </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
