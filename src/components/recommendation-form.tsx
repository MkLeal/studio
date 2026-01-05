'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { getRecommendations } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ProfessionalCard } from './professional-card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertTriangle, Bot, Loader2, Sparkles } from 'lucide-radix';
import { allAvailability, allSkills } from '@/lib/data';
import { Checkbox } from './ui/checkbox';
import { ScrollArea } from './ui/scroll-area';
import { Skeleton } from './ui/skeleton';

const formSchema = z.object({
  jobDescription: z.string().min(20, 'Please provide a more detailed job description.'),
  skills: z.array(z.string()).refine(value => value.some(item => item), {
    message: 'You have to select at least one skill.',
  }),
  availability: z.string().min(1, 'Please select an availability option.'),
  location: z.string().min(2, 'Please provide a location.'),
});

const initialState = {
  professionals: [],
  error: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Finding Professionals...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Get Recommendations
        </>
      )}
    </Button>
  );
}

export function RecommendationForm() {
  const [state, formAction] = useFormState(getRecommendations, initialState);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobDescription: '',
      skills: [],
      availability: '',
      location: '',
    },
  });

  const { pending } = useFormStatus();


  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Bot className="h-6 w-6" /> AI Recommendation Tool
            </CardTitle>
            <CardDescription>
              Describe your job posting, and our AI will find the best professionals for you.
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form action={formAction} className="space-y-6">
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="jobDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Job Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Seeking a caregiver for an elderly patient with mobility issues..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="skills"
                  render={() => (
                     <FormItem>
                        <FormLabel>Required Skills</FormLabel>
                        <ScrollArea className="h-32 rounded-md border">
                            <div className="p-4">
                            {allSkills.map((item) => (
                                <FormField
                                key={item}
                                control={form.control}
                                name="skills"
                                render={({ field }) => {
                                    return (
                                    <FormItem
                                        key={item}
                                        className="flex flex-row items-start space-x-3 space-y-0"
                                    >
                                        <FormControl>
                                        <Checkbox
                                            checked={field.value?.includes(item)}
                                            onCheckedChange={(checked) => {
                                            return checked
                                                ? field.onChange([...field.value, item])
                                                : field.onChange(
                                                    field.value?.filter(
                                                    (value) => value !== item
                                                    )
                                                )
                                            }}
                                        />
                                        </FormControl>
                                        <FormLabel className="font-normal">
                                        {item}
                                        </FormLabel>
                                    </FormItem>
                                    )
                                }}
                                />
                            ))}
                            </div>
                        </ScrollArea>
                        <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="availability"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Availability</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Weekday mornings" {...field} />
                      </FormControl>
                       <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Brooklyn, NY" {...field} />
                      </FormControl>
                       <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <SubmitButton />
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>

      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold font-headline mb-4">Recommended Professionals</h2>
        {state.error && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}
        {pending && (
          <div className="grid md:grid-cols-2 gap-6">
            {[...Array(2)].map((_, i) => (
              <Card key={i}>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Skeleton className="h-16 w-16 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
        
        {!pending && state.professionals.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6 animate-in fade-in-50">
            {state.professionals.map(prof => (
              <ProfessionalCard key={prof.id} professional={prof} />
            ))}
          </div>
        )}

        {!pending && state.professionals.length === 0 && !state.error && (
            <div className="border-2 border-dashed rounded-lg p-12 text-center text-muted-foreground">
                <Sparkles className="mx-auto h-12 w-12" />
                <h3 className="mt-4 text-lg font-semibold">Ready to find your match?</h3>
                <p>Fill out the form to get started.</p>
            </div>
        )}
      </div>
    </div>
  );
}
