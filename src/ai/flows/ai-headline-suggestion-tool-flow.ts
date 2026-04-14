'use server';
/**
 * @fileOverview This file provides an AI tool for generating headline suggestions for news articles.
 *
 * - suggestHeadlines - A function that generates a list of headline suggestions.
 * - SuggestHeadlinesInput - The input type for the suggestHeadlines function.
 * - SuggestHeadlinesOutput - The return type for the suggestHeadlines function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestHeadlinesInputSchema = z.object({
  articleContent: z.string().describe('The full content of the news article for which to generate headlines.'),
});
export type SuggestHeadlinesInput = z.infer<typeof SuggestHeadlinesInputSchema>;

const SuggestHeadlinesOutputSchema = z.object({
  headlines: z
    .array(z.string())
    .describe('A list of 3-5 concise and engaging headline suggestions for the article.'),
});
export type SuggestHeadlinesOutput = z.infer<typeof SuggestHeadlinesOutputSchema>;

export async function suggestHeadlines(
  input: SuggestHeadlinesInput
): Promise<SuggestHeadlinesOutput> {
  return suggestHeadlinesFlow(input);
}

const suggestHeadlinesPrompt = ai.definePrompt({
  name: 'suggestHeadlinesPrompt',
  input: {schema: SuggestHeadlinesInputSchema},
  output: {schema: SuggestHeadlinesOutputSchema},
  prompt: `You are a professional news editor. Your task is to generate 3-5 concise and engaging headline suggestions for the following news article. The headlines should accurately reflect the content and be designed to attract readers.

Article Content:
---
{{{articleContent}}}
---`,
});

const suggestHeadlinesFlow = ai.defineFlow(
  {
    name: 'suggestHeadlinesFlow',
    inputSchema: SuggestHeadlinesInputSchema,
    outputSchema: SuggestHeadlinesOutputSchema,
  },
  async input => {
    const {output} = await suggestHeadlinesPrompt(input);
    return output!;
  }
);
