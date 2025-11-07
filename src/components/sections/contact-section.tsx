'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect } from 'react';

import { Section } from '@/components/section';
import { useLanguage } from '@/contexts/language-context';
import { submitContactForm } from '@/app/actions/contact';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2, Send, CheckCircle, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ContactSection() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const FormSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email." }),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }),
  });
  
  type FormValues = z.infer<typeof FormSchema>;

  const [state, formAction] = useFormState(submitContactForm, { status: 'idle' });

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  useEffect(() => {
    if (state.status === 'success') {
      toast({
        title: t('contactSuccessTitle'),
        description: (
          <div>
            <p>{t('contactSuccessDescription')}</p>
            <p className="mt-2 text-sm">
              <span className="font-semibold">{t('contactCategory')}:</span> {state.result?.category}
            </p>
            <p className="text-sm">
              <span className="font-semibold">{t('contactPriority')}:</span> {state.result?.priority}
            </p>
          </div>
        ),
      });
      form.reset();
    } else if (state.status === 'error') {
      toast({
        variant: 'destructive',
        title: t('contactErrorTitle'),
        description: state.message || t('contactErrorDescription'),
      });
    }
  }, [state, t, toast, form]);
  
  function SubmitButton() {
    const { pending } = useFormStatus();
    return (
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {t('contactSubmitting')}
          </>
        ) : (
          <>
            {t('contactSubmit')}
            <Send className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
    );
  }

  return (
    <Section
      id="contact"
      title={t('contactTitle')}
      subtitle={t('contactSubtitle')}
      className="bg-secondary"
    >
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardContent className="p-6">
          <Form {...form}>
            <form action={formAction} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('contactName')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('contactName')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('contactEmail')}</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder={t('contactEmail')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('contactMessage')}</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t('contactMessage')} className="min-h-[120px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <SubmitButton />
            </form>
          </Form>
        </CardContent>
      </Card>
    </Section>
  );
}
