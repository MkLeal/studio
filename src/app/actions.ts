'use server';

import { recommendProfessionals, RecommendProfessionalsInput } from '@/ai/flows/job-recommendation-tool';
import { professionals } from '@/lib/data';
import type { Professional } from '@/lib/types';

type FormState = {
    professionals: Professional[];
    error?: string;
};

// A simple hashing function to create a deterministic-ish ID from a string
function simpleHash(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash);
}

export async function getRecommendations(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const jobDescription = formData.get('jobDescription') as string;
  const skills = formData.getAll('skills') as string[];
  const availability = formData.get('availability') as string;
  const location = formData.get('location') as string;

  const input: RecommendProfessionalsInput = {
    jobDescription,
    skills,
    availability,
    location,
  };

  try {
    // In a real application, the AI would use a database of professionals.
    // Since we only have a few mock professionals, we will augment the AI response
    // with our mock data to ensure we can display results.
    const { recommendedProfessionals } = await recommendProfessionals(input);
    
    const augmentedProfessionals: Professional[] = recommendedProfessionals.map((rec) => {
      // Find a mock professional to pair with the AI recommendation.
      // This is a simplified matching logic for demonstration.
      const hash = simpleHash(rec.professionalId);
      const mockProfessional = professionals[hash % professionals.length];
      
      return {
        ...mockProfessional,
        id: rec.professionalId,
        name: rec.name,
        matchReason: rec.matchReason,
      };
    });

    // To ensure we always have some results for the demo.
    if (augmentedProfessionals.length === 0) {
        const fallbackProfessional = {
            ...professionals[0],
            id: 'fallback-1',
            name: 'Ana Silva (Example)',
            matchReason: 'This is a sample recommendation. The AI model found this professional to be a strong match based on their extensive experience and skill overlap.'
        }
         return { professionals: [fallbackProfessional] };
    }

    return { professionals: augmentedProfessionals };
  } catch (e: any) {
    console.error(e);
    return { professionals: [], error: 'Failed to get recommendations. Please try again.' };
  }
}
