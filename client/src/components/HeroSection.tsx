import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Hero Section - Main banner with CTA
 * Design: Full-width background image with gradient overlay and centered content
 */
export default function HeroSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center overflow-hidden pt-20"
      style={{
        backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/92439482/WSp4F65bPwyKpYn3axETDP/hero-port-XqiS7VmpJ4bKbUgjyhSMsx.webp)',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className={`relative z-10 container text-center text-white space-y-6 max-w-3xl ${isRTL ? 'text-right' : 'text-left'}`}>
        {/* Badge */}
        <div className="inline-block px-4 py-2 bg-accent/20 rounded-full border border-accent/50">
          <span className="text-sm font-semibold text-accent">{t('hero.badge')}</span>
        </div>

        {/* Title */}
        <h1 className="display text-white leading-tight">
          {t('hero.title')}
        </h1>

        {/* Description */}
        <p className="text-xl text-gray-100 max-w-2xl font-light">
          {t('hero.description')}
        </p>

        {/* CTA Buttons */}
        <div className={`flex flex-col sm:flex-row gap-4 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-primary font-bold"
          >
            {t('hero.cta1')}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white/10 font-bold"
          >
            {t('hero.cta2')}
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <p className="text-white text-sm font-medium">{t('hero.scroll')}</p>
          <ChevronDown className="w-6 h-6 text-white" />
        </div>
      </div>
    </section>
  );
}
