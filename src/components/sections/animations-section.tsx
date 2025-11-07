'use client';
import Image from 'next/image';
import { Section } from '@/components/section';
import { useLanguage } from '@/contexts/language-context';
import { animations } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export function AnimationsSection() {
  const { t } = useLanguage();

  return (
    <Section
      id="animations"
      title={t('animationsTitle')}
      subtitle={t('animationsSubtitle')}
      className="bg-secondary"
    >
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {animations.map((animation) => (
            <CarouselItem key={animation.id} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="overflow-hidden h-full flex flex-col">
                  {animation.image && (
                    <div className="aspect-video relative w-full">
                        <Image
                            src={animation.image.imageUrl}
                            alt={animation.image.description}
                            fill
                            className="object-cover"
                            data-ai-hint={animation.image.imageHint}
                        />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle>{animation.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{animation.description}</CardDescription>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </Section>
  );
}
