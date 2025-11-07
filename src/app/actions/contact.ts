'use server';

import { z } from 'zod';
import {
  categorizeContactFormMessage,
  type CategorizeContactFormMessageOutput,
} from '@/ai/flows/categorize-contact-form-messages';

const FormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type FormState = {
  status: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
  result?: CategorizeContactFormMessageOutput;
};

export async function submitContactForm(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: 'Invalid form data. Please check your inputs.',
    };
  }
  
  try {
    const result = await categorizeContactFormMessage({
      message: validatedFields.data.message,
    });

    // Here you would typically save the message and categorization to a database
    console.log('Contact form submitted:', validatedFields.data);
    console.log('AI categorization:', result);

    return {
      status: 'success',
      message: 'Message sent successfully!',
      result: result,
    };
  } catch (error) {
    console.error('Error processing contact form:', error);
    return {
      status: 'error',
      message: 'An unexpected error occurred. Please try again.',
    };
  }
}
