import { useState } from 'react';
import { MessageCircle, Phone, Send, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

const problemTypes = [
  { value: 'zaicha', label: 'زائچہ (Birth Chart)' },
  { value: 'istikhara', label: 'استخارہ (Istikhara)' },
  { value: 'marriage', label: 'شادی کے مسائل (Marriage)' },
  { value: 'family', label: 'خاندانی مسائل (Family)' },
  { value: 'business', label: 'کاروبار (Business)' },
  { value: 'health', label: 'صحت (Health)' },
  { value: 'blackmagic', label: 'کالا جادو (Black Magic)' },
  { value: 'other', label: 'دیگر (Other)' },
];

const ContactSection = () => {
  const whatsappNumber = '03421418986';
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/^0/, '92')}`;

  const [formData, setFormData] = useState({
    name: '',
    problemType: '',
    dob: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*نیا پیغام*%0A%0A*نام:* ${formData.name}%0A*مسئلے کی قسم:* ${formData.problemType}%0A*تاریخ پیدائش:* ${formData.dob}%0A*پیغام:* ${formData.message}`;
    
    window.open(`${whatsappLink}?text=${message}`, '_blank');
    toast.success('واٹس ایپ کھل رہا ہے...');
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-urdu text-secondary text-lg mb-2 block">
            رابطہ کریں
          </span>
          <h2 className="font-urdu text-3xl md:text-4xl font-bold gradient-text-gold mb-4">
            ہم سے رابطہ کریں
          </h2>
          <p className="font-urdu text-muted-foreground max-w-xl mx-auto">
            اپنے مسائل کے حل کے لیے ابھی رابطہ کریں
          </p>
          <div className="section-divider mt-8 max-w-md mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* WhatsApp Card */}
            <div className="spiritual-card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center">
                  <MessageCircle className="h-8 w-8 text-green-500" />
                </div>
                <div className="text-right flex-1">
                  <h3 className="font-urdu text-xl font-bold text-foreground">
                    واٹس ایپ
                  </h3>
                  <p className="text-muted-foreground">24/7 دستیاب</p>
                </div>
              </div>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn w-full justify-center text-white"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{whatsappNumber}</span>
              </a>
            </div>

            {/* Phone Card */}
            <div className="spiritual-card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <Phone className="h-8 w-8 text-primary" />
                </div>
                <div className="text-right flex-1">
                  <h3 className="font-urdu text-xl font-bold text-foreground">
                    براہ راست کال
                  </h3>
                  <p className="text-muted-foreground">صبح 9 بجے سے رات 10 بجے تک</p>
                </div>
              </div>
              <a 
                href={`tel:${whatsappNumber}`}
                className="mystical-btn w-full justify-center text-primary-foreground"
              >
                <Phone className="h-5 w-5 mr-2" />
                <span>{whatsappNumber}</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="spiritual-card p-8">
            <h3 className="font-urdu text-2xl font-bold text-foreground mb-6 text-right">
              پیغام بھیجیں
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-urdu text-sm text-foreground/80 block mb-2 text-right">
                  نام
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="اپنا نام لکھیں"
                  className="bg-input/50 border-border/50 text-right font-urdu"
                  required
                />
              </div>

              <div>
                <label className="font-urdu text-sm text-foreground/80 block mb-2 text-right">
                  مسئلے کی قسم
                </label>
                <Select
                  value={formData.problemType}
                  onValueChange={(value) => setFormData({ ...formData, problemType: value })}
                >
                  <SelectTrigger className="bg-input/50 border-border/50 text-right font-urdu">
                    <SelectValue placeholder="منتخب کریں" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border/50">
                    {problemTypes.map((type) => (
                      <SelectItem 
                        key={type.value} 
                        value={type.value}
                        className="font-urdu text-right"
                      >
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="font-urdu text-sm text-foreground/80 block mb-2 text-right">
                  تاریخ پیدائش (زائچہ کے لیے)
                </label>
                <div className="relative">
                  <Input
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    className="bg-input/50 border-border/50"
                  />
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="font-urdu text-sm text-foreground/80 block mb-2 text-right">
                  پیغام
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="اپنا مسئلہ تفصیل سے لکھیں"
                  className="bg-input/50 border-border/50 text-right font-urdu min-h-[120px]"
                  required
                />
              </div>

              <Button 
                type="submit"
                className="w-full mystical-btn text-primary-foreground"
              >
                <Send className="h-5 w-5 mr-2" />
                <span className="font-urdu">واٹس ایپ پر بھیجیں</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
