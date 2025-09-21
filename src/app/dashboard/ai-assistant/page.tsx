'use client'
import {
  Bot,
} from "lucide-react"
import { generateCraftStoryAndMarketingContent, type CraftStoryAndMarketingContentOutput } from "@/ai/flows/generate-craft-story-marketing"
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
import { Separator } from "@/components/ui/separator"

const initialState: { output: CraftStoryAndMarketingContentOutput | null } = {
  output: null
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button disabled={pending} aria-disabled={pending} className="w-full sm:w-auto">
      <Bot className="mr-2 h-4 w-4" />
      {pending ? 'Generating Content...' : 'Generate Marketing Content'}
    </Button>
  )
}

export default function AiAssistantPage() {

  async function generateContentAction(currentState: any, formData: FormData) {
    const data = Object.fromEntries(formData);
    const input = {
      craftType: data.craftType as string,
      artisanBackground: data.artisanBackground as string,
      productDetails: data.productDetails as string,
      targetAudience: data.targetAudience as string,
    };
    const result = await generateCraftStoryAndMarketingContent(input);
    return {
      output: result,
    }
  }

  const [state, formAction] = useActionState(generateContentAction, initialState);

  return (
    <div className="grid flex-1 items-start gap-4 lg:gap-6">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <form action={formAction}>
            <Card>
              <CardHeader>
                <CardTitle>AI Marketing Assistant</CardTitle>
                <CardDescription>
                  Provide details about your craft, and our AI will generate marketing materials to help you grow.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="craftType">Craft Type</Label>
                  <Input name="craftType" id="craftType" defaultValue={user.craftType} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="artisanBackground">Your Background & Inspiration</Label>
                  <Textarea name="artisanBackground" id="artisanBackground" placeholder="Tell us about your journey as an artisan..." defaultValue={user.bio} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="productDetails">Product Details</Label>
                  <Textarea name="productDetails" id="productDetails" placeholder="Describe the kind of products you create..." defaultValue={products.map(p => `- ${p.name}: ${p.description}`).join('\n')} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="targetAudience">Target Audience</Label>
                  <Input name="targetAudience" id="targetAudience" placeholder="e.g., Home decorators, eco-conscious buyers" defaultValue="People who appreciate handmade, unique items and nature-inspired art." />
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
              <CardTitle>Generated Content</CardTitle>
              <CardDescription>
                Your AI-generated marketing content will appear here. Copy, paste, and adapt it for your brand.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {state.output ? (
                <Accordion type="multiple" className="w-full" defaultValue={['story', 'social']}>
                  <AccordionItem value="story">
                    <AccordionTrigger>Craft Story</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none">
                      <p>{state.output.craftStory}</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="pitch">
                    <AccordionTrigger>Elevator Pitch</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none">
                      <p>{state.output.elevatorPitch}</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="bio">
                    <AccordionTrigger>Website Bio</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none">
                      <p>{state.output.websiteBio}</p>
                    </AccordionContent>
                  </AccordionItem>
                   <AccordionItem value="email">
                    <AccordionTrigger>Email Marketing Content</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none whitespace-pre-wrap">
                      <p>{state.output.emailMarketingContent}</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="social">
                    <AccordionTrigger>Social Media Post Ideas</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4">
                      {state.output.socialMediaPosts.map((post, index) => (
                        <div key={index}>
                           <p className="text-sm text-muted-foreground whitespace-pre-wrap">{post}</p>
                           {index < state.output.socialMediaPosts.length - 1 && <Separator className="my-4"/>}
                        </div>
                      ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              ) : (
                 <div className="flex items-center justify-center h-full text-muted-foreground">
                    <p>Your content will appear here once generated.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
