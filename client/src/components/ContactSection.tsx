import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Contact Section - Contact information and inquiry form
 * Design: Two-column layout with contact info and form
 */
export default function ContactSection() {
  const { t, isRTL } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ fullName: '', email: '', phone: '', company: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      labelKey: 'contact.phone',
      items: [t('contact.phone1'), t('contact.phone2')],
    },
    {
      icon: Mail,
      labelKey: 'contact.email',
      items: [t('contact.email1'), t('contact.email2')],
    },
    {
      icon: MapPin,
      labelKey: 'contact.address',
      items: [t('contact.address1'), t('contact.address2')],
    },
    {
      icon: Clock,
      labelKey: 'contact.hours',
      items: [t('contact.hours1'), t('contact.hours2')],
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-sm font-semibold text-primary">{t('contact.badge')}</span>
          </div>
          <h2 className="text-primary">{t('contact.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        {/* Contact Info and Form */}
        <div className={`grid md:grid-cols-2 gap-12 mb-16 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
          {/* Contact Information */}
          <div className={`space-y-8 ${isRTL ? 'md:order-2' : ''}`}>
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <Card key={info.labelKey} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <h4 style={{fontFamily: "var(--font-heading)"}} className="font-bold text-foreground mb-2">{t(info.labelKey)}</h4>
                      <div className="space-y-1">
                        {info.items.map((item, idx) => (
                          <p key={idx} className="text-muted-foreground text-sm">
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Contact Form */}
          <Card className={`p-8 ${isRTL ? 'md:order-1' : ''}`}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t('contact.fullName')}
                </label>
                <Input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder={t('contact.fullName')}
                  className="w-full"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {t('contact.emailLabel')}
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('contact.emailLabel')}
                    className="w-full"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {t('contact.phoneLabel')}
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t('contact.phoneLabel')}
                    className="w-full"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t('contact.company')}
                </label>
                <Input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder={t('contact.company')}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t('contact.message')}
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t('contact.message')}
                  className="w-full min-h-32"
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold"
              >
                {t('contact.send')}
              </Button>
            </form>
          </Card>
        </div>

        {/* Map for Istanbul */}
        <div className="bg-muted rounded-xl overflow-hidden h-96 border border-border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.5234567890!2d28.9784!3d41.0082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sIstanbul%20Turkey!2s41.0082%2C28.9784!5e0!3m2!1sen!2str!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
