'use server';
/**
 * @fileOverview This file contains a Genkit flow that categorizes contact form messages and assigns a priority level.
 *
 * - categorizeContactFormMessage - A function that categorizes a contact form message and assigns a priority.
 * - CategorizeContactFormMessageInput - The input type for the categorizeContactFormMessage function.
 * - CategorizeContactFormMessageOutput - The return type for the categorizeContactFormMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeContactFormMessageInputSchema = z.object({
  message: z.string().describe('The content of the message from the contact form.'),
});
export type CategorizeContactFormMessageInput = z.infer<typeof CategorizeContactFormMessageInputSchema>;

const CategorizeContactFormMessageOutputSchema = z.object({
  category: z.string().describe('The category of the message (e.g., Job Opportunity, Collaboration, Inquiry).'),
  priority: z.string().describe('The priority level of the message (High, Medium, Low).'),
});
export type CategorizeContactFormMessageOutput = z.infer<typeof CategorizeContactFormMessageOutputSchema>;

export async function categorizeContactFormMessage(input: CategorizeContactFormMessageInput): Promise<CategorizeContactFormMessageOutput> {
  return categorizeContactFormMessageFlow(input);
}

const categorizeContactFormMessagePrompt = ai.definePrompt({
  name: 'categorizeContactFormMessagePrompt',
  input: {schema: CategorizeContactFormMessageInputSchema},
  output: {schema: CategorizeContactFormMessageOutputSchema},
  prompt: `You are an AI assistant specializing in categorizing messages received through a contact form.

  Analyze the message content and determine its category and priority.

  The possible categories are: Job Opportunity, Collaboration, Inquiry, Feedback, Other.
  The possible priority levels are: High, Medium, Low.

  Message: {{{message}}}

  Respond with a JSON object that contains the category and priority of the message.
  `,
});

const categorizeContactFormMessageFlow = ai.defineFlow(
  {
    name: 'categorizeContactFormMessageFlow',
    inputSchema: CategorizeContactFormMessageInputSchema,
    outputSchema: CategorizeContactFormMessageOutputSchema,
  },
  async input => {
    const {output} = await categorizeContactFormMessagePrompt(input);
    return output!;
  }
);
