'use server';
/**
 * @fileOverview AI-powered budget recommendation generator.
 *
 * - generateBudgetRecommendations - A function that generates budget recommendations based on spending habits.
 * - GenerateBudgetRecommendationsInput - The input type for the generateBudgetRecommendations function.
 * - GenerateBudgetRecommendationsOutput - The return type for the generateBudgetRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBudgetRecommendationsInputSchema = z.object({
  spendingData: z
    .string()
    .describe('A detailed log of the users past spending habits.'),
  financialGoals: z
    .string()
    .describe('The users stated financial goals, e.g. save for retirement.'),
});
export type GenerateBudgetRecommendationsInput = z.infer<
  typeof GenerateBudgetRecommendationsInputSchema
>;

const GenerateBudgetRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A set of personalized budget recommendations based on the users spending data and financial goals.'
    ),
});
export type GenerateBudgetRecommendationsOutput = z.infer<
  typeof GenerateBudgetRecommendationsOutputSchema
>;

export async function generateBudgetRecommendations(
  input: GenerateBudgetRecommendationsInput
): Promise<GenerateBudgetRecommendationsOutput> {
  return generateBudgetRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBudgetRecommendationsPrompt',
  input: {schema: GenerateBudgetRecommendationsInputSchema},
  output: {schema: GenerateBudgetRecommendationsOutputSchema},
  prompt: `You are a personal finance expert. Analyze the user's spending data and financial goals to provide personalized budget recommendations.

Spending Data: {{{spendingData}}}
Financial Goals: {{{financialGoals}}}

Provide recommendations on how the user can adjust their spending habits to better achieve their financial goals.`,
});

const generateBudgetRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateBudgetRecommendationsFlow',
    inputSchema: GenerateBudgetRecommendationsInputSchema,
    outputSchema: GenerateBudgetRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
