'use client';
import Image from 'next/image';
import { useLanguage } from '@/contexts/language-context';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function HeroSection() {
  const { t, lang } = useLanguage();
  const heroBg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section id="about" className="relative w-full h-[80vh] min-h-[500px] flex items-center justify-center text-center overflow-hidden">
      {heroBg && (
        <Image
          src={heroBg.imageUrl}
          alt={heroBg.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroBg.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-background/70 dark:bg-background/80 backdrop-blur-sm" />
      <div className={cn("relative z-10 p-4", lang === 'ar' ? 'font-arabic' : '')}>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-primary">
          <span className="block text-lg sm:text-xl md:text-2xl font-normal text-foreground">
            {t('heroGreeting')}
          </span>
          {t('heroName')}
        </h1>
        <p className="mt-6 max-w-xl mx-auto text-lg text-foreground/80 sm:text-xl">
          {t('heroTitle')}
        </p>
        <p className="mt-4 max-w-2xl mx-auto text-base text-foreground/70">
          {t('heroSubtitle')}
        </p>
        <div className="mt-10">
          <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <a href="#projects">
              {t('heroButton')}
              <ArrowRight className={cn("h-5 w-5", lang === 'ar' ? "mr-2" : "ml-2")} />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
