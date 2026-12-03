import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Mail, Phone, MessageCircle, Send, Clock, Languages } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'websites',
    budget: '2',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: t('contact.form.success'),
      description: t('contact.langs'),
    });
    setFormData({ name: '', email: '', service: 'websites', budget: '2', message: '' });
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/244921346544', '_blank');
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: t('contact.info.location'),
      value: 'Lubango – Retunda dos Laureanos, Angola',
    },
    {
      icon: Mail,
      label: t('contact.info.email'),
      value: 'repairlubatec@gmail.com',
      href: 'mailto:repairlubatec@gmail.com',
    },
    {
      icon: Phone,
      label: t('contact.info.phone'),
      value: '+244 921 346 544',
      href: 'tel:+244921346544',
    },
  ];

  const selectClass =
    'w-full h-12 rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors';

  return (
    <section id="contact" className="py-20 lg:py-32 gradient-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">
            {t('nav.contact')}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            {t('contact.subtitle')}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-card p-8 md:p-10 rounded-3xl border border-border/70 shadow-card">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('contact.form.name')}
                  </label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="h-12 bg-background"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('contact.form.email')}
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="h-12 bg-background"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('contact.form.service')}
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className={selectClass}
                  >
                    <option value="websites">{t('contact.form.service.websites')}</option>
                    <option value="automation">{t('contact.form.service.automation')}</option>
                    <option value="apps">{t('contact.form.service.apps')}</option>
                    <option value="payments">{t('contact.form.service.payments')}</option>
                    <option value="other">{t('contact.form.service.other')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('contact.form.budget')}
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className={selectClass}
                  >
                    <option value="1">{t('contact.form.budget.1')}</option>
                    <option value="2">{t('contact.form.budget.2')}</option>
                    <option value="3">{t('contact.form.budget.3')}</option>
                    <option value="4">{t('contact.form.budget.4')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t('contact.form.message')}
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="resize-none bg-background"
                />
              </div>

              <Button type="submit" size="lg" className="w-full gradient-primary shadow-soft hover:shadow-glow transition-all duration-300 h-12">
                <Send size={18} className="mr-2" />
                {t('contact.form.submit')}
              </Button>

              <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Languages size={14} className="text-primary" />
                {t('contact.langs')}
              </p>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <div className="space-y-5">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border/70 hover:border-primary/40 transition-colors duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                    <item.icon className="text-accent-foreground" size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-foreground font-medium hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Hours */}
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border/70">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                  <Clock className="text-accent-foreground" size={22} />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    {t('contact.hours')}
                  </p>
                  <p className="text-foreground font-medium text-sm">GMT+1 · Angola</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <Button
              onClick={handleWhatsApp}
              size="lg"
              className="mt-6 bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 h-12"
            >
              <MessageCircle size={20} className="mr-2" />
              {t('contact.whatsapp')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
