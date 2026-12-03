import { useEffect, useState } from 'react';
import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { SERVICE_REQUEST_EVENT, servicesCatalog, ServiceId } from '@/data/servicesCatalog';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US').format(price);

const Contact = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', service: 'websites', budget: '2', message: '' });

  useEffect(() => {
    const handleServiceRequest = (event: Event) => {
      const requestedId = (event as CustomEvent<ServiceId>).detail;
      const service = servicesCatalog.find((item) => item.id === requestedId);
      if (service) {
        setFormData((current) => ({ ...current, service: service.id, budget: service.budget }));
      }
    };

    window.addEventListener(SERVICE_REQUEST_EVENT, handleServiceRequest);
    return () => window.removeEventListener(SERVICE_REQUEST_EVENT, handleServiceRequest);
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const selectedService = servicesCatalog.find((item) => item.id === formData.service);
    const service = selectedService ? t(selectedService.titleKey) : t('contact.form.service.other');
    const budget = t(`contact.form.budget.${formData.budget}`);
    const deposit = selectedService ? Math.round((selectedService.price * selectedService.depositPercent) / 100) : 0;
    const message = language === 'pt'
      ? [`Olá, LubaTech! Gostaria de falar sobre um projeto.`, '', `Nome: ${formData.name}`, `Email: ${formData.email}`, `Serviço: ${service}`, `Valor do projeto: $${formatPrice(selectedService?.price || 0)}`, `Entrada (50%): $${deposit} para iniciar`, `Orçamento: ${budget}`, '', formData.message].join('\n')
      : [`Hello, LubaTech! I would like to discuss a project.`, '', `Name: ${formData.name}`, `Email: ${formData.email}`, `Service: ${service}`, `Project value: $${formatPrice(selectedService?.price || 0)}`, `Deposit (50%): $${deposit} to start`, `Budget: ${budget}`, '', formData.message].join('\n');

    window.open(`https://wa.me/244921346544?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    toast({ title: t('contact.form.success'), description: t('contact.form.successDescription') });
    setFormData({ name: '', email: '', service: 'websites', budget: '2', message: '' });
  };

  const contactInfo = [
    { icon: Mail, labelKey: 'contact.info.email', value: 'repairlubatec@gmail.com', href: 'mailto:repairlubatec@gmail.com' },
    { icon: Phone, labelKey: 'contact.info.phone', value: '+244 921 346 544', href: 'tel:+244921346544' },
    { icon: MapPin, labelKey: 'contact.info.location', value: 'Lubango, Angola' },
  ];

  return (
    <section id="contact" className="bg-[#101828] py-24 text-white lg:py-32">
      <div className="site-container">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="flex flex-col">
            <p className="section-kicker text-[#84adff]">
              <span className="text-white/60">06</span>
              {t('contact.title')}
            </p>
            <h2 className="section-title mt-5 max-w-xl text-white">{t('contact.subtitle')}</h2>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/60">{t('contact.description')}</p>

            <div className="mt-10 border-t border-white/15">
              {contactInfo.map((item) => (
                <div key={item.labelKey} className="flex items-start gap-4 border-b border-white/10 py-5">
                  <item.icon size={18} className="mt-0.5 shrink-0 text-[#84adff]" strokeWidth={1.8} />
                  <div className="min-w-0">
                    <p className="text-[0.65rem] font-medium uppercase tracking-[0.12em] text-white/60">{t(item.labelKey)}</p>
                    {item.href ? (
                      <a href={item.href} className="mt-1.5 block break-words text-sm text-white/80 transition-colors hover:text-white">{item.value}</a>
                    ) : (
                      <p className="mt-1.5 text-sm text-white/80">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 flex items-center gap-2 text-xs text-white/60">
              <Clock3 size={15} />
              {t('contact.hours')}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-[#101828] shadow-[0_24px_70px_rgba(0,0,0,0.16)] sm:p-8 lg:p-10">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="font-heading text-2xl font-semibold tracking-[-0.035em]">{t('contact.form.title')}</p>
                <p className="mt-2 text-sm text-[#667085]">{t('contact.form.subtitle')}</p>
              </div>
              <span className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#eff4ff] text-[#2563eb] sm:flex">
                <Send size={19} />
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="form-label">{t('contact.form.name')}</label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    required
                    className="form-control h-12"
                    placeholder={language === 'pt' ? 'O seu nome' : 'Your name'}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="form-label">{t('contact.form.email')}</label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                    required
                    className="form-control h-12"
                    placeholder={language === 'pt' ? 'nome@empresa.com' : 'name@company.com'}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-service" className="form-label">{t('contact.form.service')}</label>
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={(event) => setFormData({ ...formData, service: event.target.value })}
                    className="form-control h-12"
                  >
                    {servicesCatalog.map((service) => (
                      <option key={service.id} value={service.id}>{t(service.titleKey)}</option>
                    ))}
                    <option value="other">{t('contact.form.service.other')}</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-budget" className="form-label">{t('contact.form.budget')}</label>
                  <select
                    id="contact-budget"
                    value={formData.budget}
                    onChange={(event) => setFormData({ ...formData, budget: event.target.value })}
                    className="form-control h-12"
                  >
                    <option value="1">{t('contact.form.budget.1')}</option>
                    <option value="2">{t('contact.form.budget.2')}</option>
                    <option value="3">{t('contact.form.budget.3')}</option>
                    <option value="4">{t('contact.form.budget.4')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="form-label">{t('contact.form.message')}</label>
                <textarea
                  id="contact-message"
                  value={formData.message}
                  onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                  required
                  rows={5}
                  className="form-control resize-none py-3"
                  placeholder={t('contact.form.placeholder')}
                />
              </div>

              <button
                type="submit"
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563eb] text-sm font-semibold text-white transition-colors hover:bg-[#155eef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-offset-2"
              >
                {t('contact.form.submit')}
                <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <p className="flex items-start justify-center gap-2 text-center text-[0.68rem] leading-5 text-[#667085]">
                <MessageCircle size={14} className="mt-0.5 shrink-0" />
                {t('contact.form.note')}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
