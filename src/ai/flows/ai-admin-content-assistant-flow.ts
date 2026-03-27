'use server';
/**
 * @fileOverview An AI assistant flow for generating various content types for bakery administration.
 *
 * - aiAdminContentAssistant - A function that handles content generation based on input context.
 * - AIAdminContentAssistantInput - The input type for the aiAdminContentAssistant function.
 * - AIAdminContentAssistantOutput - The return type for the aiAdminContentAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIAdminContentAssistantInputSchema = z.object({
  contentType: z.enum(['product', 'event', 'blog']).describe('The type of content to generate (e.g., product, event, blog).'),
  context: z.string().describe('The primary information or details for the AI to base its content generation on.').optional(),
  existingContent: z.string().describe('Optional: Existing draft content to refine or expand upon.').optional(),
});
export type AIAdminContentAssistantInput = z.infer<typeof AIAdminContentAssistantInputSchema>;

const AIAdminContentAssistantOutputSchema = z.object({
  generatedContent: z.string().describe('The AI-drafted content (product description, event details, or blog post).'),
});
export type AIAdminContentAssistantOutput = z.infer<typeof AIAdminContentAssistantOutputSchema>;

export async function aiAdminContentAssistant(input: AIAdminContentAssistantInput): Promise<AIAdminContentAssistantOutput> {
  return aiAdminContentAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminContentAssistantPrompt',
  input: { schema: AIAdminContentAssistantInputSchema },
  output: { schema: AIAdminContentAssistantOutputSchema },
  prompt: `You are an AI assistant for "Cravings Bake House", a bakery brand specializing in fresh, delicious, and aesthetically pleasing baked goods. Your goal is to help an administrator draft engaging content.

Generate content for the following type: {{{contentType}}}

{{#if (eq contentType "product")}}
  Draft a compelling and descriptive product description for a baked good. Highlight its key features, taste, and how it makes customers feel.
  Use the following information as context:
  Context: {{{context}}}
  {{#if existingContent}}
  Refine and expand upon this existing draft:
  Existing Draft: {{{existingContent}}}
  {{/if}}
  Ensure the tone is warm, inviting, and emphasizes "freshly baked happiness".
{{/if}}

{{#if (eq contentType "event")}}
  Draft engaging event details for an upcoming baking workshop or special offer. Include what the event is about, what participants will experience or gain, and a clear call to action.
  Use the following information as context:
  Context: {{{context}}}
  {{#if existingContent}}
  Refine and expand upon this existing draft:
  Existing Draft: {{{existingContent}}}
  {{/if}}
  The tone should be enthusiastic, informative, and encouraging participation.
{{/if}}

{{#if (eq contentType "blog")}}
  Draft an informative and captivating blog post. This could be a baking tip, a cake idea, or a story related to the bakery.
  Use the following information as context:
  Context: {{{context}}}
  {{#if existingContent}}
  Refine and expand upon this existing draft:
  Existing Draft: {{{existingContent}}}
  {{/if}}
  The tone should be friendly, knowledgeable, and engaging for readers.
{{/if}}

Output only the generated content in JSON format, specifically for the 'generatedContent' field.`,
});

const aiAdminContentAssistantFlow = ai.defineFlow(
  {
    name: 'aiAdminContentAssistantFlow',
    inputSchema: AIAdminContentAssistantInputSchema,
    outputSchema: AIAdminContentAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
