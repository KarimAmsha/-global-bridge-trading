import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Projects Section - Showcase of successful projects and case studies
 * Design: Image-focused grid with project details
 */
export default function ProjectsSection() {
  const { t } = useLanguage();

  const projects = [
    {
      titleKey: 'projects.project1.title',
      categoryKey: 'projects.project1.category',
      descKey: 'projects.project1.description',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/92439482/WSp4F65bPwyKpYn3axETDP/shipping-containers-kvugWUivFTsX3xvUYw8E2q.webp',
      volumeKey: 'projects.project1.volume',
      destinationsKey: 'projects.project1.destinations',
      durationKey: 'projects.project1.duration',
    },
    {
      titleKey: 'projects.project2.title',
      categoryKey: 'projects.project2.category',
      descKey: 'projects.project2.description',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/92439482/WSp4F65bPwyKpYn3axETDP/logistics-network-GWwWmPwhshapv7GBLH2AR3.webp',
      volumeKey: 'projects.project2.volume',
      destinationsKey: 'projects.project2.destinations',
      durationKey: 'projects.project2.duration',
    },
    {
      titleKey: 'projects.project3.title',
      categoryKey: 'projects.project3.category',
      descKey: 'projects.project3.description',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/92439482/WSp4F65bPwyKpYn3axETDP/hero-port-XqiS7VmpJ4bKbUgjyhSMsx.webp',
      volumeKey: 'projects.project3.volume',
      destinationsKey: 'projects.project3.destinations',
      durationKey: 'projects.project3.duration',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-sm font-semibold text-primary">{t('projects.badge')}</span>
          </div>
          <h2 className="text-primary">{t('projects.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('projects.subtitle')}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {projects.map((project) => (
            <Card
              key={project.titleKey}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={t(project.titleKey)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4">
                  <span className="inline-block px-3 py-1 bg-accent text-primary text-xs font-bold rounded-full">
                    {t(project.categoryKey)}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 style={{fontFamily: "var(--font-heading)"}} className="font-bold text-lg mb-2 text-foreground">
                  {t(project.titleKey)}
                </h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {t(project.descKey)}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">{t('projects.volumeLabel')}</div>
                    <div className="text-sm font-bold text-primary">{t(project.volumeKey)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">{t('projects.destinationsLabel')}</div>
                    <div className="text-sm font-bold text-primary">{t(project.destinationsKey)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">{t('projects.durationLabel')}</div>
                    <div className="text-sm font-bold text-primary">{t(project.durationKey)}</div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Projects */}
        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary/5 transition-colors duration-200"
          >
            {t('projects.viewAll')}
            <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
