'use client';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/language-context';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { LanguageSwitcher } from '@/components/language-switcher';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"


export function Header() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { href: '#about', label: t('navAbout') },
    { href: '#animations', label: t('navAnimations') },
    { href: '#projects', label: t('navProjects') },
    { href: '#skills', label: t('navSkills') },
    { href: '#resume', label: t('navResume') },
    { href: '#contact', label: t('navContact') },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const NavItems = ({ isMobile = false }) => (
    navLinks.map((link) => {
      const Wrapper = isMobile ? SheetClose : 'div';
      return (
        <Wrapper key={link.href} asChild={isMobile}>
          <Button variant="link" asChild>
            <a href={link.href} className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              {link.label}
            </a>
          </Button>
        </Wrapper>
      )
    })
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60' : 'bg-transparent'
      )}
    >
      <div className="container flex h-16 items-center">
        <a href="#about" className="mr-6 flex items-center space-x-2">
          <span className="font-bold">MNJ</span>
        </a>
        <nav className="hidden md:flex flex-1 items-center gap-4">
          <NavItems />
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <div className="md:hidden">
             <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col gap-4 pt-8">
                  <NavItems isMobile />
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
