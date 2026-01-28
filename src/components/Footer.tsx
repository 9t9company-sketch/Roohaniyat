import { Moon, Star, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-border/30 bg-card/20">
      <div className="container mx-auto px-4">
        {/* Main Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <Moon className="h-8 w-8 text-secondary fill-secondary/20" />
              <Star className="h-3 w-3 text-primary absolute -top-1 -right-1 fill-primary" />
            </div>
            <div className="text-right">
              <h3 className="font-urdu text-lg font-bold gradient-text-gold">
                خانقاہ ابو العطا
              </h3>
              <p className="font-urdu text-xs text-muted-foreground">
                مرکز مطب روحانی
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <nav className="flex items-center gap-6 font-urdu">
            <a href="#services" className="text-foreground/70 hover:text-primary transition-colors">
              خدمات
            </a>
            <a href="#about" className="text-foreground/70 hover:text-primary transition-colors">
              تعارف
            </a>
            <a href="#contact" className="text-foreground/70 hover:text-primary transition-colors">
              رابطہ
            </a>
          </nav>
        </div>

        {/* Divider */}
        <div className="section-divider mb-8" />

        {/* Disclaimer */}
        <div className="text-center mb-8">
          <p className="font-urdu text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            ⚠️ یہ ویب سائٹ صرف روحانی رہنمائی کے لیے ہے۔ تمام علاج قرآن و سنت کے مطابق ہیں۔ 
            طبی مسائل کے لیے براہ کرم ڈاکٹر سے مشورہ کریں۔
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            <span>© 2024</span>
            <span className="font-urdu">خانقاہ ابو العطا</span>
            <Heart className="h-4 w-4 text-destructive fill-destructive" />
            <span className="font-urdu">جملہ حقوق محفوظ ہیں</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
