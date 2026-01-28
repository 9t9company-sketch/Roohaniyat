import { useState } from 'react';
import { Globe } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface Language {
  code: string;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

const languages: Language[] = [
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', dir: 'rtl' },
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
];

const LanguageSwitcher = () => {
  const [currentLang, setCurrentLang] = useState<Language>(languages[0]);

  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
    document.documentElement.dir = lang.dir;
    document.documentElement.lang = lang.code;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="gap-2 border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-primary/20 hover:border-primary/50 transition-all"
        >
          <Globe className="h-4 w-4 text-primary" />
          <span className="font-urdu">{currentLang.nativeName}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className="bg-card/95 backdrop-blur-md border-border/50"
        align="end"
      >
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang)}
            className={`cursor-pointer hover:bg-primary/20 ${
              currentLang.code === lang.code ? 'bg-primary/10 text-primary' : ''
            }`}
          >
            <span className={lang.dir === 'rtl' ? 'font-urdu' : ''}>
              {lang.nativeName}
            </span>
            <span className="text-muted-foreground text-sm ml-2">
              ({lang.name})
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
