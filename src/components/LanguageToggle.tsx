import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className={cn(
        'flex items-center gap-2 px-3 py-2 rounded-lg',
        'bg-muted/50 hover:bg-muted transition-colors duration-200',
        'text-sm font-medium',
        className
      )}
      aria-label="Toggle language"
    >
      <Globe className="w-4 h-4" />
      <span className="font-semibold">
        {language === 'en' ? 'বাং' : 'EN'}
      </span>
    </button>
  );
}
