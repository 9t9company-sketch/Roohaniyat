import { Heart, CreditCard, Gift, ShieldCheck } from 'lucide-react';

const DonationSection = () => {
  return (
    <section id="donation" className="py-24 bg-primary/5 relative overflow-hidden">
      {/* Background Motifs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-br-full opacity-50" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 rounded-tl-full opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="font-urdu text-primary text-lg mb-2 block">
            تعاون
          </span>
          <h2 className="font-urdu text-4xl md:text-5xl font-bold text-foreground mb-6">
            اللہ کی راہ میں <span className="text-primary">خرچ کریں</span>
          </h2>
          <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-primary/10 inline-block">
            <p className="font-urdu text-xl text-foreground/80 leading-loose">
              "صدقہ مال کو کم نہیں کرتا۔" (الحدیث)
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Card 1: Sadqa */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-primary/10 text-center hover:shadow-lg transition-all group">
            <div className="w-16 h-16 mx-auto bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
              <Heart size={32} />
            </div>
            <h3 className="font-urdu text-2xl font-bold text-foreground mb-4">صدقہ و خیرات</h3>
            <p className="font-urdu text-muted-foreground mb-8 leading-loose">
              اپنی اور اپنے پیاروں کی طرف سے صدقہ دیں اور بلاؤں کو ٹالیں۔
            </p>
            <button className="w-full py-3 rounded-xl border-2 border-primary text-primary font-urdu font-bold hover:bg-primary hover:text-white transition-colors">
              ابھی دیں
            </button>
          </div>

          {/* Card 2: Zakat */}
          <div className="bg-primary p-8 rounded-3xl shadow-lg shadow-primary/20 text-center transform md:-translate-y-4 relative overflow-hidden">
            <div className="absolute inset-0 pattern-overlay opacity-10" />
            <div className="relative z-10">
              <div className="w-16 h-16 mx-auto bg-white/10 rounded-2xl flex items-center justify-center text-white mb-6 backdrop-blur-sm">
                <Gift size={32} />
              </div>
              <h3 className="font-urdu text-2xl font-bold text-white mb-4">زکوٰۃ فنڈ</h3>
              <p className="font-urdu text-white/90 mb-8 leading-loose">
                اپنے مال کو پاک کریں اور مستحقین تک اپنا حق پہنچائیں۔
              </p>
              <button className="w-full py-3 rounded-xl bg-white text-primary font-urdu font-bold hover:bg-secondary hover:text-white transition-colors shadow-sm">
                ابھی ادا کریں
              </button>
            </div>
          </div>

          {/* Card 3: Support */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-primary/10 text-center hover:shadow-lg transition-all group">
            <div className="w-16 h-16 mx-auto bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck size={32} />
            </div>
            <h3 className="font-urdu text-2xl font-bold text-foreground mb-4">ادارے کا تعاون</h3>
            <p className="font-urdu text-muted-foreground mb-8 leading-loose">
              خانقاہ کے اخراجات اور لنگر کے انتظام میں اپنا حصہ ڈالیں۔
            </p>
            <button className="w-full py-3 rounded-xl border-2 border-primary text-primary font-urdu font-bold hover:bg-primary hover:text-white transition-colors">
              تعاون کریں
            </button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-8 opacity-60">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            <span className="font-urdu text-sm">محفوظ ادائیگی</span>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            <span className="font-urdu text-sm">بینک ٹرانسفر</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5" />
            <span className="font-urdu text-sm">شفاف نظام</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationSection;
