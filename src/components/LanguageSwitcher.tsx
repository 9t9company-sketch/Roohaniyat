import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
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
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr' },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState<Language>(
    languages.find(l => l.code === i18n.language) || languages[1]
  );

  useEffect(() => {
    // Update state if i18n language changes (e.g. from detection)
    const lang = languages.find(l => l.code === i18n.language);
    if (lang) {
      setCurrentLang(lang);
      document.documentElement.dir = lang.dir;
      document.documentElement.lang = lang.code;
    }
  }, [i18n.language]);

  const handleLanguageChange = (lang: Language) => {
    i18n.changeLanguage(lang.code);
    setCurrentLang(lang);
    document.documentElement.dir = lang.dir;
    document.documentElement.lang = lang.code;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm"
          className="gap-2 text-muted-foreground hover:text-foreground hover:bg-transparent"
        >
          <Globe className="h-4 w-4" />
          <span className={`text-sm ${currentLang.dir === 'rtl' ? 'font-urdu' : 'font-sans'}`}>
            {currentLang.nativeName}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className="bg-white border-slate-200"
        align="end"
      >
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang)}
            className={`cursor-pointer justify-between gap-4 ${
              currentLang.code === lang.code ? 'bg-slate-50 text-emerald-600 font-medium' : 'text-slate-700'
            }`}
          >
            <span className={lang.dir === 'rtl' ? 'font-urdu' : 'font-sans'}>
              {lang.nativeName}
            </span>
            <span className="text-slate-400 text-xs">
              {lang.name}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
