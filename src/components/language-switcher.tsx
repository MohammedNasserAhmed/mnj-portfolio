'use client';
import { useLanguage } from '@/contexts/language-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center rounded-md border p-1 text-sm">
      <Button
        variant="ghost"
        size="sm"
        className={cn('h-auto px-2 py-0.5', lang === 'en' && 'bg-muted')}
        onClick={() => setLang('en')}
      >
        EN
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className={cn('h-auto px-2 py-0.5', lang === 'ar' && 'bg-muted')}
        onClick={() => setLang('ar')}
      >
        AR
      </Button>
    </div>
  );
}
