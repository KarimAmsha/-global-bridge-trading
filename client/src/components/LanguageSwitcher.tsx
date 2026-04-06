import { useLanguage } from '@/contexts/LanguageContext';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const languages = [
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  ] as const;

  return (
    <div className="flex items-center gap-1 bg-white rounded-lg p-1 border border-border shadow-sm">
      <Globe className="w-4 h-4 text-muted-foreground mx-2" />
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code as 'ar' | 'en' | 'tr')}
          className={`px-3 py-1.5 rounded transition-all text-sm font-medium ${
            language === lang.code
              ? 'bg-primary text-white'
              : 'text-foreground hover:bg-secondary'
          }`}
          title={lang.name}
        >
          {lang.flag} {lang.code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
