import { Moon, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

import AudioPlayer from './AudioPlayer';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const isRtl = i18n.dir() === 'rtl';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('header.services'), href: '#services' },
    { name: t('header.about'), href: '#about' },
    { name: t('header.articles'), href: '#articles' },
    { name: t('header.contact'), href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      <AudioPlayer />
      <div 
        className={`w-full transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
          
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side={isRtl ? 'right' : 'left'} className="w-[300px] bg-background border-l border-primary/10">
                <div className="flex flex-col gap-8 mt-8">
                  <div className="flex items-center gap-3 justify-center">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                      <Moon className="h-6 w-6 fill-primary/20" />
                    </div>
                    <div className={isRtl ? 'text-right' : 'text-left'}>
                      <h1 className={`text-xl font-bold text-foreground ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                        {t('header.title')}
                      </h1>
                    </div>
                  </div>
                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <a 
                        key={link.name} 
                        href={link.href} 
                        className={`text-lg font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 px-4 py-3 rounded-lg transition-colors ${isRtl ? 'font-urdu text-right' : 'font-sans text-left'}`}
                      >
                        {link.name}
                      </a>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Nav - Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-lg font-medium text-foreground/80 hover:text-primary transition-colors relative group ${isRtl ? 'font-urdu' : 'font-sans'}`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Logo */}
          <div className="flex items-center gap-3 order-first md:order-none">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white shadow-lg shadow-primary/20">
              <Moon className="h-5 w-5 fill-white/20" />
            </div>
            <div className={`hidden sm:block ${isRtl ? 'text-right' : 'text-left'}`}>
              <h1 className={`text-xl font-bold text-primary leading-none pt-1 ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                {t('header.title')}
              </h1>
              <p className={`text-xs text-muted-foreground ${isRtl ? 'font-urdu' : 'font-sans'}`}>
                {t('header.subtitle')}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button className={`hidden md:inline-flex bg-secondary hover:bg-secondary/90 text-white rounded-full px-6 ${isRtl ? 'font-urdu' : 'font-sans'}`}>
              {t('header.donate')}
            </Button>
          </div>

        </div>
      </div>
      </div>
    </header>
  );
};

export default Header;
