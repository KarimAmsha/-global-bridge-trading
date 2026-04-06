import { Mail, Phone, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Footer Component - Site footer with links and information
 * Design: Multi-column layout with company info, links, and social media
 */
export default function Footer() {
  const { t, isRTL } = useLanguage();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  return (
    <footer className="bg-gradient-to-b from-foreground/5 to-foreground/10 border-t border-border">
      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">GB</span>
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)' }} className="font-bold text-primary">
                  Global Bridge
                </h3>
                <p className="text-xs text-muted-foreground">Trade & Export</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('footer.companyDesc')}
            </p>
            <div className="space-y-2 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span>{t('contact.phone1')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <span>{t('contact.email1')}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{t('contact.address1')}</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)' }} className="font-bold mb-4 text-foreground">
              {t('footer.company')}
            </h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.companyLink1')}</a></li>
              <li><a href="#services" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.companyLink2')}</a></li>
              <li><a href="#projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.companyLink3')}</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.companyLink4')}</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)' }} className="font-bold mb-4 text-foreground">
              {t('footer.services')}
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.servicesLink1')}</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.servicesLink2')}</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.servicesLink3')}</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.servicesLink4')}</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)' }} className="font-bold mb-4 text-foreground">
              {t('footer.legal')}
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.privacy')}</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.terms')}</a></li>
              <li><a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t('footer.contactFooter')}</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)' }} className="font-bold mb-4 text-foreground">
              {t('footer.follow')}
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-200"
                    title={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          {/* Bottom Footer */}
          <div className={`flex flex-col md:flex-row justify-between items-center gap-4 ${isRTL ? 'text-right' : 'text-left'}`}>
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} Global Bridge Trading & Export. {t('footer.copyright')}
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('footer.privacy')}
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('footer.terms')}
              </a>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {t('footer.contactFooter')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
