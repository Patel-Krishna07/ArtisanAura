'use client'
import {
  Lightbulb,
} from "lucide-react"
import { getMarketInsights, type GetMarketInsightsOutput } from "@/ai/flows/get-market-insights"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { user, products } from "@/lib/placeholder-data"
import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const initialState: { output: GetMarketInsightsOutput | null } = {
  output: null
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button disabled={pending} aria-disabled={pending} className="w-full sm:w-auto">
      <Lightbulb className="mr-2 h-4 w-4" />
      {pending ? 'Analyzing Market...' : 'Get Market Insights'}
    </Button>
  )
}

export default function MarketInsightsPage() {

  async function getInsightsAction(currentState: any, formData: FormData) {
    const data = Object.fromEntries(formData);
    const input = {
      craftType: data.craftType as string,
      location: data.location as string,
      experienceYears: Number(data.experienceYears),
      productDetails: data.productDetails as string,
    };
    const result = await getMarketInsights(input);
    return {
      output: result,
    }
  }

  const [state, formAction] = useActionState(getInsightsAction, initialState);

  return (
    <div className="grid flex-1 items-start gap-4 lg:gap-6">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg-col-span-1">
          <form action={formAction}>
            <Card>
              <CardHeader>
                <CardTitle>AI Market Insights</CardTitle>
                <CardDescription>
                  Provide details about your business to get AI-powered market analysis and strategic recommendations.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="craftType">Craft Type</Label>
                  <Input name="craftType" id="craftType" defaultValue={user.craftType} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="location">Primary Market Location</Label>
                  <Input name="location" id="location" defaultValue={user.location} />
                </div>
                 <div className="grid gap-2">
                  <Label htmlFor="experienceYears">Years of Experience</Label>
                  <Input name="experienceYears" id="experienceYears" type="number" defaultValue={user.experience} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="productDetails">Product Details</Label>
                  <Textarea name="productDetails" id="productDetails" placeholder="Describe your products, materials, and pricing..." defaultValue={products.map(p => `- ${p.name} (${p.category}, ₹${p.price.toLocaleString('en-IN')}): ${p.description}`).join('\n')} />
                </div>
              </CardContent>
              <CardFooter>
                <SubmitButton />
              </CardFooter>
            </Card>
          </form>
        </div>
        <div className="lg:col-span-2">
          <Card className="min-h-[60vh]">
            <CardHeader>
              <CardTitle>Market Analysis</CardTitle>
              <CardDescription>
                Your AI-generated market insights will appear here. Use this information to inform your business strategy.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {state.output ? (
                <Accordion type="multiple" className="w-full" defaultValue={['pricing', 'audience', 'trends']}>
                  <AccordionItem value="pricing">
                    <AccordionTrigger>Pricing Strategy</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none whitespace-pre-wrap">
                      <p>{state.output.pricingStrategy}</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="audience">
                    <AccordionTrigger>Target Audience</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none whitespace-pre-wrap">
                      <p>{state.output.targetAudience}</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="trends">
                    <AccordionTrigger>Market Trends</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none whitespace-pre-wrap">
                      <p>{state.output.marketTrends}</p>
                    </AccordionContent>
                  </AccordionItem>
                   <AccordionItem value="competition">
                    <AccordionTrigger>Competition Strategy</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none whitespace-pre-wrap">
                      <p>{state.output.competitionStrategy}</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="marketing">
                    <AccordionTrigger>Online Marketing Strategies</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none whitespace-pre-wrap">
                      <p>{state.output.onlineMarketingStrategies}</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="packaging">
                    <AccordionTrigger>Packaging & Presentation</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none whitespace-pre-wrap">
                      <p>{state.output.packagingPresentation}</p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              ) : (
                 <div className="flex items-center justify-center h-full text-muted-foreground">
                    <p>Your insights will appear here once generated.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
