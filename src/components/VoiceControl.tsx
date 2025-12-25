import React, { useState, useEffect, useCallback } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

interface VoiceControlProps {
  onCommand?: (command: string) => void;
}

// Voice commands mapping
const voiceCommands: Record<string, Record<string, string>> = {
  en: {
    'open dashboard': '/dashboard',
    'go to dashboard': '/dashboard',
    'show dashboard': '/dashboard',
    'open market': '/dashboard?tab=market',
    'market analysis': '/dashboard?tab=market',
    'show market': '/dashboard?tab=market',
    'open demand': '/dashboard?tab=demand',
    'demand forecast': '/dashboard?tab=demand',
    'open price': '/dashboard?tab=price',
    'price optimizer': '/dashboard?tab=price',
    'open inventory': '/dashboard?tab=inventory',
    'show inventory': '/dashboard?tab=inventory',
    'open social': '/dashboard?tab=social',
    'social buzz': '/dashboard?tab=social',
    'open copilot': '/dashboard?tab=copilot',
    'ai copilot': '/dashboard?tab=copilot',
    'open integrations': '/dashboard?tab=integrations',
    'open local': '/dashboard?tab=local',
    'local insights': '/dashboard?tab=local',
    'open competitors': '/dashboard?tab=competitor',
    'competitor analysis': '/dashboard?tab=competitor',
    'go home': '/',
    'home page': '/',
    'sign out': 'logout',
    'log out': 'logout',
  },
  bn: {
    'ড্যাশবোর্ড খুলো': '/dashboard',
    'ড্যাশবোর্ড দেখাও': '/dashboard',
    'বাজার বিশ্লেষণ': '/dashboard?tab=market',
    'বাজার খুলো': '/dashboard?tab=market',
    'চাহিদার পূর্বাভাস': '/dashboard?tab=demand',
    'মূল্য অপটিমাইজার': '/dashboard?tab=price',
    'ইনভেন্টরি খুলো': '/dashboard?tab=inventory',
    'সোশ্যাল বাজ': '/dashboard?tab=social',
    'এআই কোপাইলট': '/dashboard?tab=copilot',
    'হোম পেজ': '/',
    'হোমে যাও': '/',
    'লগ আউট': 'logout',
  },
};

export function VoiceControl({ onCommand }: VoiceControlProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const { toast } = useToast();
  const { language } = useLanguage();

  useEffect(() => {
    // Check for Web Speech API support
    setIsSupported('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
  }, []);

  const startListening = useCallback(() => {
    if (!isSupported) {
      toast({
        title: language === 'en' ? 'Not Supported' : 'সমর্থিত নয়',
        description: language === 'en' 
          ? 'Voice control is not supported in this browser' 
          : 'এই ব্রাউজারে ভয়েস কন্ট্রোল সমর্থিত নয়',
        variant: 'destructive',
      });
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = language === 'bn' ? 'bn-BD' : 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      toast({
        title: language === 'en' ? 'Listening...' : 'শুনছি...',
        description: language === 'en' 
          ? 'Say a command like "Open Dashboard"' 
          : '"ড্যাশবোর্ড খুলো" এর মতো কমান্ড বলুন',
      });
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      const commands = voiceCommands[language] || voiceCommands.en;
      
      let matched = false;
      for (const [command, action] of Object.entries(commands)) {
        if (transcript.includes(command.toLowerCase())) {
          matched = true;
          if (action === 'logout') {
            onCommand?.('logout');
          } else {
            window.location.href = action;
          }
          toast({
            title: language === 'en' ? 'Command recognized' : 'কমান্ড চিনতে পেরেছি',
            description: `"${transcript}"`,
          });
          break;
        }
      }

      if (!matched) {
        toast({
          title: language === 'en' ? 'Command not recognized' : 'কমান্ড চিনতে পারিনি',
          description: `"${transcript}"`,
          variant: 'destructive',
        });
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }, [isSupported, language, onCommand, toast]);

  if (!isSupported) {
    return null;
  }

  return (
    <button
      onClick={startListening}
      className={cn(
        'voice-button',
        isListening && 'active'
      )}
      aria-label={isListening ? 'Listening' : 'Start voice control'}
    >
      <span className="relative z-10">
        {isListening ? (
          <Mic className="w-5 h-5 text-primary animate-pulse" />
        ) : (
          <MicOff className="w-5 h-5 text-muted-foreground" />
        )}
      </span>
    </button>
  );
}
