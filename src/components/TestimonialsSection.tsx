import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "محمد احمد",
    location: "لاہور",
    text: "الحمدللہ! خانقاہ ابو العطا سے رابطہ کے بعد میری زندگی میں بہت مثبت تبدیلی آئی ہے۔ ذہنی سکون نصیب ہوا ہے۔",
    rating: 5
  },
  {
    name: "عائشہ بی بی",
    location: "کراچی",
    text: "روحانی علاج کے لیے یہ بہترین جگہ ہے۔ یہاں کا ماحول بہت پرسکون اور انتظامیہ بہت مخلص ہے۔",
    rating: 5
  },
  {
    name: "عثمان علی",
    location: "اسلام آباد",
    text: "میں بہت پریشان تھا، لیکن یہاں آکر مجھے امید کی نئی کرن ملی۔ اللہ آپ سب کو جزائے خیر دے۔",
    rating: 5
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-secondary/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-overlay opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="font-urdu text-primary text-lg mb-2 block">
            تاثرات
          </span>
          <h2 className="font-urdu text-4xl md:text-5xl font-bold text-foreground">
            لوگوں کی <span className="text-primary">رائے</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm border border-primary/10 relative hover:shadow-md transition-all duration-300 group"
            >
              <div className="absolute -top-6 right-8 w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Quote size={24} />
              </div>
              
              <div className="mt-6 mb-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="font-urdu text-lg text-foreground/80 leading-loose">
                  "{testimonial.text}"
                </p>
              </div>
              
              <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center font-bold text-secondary text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-urdu font-bold text-foreground">{testimonial.name}</h4>
                  <p className="font-urdu text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
