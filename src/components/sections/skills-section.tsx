'use client';
import { useEffect, useState } from 'react';
import { Section } from '@/components/section';
import { useLanguage } from '@/contexts/language-context';
import { skills } from '@/lib/data';
import { Progress } from '@/components/ui/progress';

export function SkillsSection() {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(100), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Section
      id="skills"
      title={t('skillsTitle')}
      subtitle={t('skillsSubtitle')}
      className="bg-secondary"
    >
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between mb-1">
              <h3 className="text-lg font-medium text-foreground">{skill.name}</h3>
              <p className="text-lg font-medium text-muted-foreground">{skill.level}%</p>
            </div>
            <Progress value={progress > 0 ? skill.level : 0} className="h-3 transition-all duration-1000 ease-out" />
          </div>
        ))}
      </div>
    </Section>
  );
}
