import { BookOpen, Award, Users, CheckCircle } from 'lucide-react';

const features = [
  { icon: <BookOpen className="h-5 w-5" />, text: 'قرآن و سنت پر مبنی علاج' },
  { icon: <Award className="h-5 w-5" />, text: 'صوفی روایت کا تسلسل' },
  { icon: <Users className="h-5 w-5" />, text: 'ہزاروں مطمئن لوگ' },
  { icon: <CheckCircle className="h-5 w-5" />, text: '100% حلال اور اخلاقی' },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 bg-gradient-to-b from-card/30 to-transparent">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-right">
            <span className="font-urdu text-secondary text-lg mb-2 block">
              ہمارے بارے میں
            </span>
            <h2 className="font-urdu text-3xl md:text-4xl font-bold gradient-text-gold mb-6 leading-relaxed">
              خانقاہ ابو العطا
            </h2>
            
            <div className="space-y-4 mb-8">
              <p className="font-urdu text-foreground/80 leading-loose text-lg">
                خانقاہ ابو العطا ایک روحانی مرکز ہے جہاں قرآن و سنت کی روشنی میں روحانی علاج کیا جاتا ہے۔ ہمارا مقصد لوگوں کو ان کے روحانی مسائل سے نجات دلانا ہے۔
              </p>
              <p className="font-urdu text-foreground/70 leading-loose">
                ہم صوفی روایت کے تسلسل میں حلال اور اسلامی اصولوں کے مطابق روحانی رہنمائی فراہم کرتے ہیں۔ ہر مسئلے کا حل قرآن پاک کی آیات اور احادیث کی روشنی میں کیا جاتا ہے۔
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-border/30"
                >
                  <span className="text-primary">{feature.icon}</span>
                  <span className="font-urdu text-sm text-foreground/80">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative flex justify-center">
            <div className="relative w-80 h-80">
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-spin" style={{ animationDuration: '60s' }} />
              
              {/* Middle Ring */}
              <div className="absolute inset-8 rounded-full border border-secondary/40" />
              
              {/* Inner Circle */}
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center animate-pulse">
                <div className="text-center">
                  <span className="text-6xl block mb-2">🕌</span>
                  <span className="font-urdu text-lg text-foreground/80">بسم اللہ</span>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 animate-float" style={{ animationDelay: '0s' }}>
                <span className="text-3xl">☪</span>
              </div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-float" style={{ animationDelay: '2s' }}>
                <span className="text-3xl">📿</span>
              </div>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-3xl">🌙</span>
              </div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 animate-float" style={{ animationDelay: '3s' }}>
                <span className="text-3xl">⭐</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
