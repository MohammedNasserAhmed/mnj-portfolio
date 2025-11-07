import { render, screen } from '@testing-library/react';
import { AnimationsSection } from './animations-section';
import { useLanguage } from '@/contexts/language-context';

// Mock the useLanguage hook
jest.mock('@/contexts/language-context', () => ({
  useLanguage: jest.fn(),
}));

// Mock the animations data
jest.mock('@/lib/data', () => ({
  animations: [
    {
      id: 'anim-1',
      title: 'Generative Abstract Art',
      description: 'An interactive animation exploring generative patterns.',
      image: {
        id: 'animation-1',
        imageUrl: '/placeholder.jpg',
        description: 'Abstract art',
        imageHint: 'Abstract art',
      },
    },
  ],
}));

describe('AnimationsSection', () => {
  beforeEach(() => {
    (useLanguage as jest.Mock).mockReturnValue({
      t: (key: string) => key,
    });
  });

  it('renders the section title and animations', () => {
    render(<AnimationsSection />);

    // Check for the section title
    expect(screen.getByText('animationsTitle')).toBeInTheDocument();

    // Check for an animation card
    expect(screen.getByText('Generative Abstract Art')).toBeInTheDocument();
    expect(screen.getByText('An interactive animation exploring generative patterns.')).toBeInTheDocument();
  });
});
