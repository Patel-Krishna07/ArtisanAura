'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating craft stories and marketing content for artisans.
 *
 * It includes:
 * - `generateCraftStoryAndMarketingContent`: The main function to trigger the flow.
 * - `CraftStoryAndMarketingContentInput`: The input type for the function.
 * - `CraftStoryAndMarketingContentOutput`: The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CraftStoryAndMarketingContentInputSchema = z.object({
  craftType: z.string().describe('The type of craft the artisan specializes in.'),
  artisanBackground: z.string().describe('Background information about the artisan.'),
  productDetails: z.string().describe('Details about the artisan products.'),
  targetAudience: z.string().describe('Description of the target audience.'),
});

export type CraftStoryAndMarketingContentInput = z.infer<
  typeof CraftStoryAndMarketingContentInputSchema
>;

const CraftStoryAndMarketingContentOutputSchema = z.object({
  craftStory: z.string().describe('A compelling story about the artisan craft.'),
  elevatorPitch: z.string().describe('A concise and persuasive elevator pitch.'),
  websiteBio: z.string().describe('A detailed biography for the artisan website.'),
  emailMarketingContent: z.string().describe('Engaging content for email marketing campaigns.'),
  socialMediaPosts: z
    .array(z.string())
    .describe('Five social media post ideas with descriptions and hashtags.'),
});

export type CraftStoryAndMarketingContentOutput = z.infer<
  typeof CraftStoryAndMarketingContentOutputSchema
>;

export async function generateCraftStoryAndMarketingContent(
  input: CraftStoryAndMarketingContentInput
): Promise<CraftStoryAndMarketingContentOutput> {
  return generateCraftStoryAndMarketingContentFlow(input);
}

const craftStoryAndMarketingContentPrompt = ai.definePrompt({
  name: 'craftStoryAndMarketingContentPrompt',
  input: {schema: CraftStoryAndMarketingContentInputSchema},
  output: {schema: CraftStoryAndMarketingContentOutputSchema},
  prompt: `You are an expert marketing assistant helping artisans promote their craft.

  Based on the information provided, generate the following:

  Craft Story: A captivating and unique story about the artisan's craft, origin, and inspiration.
  Elevator Pitch: A short, attention-grabbing elevator pitch to quickly explain the artisan's work.
  Website Bio: A longer, more detailed biography suitable for the artisan's website.
  Email Marketing Content: Example content for engaging potential customers through email.
  Social Media Posts: Five distinct social media post ideas, including descriptions and relevant hashtags, to promote the artisan's products.

  Consider the artisan's background, the details of their products, and their target audience to tailor the content effectively.

  Here is the artisan information:
  Craft Type: {{{craftType}}}
  Artisan Background: {{{artisanBackground}}}
  Product Details: {{{productDetails}}}
  Target Audience: {{{targetAudience}}}
  `,
});

const generateCraftStoryAndMarketingContentFlow = ai.defineFlow(
  {
    name: 'generateCraftStoryAndMarketingContentFlow',
    inputSchema: CraftStoryAndMarketingContentInputSchema,
    outputSchema: CraftStoryAndMarketingContentOutputSchema,
  },
  async input => {
    const {output} = await craftStoryAndMarketingContentPrompt(input);
    return output!;
  }
);
