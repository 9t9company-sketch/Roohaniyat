import { Moon, Star, Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  return (
    <footer className="relative py-20 mt-12 bg-emerald-950 text-emerald-50 overflow-hidden">
      {/* Background Motifs */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Dark Pattern Overlay */}
        <div className="absolute inset-0 pattern-overlay opacity-10 mix-blend-overlay" />
        
        {/* Arch Silhouettes - "Masjid in distance" Effect */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-emerald-900/40 to-transparent" />
        <div className="absolute bottom-0 left-10 w-40 h-64 bg-emerald-900/20 rounded-t-full opacity-40 blur-sm" />
        <div className="absolute bottom-0 right-10 w-48 h-56 bg-emerald-900/20 rounded-t-full opacity-40 blur-sm" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-80 bg-emerald-900/10 rounded-t-full opacity-30 blur-2xl" />
        
        {/* Subtle Light Glows */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 flex items-center justify-center bg-white/5 rounded-2xl shadow-inner border border-white/10 backdrop-blur-sm">
                <Moon className="h-8 w-8 text-secondary fill-secondary/10" />
                <Star className="h-4 w-4 text-white absolute top-3 right-3 fill-white" />
              </div>
              <div>
                <h3 className={`text-3xl font-bold text-white tracking-wide ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                  {t('footer.brand.title')}
                </h3>
                <p className={`text-base text-emerald-200/80 ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                  {t('footer.brand.subtitle')}
                </p>
              </div>
            </div>
            <p className={`text-emerald-100/70 leading-loose max-w-lg text-lg ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              {t('footer.about')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-xl font-bold text-secondary mb-8 flex items-center gap-3 ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              <span className="w-8 h-0.5 bg-secondary/50 rounded-full"></span>
              {t('footer.quickLinks')}
            </h4>
            <nav className={`flex flex-col gap-4 text-lg ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              <a href="#home" className="text-emerald-100/70 hover:text-white transition-all flex items-center gap-3 group">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:bg-secondary transition-colors" />
                {t('header.title')}
              </a>
              <a href="#services" className="text-emerald-100/70 hover:text-white transition-all flex items-center gap-3 group">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:bg-secondary transition-colors" />
                {t('header.services')}
              </a>
              <a href="#about" className="text-emerald-100/70 hover:text-white transition-all flex items-center gap-3 group">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:bg-secondary transition-colors" />
                {t('header.about')}
              </a>
              <a href="#contact" className="text-emerald-100/70 hover:text-white transition-all flex items-center gap-3 group">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:bg-secondary transition-colors" />
                {t('header.contact')}
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className={`text-xl font-bold text-secondary mb-8 flex items-center gap-3 ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              <span className="w-8 h-0.5 bg-secondary/50 rounded-full"></span>
              {t('footer.contactDetails')}
            </h4>
            <div className={`space-y-6 text-base ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              <p className="text-emerald-100/80 flex items-start gap-4 leading-relaxed group">
                <span className="mt-1.5 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-emerald-950 transition-all">📍</span>
                <span>{t('footer.address')}</span>
              </p>
              <p className="text-emerald-100/80 flex items-center gap-4 group">
                <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-emerald-950 transition-all">📞</span>
                <span dir="ltr" className="font-sans">03421418986</span>
              </p>
              <p className="text-emerald-100/80 flex items-center gap-4 group">
                <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-emerald-950 transition-all">✉️</span>
                <span dir="ltr" className="font-sans">info@roohani-light.com</span>
              </p>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-emerald-800 to-transparent mb-8" />

        <div className={`flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-right ${isRtl ? 'md:text-right' : 'md:text-left'}`}>
          <p className={`text-sm text-emerald-400/60 ${isRtl ? 'font-urdu' : 'font-sans'}`}>
            {t('footer.rights')}
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-500/50 font-urdu">
            <Heart className="h-3 w-3 text-red-400/80 fill-red-400/20 animate-pulse" />
            <span>کے ساتھ بنایا گیا</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
