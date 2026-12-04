import { Boxes, Braces, CloudCog, Database, Code2, Smartphone, Server } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const TechStack = () => {
  const { t } = useLanguage();

  const groups = [
    {
      icon: Smartphone,
      titleKey: 'tech.mobile',
      items: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'SwiftUI', 'Jetpack Compose'],
    },
    {
      icon: Code2,
      titleKey: 'tech.web',
      items: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'PHP'],
    },
    {
      icon: Database,
      titleKey: 'tech.data',
      items: ['PostgreSQL', 'Firebase', 'Supabase', 'MongoDB', 'Redis'],
    },
    {
      icon: CloudCog,
      titleKey: 'tech.cloud',
      items: ['Vercel', 'Docker', 'AWS', 'GitHub Actions'],
    },
  ];

  return (
    <section id="technologies" className="border-t border-[#e4e7ec] bg-white py-24 text-[#101828] lg:py-32">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <p className="section-kicker text-[#2563eb]">
              <span className="text-[#667085]">06</span>
              {t('tech.title')}
            </p>
            <h2 className="section-title mt-5 max-w-2xl">{t('tech.subtitle')}</h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-[#667085] lg:justify-self-end">
            {t('tech.description')}
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <article key={group.titleKey} className="rounded-2xl border border-[#dfe3e8] bg-[#f9fafb] p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#eff4ff] text-[#2563eb]">
                <group.icon size={21} strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-heading text-lg font-semibold tracking-[-0.025em]">
                {t(group.titleKey)}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[#eaecf0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#475467]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-3 rounded-2xl bg-[#101828] px-6 py-6 text-white sm:px-8">
          <Boxes size={22} className="shrink-0 text-[#84adff]" />
          <p className="text-sm leading-6 text-white/80">
            {t('tech.stack')}
          </p>
          <Braces size={18} className="ml-auto hidden shrink-0 text-white/40 sm:block" />
          <Server size={18} className="hidden shrink-0 text-white/40 sm:block" />
        </div>
      </div>
    </section>
  );
};

export default TechStack;
