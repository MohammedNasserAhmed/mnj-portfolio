import type { ImagePlaceholder } from './placeholder-images';
import type { translations } from './translations';

type TranslationKeys = keyof (typeof translations)['en'];

export type Project = {
  title: string;
  description: string;
  tags: Extract<TranslationKeys, `projectTag${string}`>[];
  image?: ImagePlaceholder;
  link: string;
};

export type Skill = {
  name: string;
  level: number;
};

export type Animation = {
    id: string;
    title: string;
    description: string;
    image?: ImagePlaceholder;
}
