import { cn } from '@/lib/utils';
import { Card, CardProps } from '@/components/ui/card';

export function FloatingCard({ className, ...props }: CardProps) {
  return (
    <Card
      className={cn(
        'transform-gpu transition-all duration-300 ease-out',
        'hover:shadow-xl hover:-translate-y-2',
        className
      )}
      {...props}
    />
  );
}
