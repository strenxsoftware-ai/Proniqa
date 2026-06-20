'use server';
/**
 * @fileOverview An AI-powered tool that recommends artificial jewelry based on an outfit photo and description.
 *
 * - recommendJewelryForOutfit - A function that handles the jewelry recommendation process.
 * - AISparkleStylistOutfitRecommendationInput - The input type for the recommendJewelryForOutfit function.
 * - AISparkleStylistOutfitRecommendationOutput - The return type for the recommendJewelryForOutfit function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AISparkleStylistOutfitRecommendationInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the user's outfit, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  outfitDescription: z
    .string()
    .describe('A detailed description of the user\'s outfit, including color, neckline, and style.'),
});
export type AISparkleStylistOutfitRecommendationInput = z.infer<
  typeof AISparkleStylistOutfitRecommendationInputSchema
>;

const AISparkleStylistOutfitRecommendationOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      jewelryName: z.string().describe('The name or type of the recommended jewelry piece.'),
      reason: z
        .string()
        .describe(
          'The detailed reason for the recommendation, explaining how it complements the outfit\'s color, neckline, and style.'
        ),
    })
  ).describe('A list of artificial jewelry recommendations for the given outfit.'),
});
export type AISparkleStylistOutfitRecommendationOutput = z.infer<
  typeof AISparkleStylistOutfitRecommendationOutputSchema
>;

export async function recommendJewelryForOutfit(
  input: AISparkleStylistOutfitRecommendationInput
): Promise<AISparkleStylistOutfitRecommendationOutput> {
  return aiSparkleStylistOutfitRecommendationFlow(input);
}

const aiSparkleStylistPrompt = ai.definePrompt({
  name: 'aiSparkleStylistOutfitRecommendationPrompt',
  input: { schema: AISparkleStylistOutfitRecommendationInputSchema },
  output: { schema: AISparkleStylistOutfitRecommendationOutputSchema },
  prompt: `You are an AI Sparkle Stylist, an expert in artificial jewelry fashion. Your goal is to provide perfect jewelry recommendations that complement a user's outfit.\n\nThe user will provide a photo of their outfit and a detailed description. Analyze the outfit's color palette, neckline, overall style (e.g., casual, formal, bohemian, minimalist), and any other relevant details to suggest suitable artificial jewelry.\n\nProvide 2-3 distinct recommendations. For each recommendation, suggest a specific type or name of jewelry (e.g., "Delicate Gold Layered Necklace", "Chunky Silver Hoop Earrings") and provide a clear, detailed reason explaining why it complements the outfit based on its color, neckline, and style.\n\nOutfit Description: {{{outfitDescription}}}\nOutfit Photo: {{media url=photoDataUri}}`,
});

const aiSparkleStylistOutfitRecommendationFlow = ai.defineFlow(
  {
    name: 'aiSparkleStylistOutfitRecommendationFlow',
    inputSchema: AISparkleStylistOutfitRecommendationInputSchema,
    outputSchema: AISparkleStylistOutfitRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await aiSparkleStylistPrompt(input);
    return output!;
  }
);
