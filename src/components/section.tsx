import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
import { useLanguage } from '@/contexts/language-context';

type SectionProps = {
  id: string;
  className?: string;
  children: ReactNode;
  title?: string;
  subtitle?: string;
};

export function Section({ id, className, children, title, subtitle }: SectionProps) {
  const { lang } = useLanguage();
  const fontClass = lang === 'ar' ? 'font-arabic' : '';

  return (
    <section id={id} className={cn('py-16 md:py-24', className)}>
      <div className={cn("container", fontClass)}>
        {(title || subtitle) && (
          <div className="mb-12 text-center">
            {title && (
              <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
