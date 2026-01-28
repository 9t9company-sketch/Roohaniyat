import { Moon, Star } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/30">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <Moon className="h-8 w-8 text-secondary fill-secondary/20" />
              <Star className="h-3 w-3 text-primary absolute -top-1 -right-1 fill-primary" />
            </div>
            <div className="text-right">
              <h1 className="font-urdu text-lg md:text-xl font-bold gradient-text-gold leading-tight">
                خانقاہ ابو العطا
              </h1>
              <p className="font-urdu text-xs text-muted-foreground">
                مرکز مطب روحانی
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground/80 hover:text-primary transition-colors font-urdu">
              خدمات
            </a>
            <a href="#about" className="text-foreground/80 hover:text-primary transition-colors font-urdu">
              تعارف
            </a>
            <a href="#contact" className="text-foreground/80 hover:text-primary transition-colors font-urdu">
              رابطہ
            </a>
          </nav>

          {/* Language Switcher */}
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
};

export default Header;
