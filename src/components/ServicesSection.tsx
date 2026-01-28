import { Star, Moon, Heart, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ServicesSection = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  const services = [
    {
      title: t('servicesSection.items.zaicha.title'),
      description: t('servicesSection.items.zaicha.desc'),
      icon: Star,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: t('servicesSection.items.istikhara.title'),
      description: t('servicesSection.items.istikhara.desc'),
      icon: Moon,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: t('servicesSection.items.spiritual.title'),
      description: t('servicesSection.items.spiritual.desc'),
      icon: Sun,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      title: t('servicesSection.items.marriage.title'),
      description: t('servicesSection.items.marriage.desc'),
      icon: Heart,
      color: 'bg-rose-50 text-rose-600',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-overlay opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-primary text-lg mb-2 block ${isRtl ? 'font-urdu' : 'font-sans'}`}>{t('servicesSection.tag')}</span>
          <h2 className={`text-4xl md:text-5xl font-bold text-foreground mb-6 ${isRtl ? 'font-urdu' : 'font-sans'}`}>
            {t('servicesSection.title')}
          </h2>
          <p className={`text-xl text-muted-foreground leading-relaxed ${isRtl ? 'font-urdu' : 'font-sans'}`}>
            {t('servicesSection.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${service.color} group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              
              <h3 className={`text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                {service.title}
              </h3>
              
              <p className={`text-lg text-muted-foreground leading-relaxed ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                {service.description}
              </p>

              {/* Decorative Corner Arch */}
              <div className={`absolute top-0 w-16 h-16 bg-gradient-to-br from-primary/5 to-transparent transition-opacity opacity-0 group-hover:opacity-100 ${isRtl ? 'left-0 rounded-br-full -ml-8 -mt-8' : 'right-0 rounded-bl-full -mr-8 -mt-8'}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
