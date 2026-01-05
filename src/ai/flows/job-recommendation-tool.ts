'use server';
/**
 * @fileOverview A job recommendation AI agent.
 *
 * - recommendProfessionals - A function that handles the professional recommendation process for a job posting.
 * - RecommendProfessionalsInput - The input type for the recommendProfessionals function.
 * - RecommendProfessionalsOutput - The return type for the recommendProfessionals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendProfessionalsInputSchema = z.object({
  jobDescription: z.string().describe('The description of the job posting, including requirements, skills needed, and location.'),
  skills: z.array(z.string()).describe('A list of required skills for the job.'),
  availability: z.string().describe('The required availability for the job (e.g., days of the week, time of day).'),
  location: z.string().describe('The location of the job (e.g., city, neighborhood).'),
});
export type RecommendProfessionalsInput = z.infer<typeof RecommendProfessionalsInputSchema>;

const RecommendedProfessionalSchema = z.object({
  professionalId: z.string().describe('The ID of the recommended professional.'),
  name: z.string().describe('The name of the recommended professional.'),
  matchReason: z.string().describe('The reason why this professional is a good match for the job.'),
});

const RecommendProfessionalsOutputSchema = z.object({
  recommendedProfessionals: z.array(RecommendedProfessionalSchema).describe('A list of recommended professionals for the job posting.'),
});
export type RecommendProfessionalsOutput = z.infer<typeof RecommendProfessionalsOutputSchema>;

export async function recommendProfessionals(input: RecommendProfessionalsInput): Promise<RecommendProfessionalsOutput> {
  return recommendProfessionalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendProfessionalsPrompt',
  input: {schema: RecommendProfessionalsInputSchema},
  output: {schema: RecommendProfessionalsOutputSchema},
  prompt: `You are an AI assistant helping home care companies find suitable professionals for their job postings.

  Given the following job description, required skills, availability, and location, recommend a list of professionals who would be a good fit for the job.

  Job Description: {{{jobDescription}}}
  Required Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Availability: {{{availability}}}
  Location: {{{location}}}

  Consider skills, availability, and location when making your recommendations. Explain why each professional is a good match in the matchReason field.

  Your response should be a JSON object with a "recommendedProfessionals" field containing an array of recommended professionals.
  `,
});

const recommendProfessionalsFlow = ai.defineFlow(
  {
    name: 'recommendProfessionalsFlow',
    inputSchema: RecommendProfessionalsInputSchema,
    outputSchema: RecommendProfessionalsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
