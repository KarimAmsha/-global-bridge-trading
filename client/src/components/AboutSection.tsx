import { Card } from '@/components/ui/card';
import { Globe, Users, Zap, Award } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * About Section - Company information with feature highlights
 * Design: Alternating layout with image and text, feature cards with icons
 */
export default function AboutSection() {
  const { t, isRTL } = useLanguage();

  const features = [
    {
      icon: Globe,
      titleKey: 'about.features.global',
      descKey: 'about.features.globalDesc',
    },
    {
      icon: Users,
      titleKey: 'about.features.team',
      descKey: 'about.features.teamDesc',
    },
    {
      icon: Zap,
      titleKey: 'about.features.speed',
      descKey: 'about.features.speedDesc',
    },
    {
      icon: Award,
      titleKey: 'about.features.standards',
      descKey: 'about.features.standardsDesc',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-secondary/30">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-primary">{t('about.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Main Content - Image and Text */}
        <div className={`grid md:grid-cols-2 gap-12 items-center mb-20 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
          {/* Image */}
          <div className={`relative ${isRTL ? 'md:order-2' : ''}`}>
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/92439482/WSp4F65bPwyKpYn3axETDP/team-meeting-JiUBuDrdY9EsueXF8vbDaN.webp"
              alt="فريق Global Bridge"
              className="rounded-xl shadow-lg w-full h-96 object-cover"
            />
          </div>

          {/* Text Content */}
          <div className={`space-y-6 ${isRTL ? 'md:order-1' : ''}`}>
            <h3 className="text-3xl font-bold text-primary">
              {t('about.heading')}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {t('about.description1')}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {t('about.description2')}
            </p>
            <ul className="space-y-3 pt-4">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-foreground">{t('about.feature1')}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-foreground">{t('about.feature2')}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-foreground">{t('about.feature3')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.titleKey}
                className="p-6 hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div className="mb-4 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h4 style={{fontFamily: "var(--font-heading)"}} className="font-bold text-lg mb-2 text-foreground">
                  {t(feature.titleKey)}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {t(feature.descKey)}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
