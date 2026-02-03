import { MessageCircle, Phone, ArrowLeft, Star, Moon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const HeroSection = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';
  const whatsappNumber = '03421418986';
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/^0/, '92')}`;

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        {/* Main Background Image - Replace with your generated 'Janamaz & Tasbeeh' image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] hover:scale-105"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=60&w=1280&auto=format&fit=crop')`,
            backgroundPosition: 'center 60%'
          }} 
        />
        
        {/* Emerald Overlay (Primary Theme Color) */}
        <div className="absolute inset-0 bg-emerald-950/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-emerald-900/60 mix-blend-color" />
        
        {/* Warm Light Rays (Gradient) */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950 via-transparent to-amber-500/10" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-emerald-950 to-transparent" />
        
        {/* Pattern Overlay */}
        <div className="absolute inset-0 pattern-overlay opacity-30" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        
        {/* Main Content Card */}
        <div className="max-w-5xl mx-auto relative">
          
          {/* Decorative Arch Top */}
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-emerald-100/20">
            <Moon size={80} strokeWidth={0.5} className="fill-emerald-100/10" />
          </div>

          <div className="space-y-8 py-10">
            {/* Bismillah */}
            <div className={`inline-flex items-center gap-3 px-6 py-2 rounded-full bg-emerald-900/40 text-emerald-100 text-sm mb-6 border border-emerald-400/20 backdrop-blur-md shadow-lg shadow-emerald-900/20 animate-fade-in-up ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              <Star size={10} className="fill-amber-400 text-amber-400" />
              <span className="tracking-widest">{t('hero.bismillah')}</span>
              <Star size={10} className="fill-amber-400 text-amber-400" />
            </div>

            {/* Main Heading */}
            <h1 className={`text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide drop-shadow-2xl animate-fade-in-up delay-100 ${isRtl ? 'font-urdu leading-[5.0] py-16' : 'font-sans leading-relaxed'}`}>
              <span className={`block text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-amber-500 drop-shadow-sm mb-8 px-4 ${isRtl ? 'pt-10 pb-10' : ''}`}>{t('hero.mainTitle')}</span>
              <span className={`text-xl md:text-3xl lg:text-4xl text-emerald-100/90 font-normal block mt-8 drop-shadow-md ${isRtl ? 'leading-[4.0] py-8' : ''}`}>
                {t('hero.subTitle')}
              </span>
            </h1>

            {/* Subtitles / Categories */}
            <div className={`flex flex-wrap justify-center gap-4 md:gap-8 text-sm md:text-lg text-emerald-100/80 mt-12 animate-fade-in-up delay-200 ${isRtl ? 'font-urdu leading-[3.5] py-3' : 'font-sans'}`}>
              <span className="px-4 py-2 border-b border-transparent hover:border-amber-400/50 hover:text-amber-300 transition-all cursor-default">{t('hero.categories.zaicha')}</span>
              <span className="text-amber-500/50 pt-2">•</span>
              <span className="px-4 py-2 border-b border-transparent hover:border-amber-400/50 hover:text-amber-300 transition-all cursor-default">{t('hero.categories.istikhara')}</span>
              <span className="text-amber-500/50 pt-2">•</span>
              <span className="px-4 py-2 border-b border-transparent hover:border-amber-400/50 hover:text-amber-300 transition-all cursor-default">{t('hero.categories.domestic')}</span>
              <span className="text-amber-500/50 pt-2">•</span>
              <span className="px-4 py-2 border-b border-transparent hover:border-amber-400/50 hover:text-amber-300 transition-all cursor-default">{t('hero.categories.business')}</span>
            </div>

            <p className={`text-xl md:text-2xl text-emerald-100/70 max-w-2xl mx-auto mt-12 animate-fade-in-up delay-300 ${isRtl ? 'font-urdu leading-[3.0] py-3' : 'font-sans leading-loose'}`}>
              {t('hero.description')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-12 animate-fade-in-up delay-500">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group bg-emerald-600 hover:bg-emerald-500 text-white border-none shadow-lg shadow-emerald-900/50"
              >
                <MessageCircle className={`h-5 w-5 ${isRtl ? 'ml-3' : 'mr-3'}`} />
                <span className={`text-lg ${isRtl ? 'font-urdu' : 'font-sans'}`}>{t('hero.whatsapp')}</span>
                <ArrowLeft className={`h-4 w-4 transition-transform group-hover:-translate-x-1 ${isRtl ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </a>

              <a 
                href={`tel:03421418986`}
                className="btn-outline group bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
              >
                <Phone className={`h-5 w-5 ${isRtl ? 'ml-3' : 'mr-3'}`} />
                <span className="font-sans text-lg dir-ltr">03421418986</span>
              </a>
            </div>

            {/* Trust Badge */}
            <div className="pt-20 flex justify-center animate-fade-in-up delay-700">
              <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-emerald-950/40 border border-emerald-400/10 shadow-lg backdrop-blur-xl">
                <span className="text-3xl filter drop-shadow-glow">🕌</span>
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <p className={`text-amber-100 font-bold text-lg ${isRtl ? 'font-urdu' : 'font-sans'}`}>{t('hero.trust.title')}</p>
                  <p className={`text-sm text-emerald-300/80 ${isRtl ? 'font-urdu' : 'font-sans'}`}>{t('hero.trust.subtitle')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
