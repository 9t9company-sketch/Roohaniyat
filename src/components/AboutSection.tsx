import { BookOpen, Award, Users, CheckCircle, ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const AboutSection = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  const features = [
    { icon: <BookOpen className="h-5 w-5" />, text: t('aboutSection.features.quran') },
    { icon: <Award className="h-5 w-5" />, text: t('aboutSection.features.sufi') },
    { icon: <Users className="h-5 w-5" />, text: t('aboutSection.features.people') },
    { icon: <CheckCircle className="h-5 w-5" />, text: t('aboutSection.features.halal') },
  ];

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background with River & Mountains Theme (CSS Gradient Simulation) */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-primary/5 to-primary/10" />
      
      {/* Abstract Mountain Silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-64 opacity-20 pointer-events-none">
         <div className="absolute bottom-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNDQwIDMyMCI+PHBhdGggZmlsbD0iIzEwYjk4MSIgZmlsbC1vcGFjaXR5PSIxIiBkPSJNMCwyMjRMNTAsMTkyTDk2LDIyNEwxOTIsMjU2TDI4OCwxOTJMMzg0LDIyNEw0ODAsMTkyTDU3NiwyMjRMNjcyLDI1Nkw3NjgsMTYwTDg2NCwyMjRMOTYwLDI1NkwxMDU2LDE5MkwxMTUyLDE5MkwxMjQ4LDI1NkwxMzQ0LDE5MkwxMzkyLDE2MEwxNDQwLDE5MkwxNDQwLDMyMEwwLDMyMFoiPjwvcGF0aD48L3N2Zz4=')] bg-cover bg-bottom bg-no-repeat" />
      </div>

      {/* Janamaz & Tasbeeh Corner Decoration */}
      <div className={`absolute top-0 ${isRtl ? 'left-0' : 'right-0'} w-64 h-64 pointer-events-none opacity-10`}>
        <svg viewBox="0 0 200 200" className="w-full h-full text-primary fill-current">
           <path d="M200,0 v200 h-200 Q100,100 200,0 z" />
           <circle cx="150" cy="50" r="2" />
           <circle cx="160" cy="60" r="2" />
           <circle cx="140" cy="40" r="2" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className={`text-${isRtl ? 'right' : 'left'} order-2 lg:order-1`}>
            <span className={`text-primary font-bold tracking-wider mb-2 block text-lg ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              {t('aboutSection.tag')}
            </span>
            <h2 className={`text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              {t('aboutSection.title')}
            </h2>
            
            <div className="space-y-6 mb-10">
              <p className={`text-xl text-foreground/80 leading-loose ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                {t('aboutSection.p1')}
              </p>
              <p className={`text-lg text-foreground/70 leading-loose ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                {t('aboutSection.p2')}
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 border border-primary/10 hover:border-primary/30 transition-all hover:shadow-sm group"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    {feature.icon}
                  </div>
                  <span className={`text-base font-medium text-foreground/90 ${isRtl ? 'font-urdu' : 'font-sans'}`}>{feature.text}</span>
                </div>
              ))}
            </div>

            <button className={`inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-1 ${isRtl ? 'font-urdu flex-row-reverse' : 'font-sans'}`}>
              {t('aboutSection.cta')}
              <ArrowLeft className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Visual Element - Image Placeholder with Frame */}
          <div className="relative order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-t-[200px] rounded-b-3xl overflow-hidden shadow-2xl border-4 border-white/50">
              {/* Fallback Gradient/Image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
              <div className="absolute inset-0 flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1542662565-7e4b66bae529?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60')] bg-cover bg-center opacity-80 mix-blend-overlay hover:scale-105 transition-transform duration-700">
              </div>
              
              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent text-white text-center">
                <p className={`text-2xl font-bold mb-2 ${isRtl ? 'font-urdu' : 'font-sans'}`}>{t('aboutSection.overlay.title')}</p>
                <p className={`text-sm opacity-90 ${isRtl ? 'font-urdu' : 'font-sans'}`}>{t('aboutSection.overlay.subtitle')}</p>
              </div>
            </div>

            {/* Decorative Floating Elements */}
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />
            <div className="absolute top-1/4 -right-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
