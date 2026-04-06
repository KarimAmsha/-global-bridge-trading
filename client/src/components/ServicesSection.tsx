import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe, Zap, FileCheck, TrendingUp, Handshake, Truck } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Services Section - Main services offered by the company
 * Design: Grid layout with service cards, icons, and descriptions
 */
export default function ServicesSection() {
  const { t, isRTL } = useLanguage();

  const services = [
    {
      icon: Globe,
      titleKey: 'services.service1.title',
      descKey: 'services.service1.description',
      features: ['services.service1.feature1', 'services.service1.feature2', 'services.service1.feature3'],
    },
    {
      icon: FileCheck,
      titleKey: 'services.service2.title',
      descKey: 'services.service2.description',
      features: ['services.service2.feature1', 'services.service2.feature2', 'services.service2.feature3'],
    },
    {
      icon: TrendingUp,
      titleKey: 'services.service3.title',
      descKey: 'services.service3.description',
      features: ['services.service3.feature1', 'services.service3.feature2', 'services.service3.feature3'],
    },
    {
      icon: Handshake,
      titleKey: 'services.service4.title',
      descKey: 'services.service4.description',
      features: ['services.service4.feature1', 'services.service4.feature2', 'services.service4.feature3'],
    },
    {
      icon: Truck,
      titleKey: 'services.service5.title',
      descKey: 'services.service5.description',
      features: ['services.service5.feature1', 'services.service5.feature2', 'services.service5.feature3'],
    },
    {
      icon: Zap,
      titleKey: 'services.service6.title',
      descKey: 'services.service6.description',
      features: ['services.service6.feature1', 'services.service6.feature2', 'services.service6.feature3'],
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-sm font-semibold text-primary">{t('services.badge')}</span>
          </div>
          <h2 className="text-primary">{t('services.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.titleKey}
                className="p-8 hover:shadow-xl hover:border-primary/50 transition-all duration-300 group border-2 border-transparent"
              >
                {/* Icon */}
                <div className="mb-6 w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>

                {/* Title and Description */}
                <h3 style={{fontFamily: "var(--font-heading)"}} className="font-bold text-xl mb-3 text-foreground">
                  {t(service.titleKey)}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {t(service.descKey)}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((featureKey) => (
                    <li key={featureKey} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {t(featureKey)}
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all duration-200 group/link"
                >
                  {t('services.learnMore')}
                  <span className={`${isRTL ? 'mr-2' : 'ml-2'} group-hover/link:${isRTL ? '-translate-x-1' : 'translate-x-1'} transition-transform`}>
                    {isRTL ? '←' : '→'}
                  </span>
                </a>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-12 text-center border border-primary/10">
          <h3 className="text-2xl font-bold mb-4">{t('services.cta')}</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t('services.ctaDesc')}
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold">
            {t('services.ctaButton')}
          </Button>
        </div>
      </div>
    </section>
  );
}
