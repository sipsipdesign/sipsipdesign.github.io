import { HeroSectionProps } from '@/types';

export default function HeroSection({ title, subtitle, className = '' }: HeroSectionProps) {
  return (
    <div className={`text-center py-16 px-4 ${className}`}>
      <h1 className="text-5xl md:text-6xl font-light tracking-wider text-gray-900 mb-8">
        {title}
      </h1>
      {subtitle && (
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}