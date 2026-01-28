import { ArrowLeft, Phone } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background with Islamic Pattern Overlay */}
      <div className="absolute inset-0 bg-primary">
        <div className="absolute inset-0 pattern-overlay opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80" />
      </div>

      {/* Decorative Arches */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-tr-full opacity-30" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-bl-full opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="font-urdu text-4xl md:text-6xl font-bold mb-6 leading-tight drop-shadow-md">
            کیا آپ روحانی سکون کی تلاش میں ہیں؟
          </h2>
          <p className="font-urdu text-xl md:text-2xl opacity-90 mb-10 leading-loose">
            آج ہی ہم سے رابطہ کریں اور اپنی زندگی میں خوشحالی اور سکون لائیں۔
            ہمارے ماہرین آپ کی رہنمائی کے لیے موجود ہیں۔
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-white text-primary px-8 py-4 rounded-full font-urdu text-xl font-bold hover:bg-secondary hover:text-white transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-3">
              <Phone className="w-5 h-5" />
              رابطہ کریں
            </button>
            <button className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-full font-urdu text-xl font-bold hover:bg-white/10 transition-all flex items-center gap-3">
              مزید تفصیلات
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
