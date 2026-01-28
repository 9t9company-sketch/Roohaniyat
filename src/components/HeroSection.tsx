import { MessageCircle, Phone } from 'lucide-react';
import heroBg from '@/assets/hero-bg.png';

const HeroSection = () => {
  const whatsappNumber = '03421418986';
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/^0/, '92')}`;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Decorative Element */}
        <div className="mb-8 animate-float">
          <div className="inline-block p-4 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-glow-pulse">
              <span className="text-3xl">☪</span>
            </div>
          </div>
        </div>

        {/* Text Block (adds a subtle scrim behind text to prevent background lettering from showing through) */}
        <div className="relative isolate mx-auto max-w-5xl">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-4 -bottom-6 -z-10 rounded-[2.25rem] backdrop-blur-sm bg-[radial-gradient(ellipse_at_center,hsl(var(--background)/0.85)_0%,hsl(var(--background)/0.45)_45%,transparent_75%)]"
          />

          {/* Main Heading */}
          <h1 className="font-urdu text-4xl md:text-6xl lg:text-7xl font-bold mb-8 text-glow leading-[1.8]">
            <span className="gradient-text-gold">زائچہ</span>
            <span className="text-foreground/80 mx-3 md:mx-6">•</span>
            <span className="gradient-text-emerald">استخارہ</span>
            <span className="text-foreground/80 mx-3 md:mx-6">•</span>
            <span className="gradient-text-gold">روحانی مسائل</span>
          </h1>

          {/* Subtitle */}
          <p className="font-urdu text-xl md:text-2xl text-foreground/90 mb-6 max-w-2xl mx-auto leading-[2]">
            قرآن و سنت کی روشنی میں روحانی علاج
          </p>

          <p className="font-urdu text-lg md:text-xl text-muted-foreground mb-12 max-w-xl mx-auto leading-[2]">
            ہر قسم کے روحانی مسائل کا حل • کالا جادو • نظر بد • جنات کا علاج
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn text-white"
          >
            <MessageCircle className="h-6 w-6" />
            <span className="font-urdu">واٹس ایپ پر رابطہ کریں</span>
          </a>

          <a 
            href={`tel:${whatsappNumber}`}
            className="mystical-btn text-primary-foreground"
          >
            <Phone className="h-5 w-5 mr-2" />
            <span className="font-urdu">{whatsappNumber}</span>
          </a>
        </div>

        {/* Trust Badge */}
        <div className="mt-16 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card/30 backdrop-blur-sm border border-border/30">
          <span className="text-2xl">📿</span>
          <span className="font-urdu text-foreground/80">
            حلال • اسلامی • اخلاقی روحانی رہنمائی
          </span>
          <span className="text-2xl">🕌</span>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
