'use server';

/**
 * @fileOverview A market insight AI agent for artisans.
 *
 * - getMarketInsights - A function that provides AI-driven market insights for artisans.
 * - GetMarketInsightsInput - The input type for the getMarketInsights function.
 * - GetMarketInsightsOutput - The return type for the getMarketInsights function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetMarketInsightsInputSchema = z.object({
  craftType: z.string().describe('The type of craft the artisan specializes in.'),
  location: z.string().describe('The artisan\\s primary market location (city, region).'),
  experienceYears: z.number().describe('The number of years of experience the artisan has.'),
  productDetails: z.string().describe('Detailed information about the artisan\\s products, including materials, unique features, and pricing.'),
});
export type GetMarketInsightsInput = z.infer<typeof GetMarketInsightsInputSchema>;

const GetMarketInsightsOutputSchema = z.object({
  pricingStrategy: z.string().describe('Recommended pricing strategies based on market analysis.'),
  targetAudience: z.string().describe('Analysis of the ideal target audience for the artisan\\s products.'),
  marketTrends: z.string().describe('Current and seasonal market trends relevant to the artisan\\s craft.'),
  competitionStrategy: z.string().describe('Strategies for competing in the current market landscape.'),
  onlineMarketingStrategies: z.string().describe('Recommended online marketing platforms and strategies.'),
  packagingPresentation: z.string().describe('Suggestions for product packaging and presentation to attract customers.'),
});
export type GetMarketInsightsOutput = z.infer<typeof GetMarketInsightsOutputSchema>;

export async function getMarketInsights(input: GetMarketInsightsInput): Promise<GetMarketInsightsOutput> {
  return getMarketInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getMarketInsightsPrompt',
  input: { schema: GetMarketInsightsInputSchema },
  output: { schema: GetMarketInsightsOutputSchema },
  prompt: `You are an expert market analyst specializing in handmade crafts. Provide actionable market insights for an artisan based on their craft type, location, experience, and product details.

Craft Type: {{{craftType}}}
Location: {{{location}}}
Experience: {{{experienceYears}}} years
Product Details: {{{productDetails}}}

Consider these aspects:
- Pricing Strategy: Analyze the product details and similar market offerings to suggest optimal pricing.
- Target Audience: Identify the demographic and psychographic characteristics of potential buyers.
- Market Trends: Highlight current and seasonal trends in the handmade craft market.
- Competition Strategy: Offer advice on differentiating from competitors.
- Online Marketing Strategies: Recommend the best online platforms for marketing and sales.
- Packaging & Presentation: Suggest attractive packaging and presentation ideas to enhance product appeal.

Format your response as follows:
Pricing Strategy: [Your analysis and recommendations]
Target Audience: [Your analysis and recommendations]
Market Trends: [Your analysis and recommendations]
Competition Strategy: [Your analysis and recommendations]
Online Marketing Strategies: [Your analysis and recommendations]
Packaging & Presentation: [Your analysis and recommendations]`,
});

const getMarketInsightsFlow = ai.defineFlow(
  {
    name: 'getMarketInsightsFlow',
    inputSchema: GetMarketInsightsInputSchema,
    outputSchema: GetMarketInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
