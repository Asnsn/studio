'use server';
/**
 * @fileOverview A service order summarization AI flow.
 * 
 * - summarizeServiceOrder - A function that handles the summarization.
 * - SummarizeServiceOrderInput - The input type for the function.
 * - SummarizeServiceOrderOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const SummarizeServiceOrderInputSchema = z.object({
    text: z.string().describe('The service order text to summarize.'),
});

export const SummarizeServiceOrderOutputSchema = z.object({
    problem: z.string().describe('A brief summary of the main problem reported by the client.'),
    partsNeeded: z.string().describe('A list of potentially required parts or tools to fix the issue.'),
    urgency: z.string().describe('The urgency level of the service order (e.g., Low, Medium, High, Urgent).'),
});

export type SummarizeServiceOrderInput = z.infer<typeof SummarizeServiceOrderInputSchema>;
export type SummarizeServiceOrderOutput = z.infer<typeof SummarizeServiceOrderOutputSchema>;

const summarizePrompt = ai.definePrompt({
    name: 'summarizeServiceOrderPrompt',
    input: { schema: SummarizeServiceOrderInputSchema },
    output: { schema: SummarizeServiceOrderOutputSchema },
    prompt: `You are an expert maintenance technician. Your task is to analyze the following service order text and extract key information.

    Based on the text provided, identify:
    1.  The core problem.
    2.  A list of parts that might be needed for the repair.
    3.  The level of urgency.

    Service Order:
    {{{text}}}
    `,
});

const summarizeServiceOrderFlow = ai.defineFlow(
    {
        name: 'summarizeServiceOrderFlow',
        inputSchema: SummarizeServiceOrderInputSchema,
        outputSchema: SummarizeServiceOrderOutputSchema,
    },
    async (input) => {
        const { output } = await summarizePrompt(input);
        if (!output) {
            throw new Error('Failed to get a summary from the AI model.');
        }
        return output;
    }
);

export async function summarizeServiceOrder(input: SummarizeServiceOrderInput): Promise<SummarizeServiceOrderOutput> {
    return summarizeServiceOrderFlow(input);
}
