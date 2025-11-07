'use client';
import { Section } from '@/components/section';
import { useLanguage } from '@/contexts/language-context';
import { Button } from '@/components/ui/button';
import { Download, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ResumeSection() {
  const { t, lang } = useLanguage();

  return (
    <Section id="resume" title={t('resumeTitle')} subtitle={t('resumeSubtitle')}>
      <div className={cn("flex flex-col sm:flex-row justify-center items-center gap-4", lang === 'ar' ? 'font-arabic' : '')}>
        <Button size="lg" variant="outline" asChild>
          <a href="/resume_en.pdf" download>
            <FileText className={cn("h-5 w-5", lang === 'ar' ? 'ml-2' : 'mr-2')} />
            {t('resumeDownloadEn')}
            <Download className={cn("h-5 w-5", lang === 'ar' ? 'mr-2' : 'ml-2')} />
          </a>
        </Button>
        <Button size="lg" asChild>
          <a href="/resume_ar.pdf" download>
            <FileText className={cn("h-5 w-5", lang === 'ar' ? 'ml-2' : 'mr-2')} />
            {t('resumeDownloadAr')}
            <Download className={cn("h-5 w-5", lang === 'ar' ? 'mr-2' : 'ml-2')} />
          </a>
        </Button>
      </div>
    </Section>
  );
}
