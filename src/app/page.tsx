import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Paintbrush, Lightbulb, BarChart, Bot } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { placeholderImages } from '@/lib/placeholder-data';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Empower Your Craft with the Spark of AI
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    ArtisanAura provides you with AI-powered tools to tell your story, market your products, and gain valuable market insights. Focus on your craft, we&apos;ll handle the rest.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/signup">Join as an Artisan</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/marketplace">Explore the Marketplace</Link>
                  </Button>
                </div>
              </div>
              <Image
                src={placeholderImages.hero.imageUrl}
                width={600}
                height={400}
                alt="Artisan at work"
                data-ai-hint={placeholderImages.hero.imageHint}
                className="mx-auto aspect-[3/2] overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Tools to Elevate Your Artistry</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From creating compelling product descriptions to understanding market trends, our AI assistant is here to help you succeed.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2 mt-12">
              <div className="grid gap-1">
                 <Card>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Bot className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline">AI-Powered Descriptions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Effortlessly generate captivating product descriptions that highlight the unique story and craftsmanship behind each piece.
                    </p>
                  </CardContent>
                </Card>
              </div>
               <div className="grid gap-1">
                 <Card>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Paintbrush className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline">Craft Your Story</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                     Develop a compelling brand narrative with our AI assistant, creating everything from your bio to engaging social media content.
                    </p>
                  </CardContent>
                </Card>
              </div>
               <div className="grid gap-1">
                 <Card>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <BarChart className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline">Market Insights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Gain a competitive edge with AI-driven analysis on pricing, target audiences, and the latest market trends for your craft.
                    </p>
                  </CardContent>
                </Card>
              </div>
               <div className="grid gap-1">
                 <Card>
                  <CardHeader className="flex flex-row items-center gap-4">
                     <div className="bg-primary/10 p-3 rounded-full">
                       <Lightbulb className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline">Showcase Your Products</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      An elegant and easy-to-use platform to upload, manage, and display your products to a community of art lovers.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Ready to Amplify Your Art?</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join a community of creators and let our AI tools help you shine. Sign up today and start building your brand.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <Button asChild size="lg" className="w-full">
                <Link href="/signup">Get Started Now</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 ArtisanAura. All rights reserved.</p>
      </footer>
    </div>
  );
}
