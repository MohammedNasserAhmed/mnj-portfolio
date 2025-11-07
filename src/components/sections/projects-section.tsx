'use client';
import Image from 'next/image';
import { Section } from '@/components/section';
import { useLanguage } from '@/contexts/language-context';
import { projects } from '@/lib/data';
import { FloatingCard } from '@/components/floating-card';
import { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Project } from '@/lib/types';

function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  return (
    <FloatingCard className="h-full flex flex-col">
      {project.image && (
        <div className="aspect-video relative w-full rounded-t-lg overflow-hidden">
          <Image
            src={project.image.imageUrl}
            alt={project.image.description}
            fill
            className="object-cover"
            data-ai-hint={project.image.imageHint}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{project.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {t(tag)}
            </Badge>
          ))}
        </div>
      </CardFooter>
    </FloatingCard>
  );
}

export function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <Section id="projects" title={t('projectsTitle')} subtitle={t('projectsSubtitle')}>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </Section>
  );
}
