'use server';
/**
 * @fileOverview AI-powered tagline generator for SaaS products.
 *
 * - generateProductTagline - Generates a product tagline.
 * - GenerateProductTaglineInput - Input type for the tagline generation.
 * - GenerateProductTaglineOutput - Output type for the tagline generation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductTaglineInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productDescription: z.string().describe('A brief description of the product.'),
});
export type GenerateProductTaglineInput = z.infer<typeof GenerateProductTaglineInputSchema>;

const GenerateProductTaglineOutputSchema = z.object({
  tagline: z.string().describe('A compelling tagline for the product.'),
});
export type GenerateProductTaglineOutput = z.infer<typeof GenerateProductTaglineOutputSchema>;

export async function generateProductTagline(input: GenerateProductTaglineInput): Promise<GenerateProductTaglineOutput> {
  return generateProductTaglineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductTaglinePrompt',
  input: {schema: GenerateProductTaglineInputSchema},
  output: {schema: GenerateProductTaglineOutputSchema},
  prompt: `You are a marketing expert specializing in creating catchy and emotionally resonant taglines for SaaS products.

  Given the following product name and description, generate a compelling tagline that captures user attention and highlights emotional triggers. The tagline should be concise, memorable, and relevant to the product's core value proposition.

  Product Name: {{{productName}}}
  Product Description: {{{productDescription}}}

  Tagline:`,
});

const generateProductTaglineFlow = ai.defineFlow(
  {
    name: 'generateProductTaglineFlow',
    inputSchema: GenerateProductTaglineInputSchema,
    outputSchema: GenerateProductTaglineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
