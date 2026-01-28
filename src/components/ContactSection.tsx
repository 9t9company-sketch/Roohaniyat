import { useState } from 'react';
import { MessageCircle, Phone, Send, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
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

const ContactSection = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';
  const whatsappNumber = '03421418986';
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/^0/, '92')}`;

  const problemTypes = [
    { value: 'zaicha', label: t('problemTypes.zaicha') },
    { value: 'istikhara', label: t('problemTypes.istikhara') },
    { value: 'marriage', label: t('problemTypes.marriage') },
    { value: 'family', label: t('problemTypes.family') },
    { value: 'business', label: t('problemTypes.business') },
    { value: 'health', label: t('problemTypes.health') },
    { value: 'blackmagic', label: t('problemTypes.blackmagic') },
    { value: 'other', label: t('problemTypes.other') },
  ];

  const [formData, setFormData] = useState({
    name: '',
    problemType: '',
    dob: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*${t('contact.form.message')}*%0A%0A*${t('contact.form.name')}:* ${formData.name}%0A*${t('contact.form.problemType')}:* ${formData.problemType}%0A*${t('contact.form.dob')}:* ${formData.dob}%0A*${t('contact.form.message')}:* ${formData.message}`;
    
    window.open(`${whatsappLink}?text=${message}`, '_blank');
    toast.success(t('contact.form.send'));
  };

  return (
    <section id="contact" className="relative py-24 bg-secondary/5">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-overlay opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className={`text-primary text-lg mb-2 block ${isRtl ? 'font-urdu' : 'font-sans'}`}>
            {t('contact.subtitle')}
          </span>
          <h2 className={`text-4xl md:text-5xl font-bold text-foreground mb-4 ${isRtl ? 'font-urdu' : 'font-sans'}`}>
            {t('contact.title')}
          </h2>
          <p className={`text-lg text-muted-foreground max-w-xl mx-auto ${isRtl ? 'font-urdu' : 'font-sans'}`}>
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-primary/10 relative overflow-hidden">
             <div className={`absolute top-0 w-32 h-32 bg-primary/5 -z-10 ${isRtl ? 'right-0 rounded-bl-full' : 'left-0 rounded-br-full'}`} />
             
             <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className={`text-foreground font-medium ${isRtl ? 'font-urdu pr-2' : 'font-sans pl-2'}`}>{t('contact.form.name')}</label>
                  <Input 
                    required
                    placeholder={t('contact.form.placeholderName')}
                    className={`h-12 bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary/20 ${isRtl ? 'font-urdu text-right' : 'font-sans text-left'}`}
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className={`text-foreground font-medium ${isRtl ? 'font-urdu pr-2' : 'font-sans pl-2'}`}>{t('contact.form.problemType')}</label>
                    <Select onValueChange={(val) => setFormData({...formData, problemType: val})}>
                      <SelectTrigger className={`h-12 bg-gray-50 border-gray-200 ${isRtl ? 'font-urdu text-right flex-row-reverse' : 'font-sans text-left'}`}>
                        <SelectValue placeholder={t('contact.form.select')} />
                      </SelectTrigger>
                      <SelectContent>
                        {problemTypes.map((type) => (
                          <SelectItem key={type.value} value={type.label} className={`${isRtl ? 'font-urdu text-right justify-end' : 'font-sans text-left'}`}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className={`text-foreground font-medium ${isRtl ? 'font-urdu pr-2' : 'font-sans pl-2'}`}>{t('contact.form.dob')}</label>
                    <div className="relative">
                      <Input 
                        type="date"
                        className={`h-12 bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary/20 ${isRtl ? 'font-urdu text-right pr-10' : 'font-sans text-left pl-10'}`}
                        value={formData.dob}
                        onChange={(e) => setFormData({...formData, dob: e.target.value})}
                      />
                      <Calendar className={`absolute top-3.5 h-5 w-5 text-muted-foreground pointer-events-none ${isRtl ? 'right-3' : 'left-3'}`} />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className={`text-foreground font-medium ${isRtl ? 'font-urdu pr-2' : 'font-sans pl-2'}`}>{t('contact.form.message')}</label>
                  <Textarea 
                    required
                    placeholder={t('contact.form.placeholderMessage')}
                    className={`min-h-[150px] bg-gray-50 border-gray-200 focus:border-primary focus:ring-primary/20 resize-none ${isRtl ? 'font-urdu text-right' : 'font-sans text-left'}`}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <Button 
                  type="submit" 
                  className={`w-full h-14 bg-primary hover:bg-primary/90 text-white text-lg rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all ${isRtl ? 'font-urdu' : 'font-sans'}`}
                >
                  <Send className={`w-5 h-5 ${isRtl ? 'ml-2' : 'mr-2'}`} />
                  {t('contact.form.send')}
                </Button>
             </form>
          </div>

          {/* Map & Info */}
          <div className="space-y-8">
            {/* Map Placeholder */}
            <div className="h-80 bg-gray-100 rounded-3xl border border-primary/10 overflow-hidden relative group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.5593175440625!2d74.3400!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(100%) opacity(0.8)' }} 
                allowFullScreen 
                loading="lazy"
                className="group-hover:filter-none transition-all duration-700"
              />
              <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
              <div className={`absolute bottom-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-sm border border-primary/20 whitespace-nowrap ${isRtl ? 'right-4' : 'left-4'}`}>
                <p className={`text-sm font-bold text-primary ${isRtl ? 'font-urdu' : 'font-sans'}`}>📍 {t('contact.info.address')}</p>
              </div>
            </div>

            {/* Quick Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
               <a 
                 href={whatsappLink}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 hover:border-green-300 hover:shadow-md transition-all group flex flex-col items-center text-center gap-3"
               >
                 <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                   <MessageCircle size={24} />
                 </div>
                 <div>
                   <h3 className={`font-bold text-foreground ${isRtl ? 'font-urdu' : 'font-sans'}`}>{t('contact.info.whatsapp')}</h3>
                   <p className="text-sm text-muted-foreground dir-ltr">{whatsappNumber}</p>
                 </div>
               </a>

               <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/10 hover:border-primary/30 hover:shadow-md transition-all group flex flex-col items-center text-center gap-3">
                 <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                   <Phone size={24} />
                 </div>
                 <div>
                   <h3 className={`font-bold text-foreground ${isRtl ? 'font-urdu' : 'font-sans'}`}>{t('contact.info.call')}</h3>
                   <p className="text-sm text-muted-foreground dir-ltr">{whatsappNumber}</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
