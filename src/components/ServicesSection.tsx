import { 
  Moon, 
  Heart, 
  Users, 
  Briefcase, 
  Shield, 
  Activity,
  Eye,
  Sparkles,
  Star
} from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  titleUrdu: string;
  titleEn: string;
  descriptionUrdu: string;
}

const services: Service[] = [
  {
    icon: <Moon className="h-8 w-8" />,
    titleUrdu: 'زائچہ',
    titleEn: 'Birth Chart Analysis',
    descriptionUrdu: 'پیدائشی زائچہ کے ذریعے زندگی کے راز جانیں',
  },
  {
    icon: <Sparkles className="h-8 w-8" />,
    titleUrdu: 'استخارہ',
    titleEn: 'Istikhara Guidance',
    descriptionUrdu: 'اہم فیصلوں کے لیے روحانی رہنمائی',
  },
  {
    icon: <Heart className="h-8 w-8" />,
    titleUrdu: 'محبت اور شادی',
    titleEn: 'Love & Marriage',
    descriptionUrdu: 'شادی میں رکاوٹ • محبت کے مسائل کا حل',
  },
  {
    icon: <Users className="h-8 w-8" />,
    titleUrdu: 'خاندانی مسائل',
    titleEn: 'Family Disputes',
    descriptionUrdu: 'گھریلو جھگڑے اور خاندانی تنازعات کا حل',
  },
  {
    icon: <Briefcase className="h-8 w-8" />,
    titleUrdu: 'کاروبار اور رزق',
    titleEn: 'Business & Rizq',
    descriptionUrdu: 'کاروبار میں برکت • رزق میں اضافہ',
  },
  {
    icon: <Shield className="h-8 w-8" />,
    titleUrdu: 'کالا جادو',
    titleEn: 'Black Magic Protection',
    descriptionUrdu: 'جادو ٹونے سے حفاظت اور علاج',
  },
  {
    icon: <Activity className="h-8 w-8" />,
    titleUrdu: 'صحت اور روحانی رکاوٹ',
    titleEn: 'Health & Spiritual Blockage',
    descriptionUrdu: 'بیماری اور روحانی رکاوٹوں کا علاج',
  },
  {
    icon: <Eye className="h-8 w-8" />,
    titleUrdu: 'نظر بد اور جنات',
    titleEn: 'Evil Eye & Jinn Issues',
    descriptionUrdu: 'نظر بد اور جنات کے اثرات کا ازالہ',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="relative py-24">
      {/* Section Header */}
      <div className="container mx-auto px-4 mb-16 text-center">
        <div className="inline-flex items-center gap-2 mb-6 py-2">
          <Star className="h-5 w-5 text-secondary fill-secondary/50" />
          <span className="font-urdu text-secondary text-lg leading-loose">ہماری خدمات</span>
          <Star className="h-5 w-5 text-secondary fill-secondary/50" />
        </div>
        <h2 className="font-urdu text-3xl md:text-4xl font-bold gradient-text-gold mb-6 py-2 leading-loose">
          روحانی خدمات
        </h2>
        <p className="font-urdu text-muted-foreground max-w-2xl mx-auto leading-loose py-1">
          قرآن و سنت کی روشنی میں ہر قسم کے روحانی مسائل کا حل
        </p>
        <div className="section-divider mt-8 max-w-md mx-auto" />
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="spiritual-card group p-6 text-center transition-all duration-500 hover:scale-105 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-urdu text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                {service.titleUrdu}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {service.titleEn}
              </p>

              {/* Description */}
              <p className="font-urdu text-sm text-foreground/70 leading-relaxed">
                {service.descriptionUrdu}
              </p>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, hsl(var(--primary) / 0.1) 0%, transparent 70%)',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
