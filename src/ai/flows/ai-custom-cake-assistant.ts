'use server';
/**
 * @fileOverview An AI assistant that helps customers articulate their custom cake vision.
 *
 * - aiCustomCakeAssistant - A function that processes customer input for a custom cake.
 * - AICustomCakeAssistantInput - The input type for the aiCustomCakeAssistant function.
 * - AICustomCakeAssistantOutput - The return type for the aiCustomCakeAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICustomCakeAssistantInputSchema = z.object({
  customerName: z.string().describe("The customer's full name."),
  customerPhone: z.string().describe("The customer's contact phone number."),
  initialCakeVision: z
    .string()
    .describe("The customer's initial description of their custom cake idea."),
  designReferenceDataUri:
    z.string()
      .optional()
      .describe(
        "An optional photo of a design reference, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
      ),
});
export type AICustomCakeAssistantInput = z.infer<
  typeof AICustomCakeAssistantInputSchema
>;

const AICustomCakeAssistantOutputSchema = z.object({
  structuredCakeRequest: z.object({
    customerName: z.string().describe("The customer's full name."),
    customerPhone: z.string().describe("The customer's contact phone number."),
    occasion:
      z.string().describe(
        "The occasion for the cake (e.g., 'Birthday', 'Wedding', 'Anniversary', 'Kids Party', 'Engagement', 'Other')."
      ),
    cakeTheme:
      z.string().describe(
        "The theme or style of the cake (e.g., 'Superhero', 'Floral', 'Minimalist', 'Cartoon Character', 'Elegant')."
      ),
    designDescription:
      z.string().describe(
        "A detailed text description of the desired look, colors, decorations, and any specific elements."
      ),
    flavorDetails:
      z.string().describe(
        "Preferences for cake flavor, filling, and frosting. Include any dietary restrictions."
      ),
    servingSizeEstimate:
      z.string().describe(
        "Estimated number of servings or the desired size/tiers of the cake (e.g., '10-12 people', 'Small (6-inch)', 'Large (3-tier)')."
      ),
    specialRequests:
      z.string().describe(
        "Any other specific requests, delivery notes, or unique requirements."
      ),
    aiClarificationNotes:
      z.string().describe(
        "Notes from the AI if it needed to make assumptions, or if further clarification might be beneficial for the bakery."
      ),
  }),
});
export type AICustomCakeAssistantOutput = z.infer<
  typeof AICustomCakeAssistantOutputSchema
>;

export async function aiCustomCakeAssistant(
  input: AICustomCakeAssistantInput
): Promise<AICustomCakeAssistantOutput> {
  return aiCustomCakeAssistantFlow(input);
}

const aiCustomCakeAssistantPrompt = ai.definePrompt({
  name: 'aiCustomCakeAssistantPrompt',
  input: {schema: AICustomCakeAssistantInputSchema},
  output: {schema: AICustomCakeAssistantOutputSchema},
  prompt: `You are an AI assistant for 'Cravings Bake House', helping customers articulate their custom cake vision into a clear, comprehensive request for our bakers.
The customer has provided the following initial vision. Your task is to extract and structure this information into the specified JSON format.
If a design reference image is provided, carefully analyze it and incorporate its details into the designDescription. If no image is provided, state 'No image reference provided.' within the aiClarificationNotes.
If certain details are not explicitly mentioned in the customer's input, use your best judgment to fill them in reasonably or state that they are 'Not specified' within the aiClarificationNotes.
Aim to create a detailed and actionable request for the bakery. Ensure all fields in the output schema are populated.

Customer Name: {{{customerName}}}
Customer Phone: {{{customerPhone}}}
Customer's Initial Cake Vision: {{{initialCakeVision}}}
{{#if designReferenceDataUri}}
Design Reference Image: {{media url=designReferenceDataUri}}
{{/if}}
`,
});

const aiCustomCakeAssistantFlow = ai.defineFlow(
  {
    name: 'aiCustomCakeAssistantFlow',
    inputSchema: AICustomCakeAssistantInputSchema,
    outputSchema: AICustomCakeAssistantOutputSchema,
  },
  async (input) => {
    const {output} = await aiCustomCakeAssistantPrompt(input);
    return output!;
  }
);
