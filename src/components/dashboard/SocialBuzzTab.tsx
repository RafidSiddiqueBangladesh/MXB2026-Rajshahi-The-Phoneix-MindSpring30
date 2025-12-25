import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RefreshCw, Globe, TrendingUp, Image, ExternalLink, Clock, Search, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { firecrawlApi } from '@/lib/api/firecrawl';

interface ScrapedResult {
  id: string;
  title: string;
  url: string;
  description: string;
  image?: string;
  source: string;
  timestamp: Date;
}

export function SocialBuzzTab() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ScrapedResult[]>([]);
  const [lastScraped, setLastScraped] = useState<Date | null>(null);

  const handleSearch = async () => {
    if (!query.trim()) {
      toast({
        title: language === 'bn' ? 'ত্রুটি' : 'Error',
        description: language === 'bn' ? 'অনুসন্ধান শব্দ লিখুন' : 'Please enter a search term',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      // Use Firecrawl search API
      const searchQuery = platform === 'all' 
        ? `${query} Bangladesh ecommerce` 
        : `${query} ${platform} Bangladesh`;
      
      const response = await firecrawlApi.search(searchQuery, {
        limit: 10,
        country: 'bd',
        lang: 'bn',
        scrapeOptions: {
          formats: ['markdown'],
        },
      });

      // Handle different response structures from Firecrawl
      const dataArray = response.data?.data || response.data || [];
      
      if (response.success && Array.isArray(dataArray) && dataArray.length > 0) {
        const scrapedResults: ScrapedResult[] = dataArray.map((item: any, index: number) => ({
          id: `${Date.now()}-${index}`,
          title: item.title || item.metadata?.title || item.metadata?.ogTitle || 'No title',
          url: item.url || item.sourceURL || '',
          description: item.description || item.metadata?.description || item.markdown?.substring(0, 200) || '',
          image: item.metadata?.ogImage || item.metadata?.image || item.screenshot || null,
          source: (() => {
            try {
              return new URL(item.url || item.sourceURL || 'https://example.com').hostname;
            } catch {
              return 'Unknown';
            }
          })(),
          timestamp: new Date(),
        }));
        
        setResults(scrapedResults);
        setLastScraped(new Date());
        toast({
          title: language === 'bn' ? 'সফল' : 'Success',
          description: language === 'bn' ? `${scrapedResults.length}টি ফলাফল পাওয়া গেছে` : `Found ${scrapedResults.length} results`,
        });
      } else {
        toast({
          title: language === 'bn' ? 'ত্রুটি' : 'Error',
          description: response.error || 'Failed to scrape data',
          variant: 'destructive',
        });
      }
    } catch (error: any) {
      console.error('Scraping error:', error);
      toast({
        title: language === 'bn' ? 'ত্রুটি' : 'Error',
        description: error.message || 'Failed to scrape data',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleScrapeUrl = async (url: string) => {
    setIsLoading(true);
    try {
      const response = await firecrawlApi.scrape(url, {
        formats: ['markdown', 'screenshot'],
        onlyMainContent: true,
      });

      if (response.success) {
        toast({
          title: language === 'bn' ? 'সফল' : 'Success',
          description: language === 'bn' ? 'পেজ স্ক্র্যাপ করা হয়েছে' : 'Page scraped successfully',
        });
      }
    } catch (error: any) {
      console.error('Scrape error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Demo data for initial display
  const demoResults: ScrapedResult[] = [
    {
      id: '1',
      title: 'Winter Fashion Trends 2024 - Bangladesh',
      url: 'https://daraz.com.bd/winter-collection',
      description: 'Top winter fashion items trending in Bangladesh. Jackets, sweaters, and more...',
      image: 'https://placehold.co/300x200/1a1a2e/00d4ff?text=Winter+Fashion',
      source: 'daraz.com.bd',
      timestamp: new Date(),
    },
    {
      id: '2',
      title: 'Smart Watch Sales Surge in Dhaka',
      url: 'https://facebook.com/marketplace',
      description: 'Smart watches becoming increasingly popular among young professionals...',
      image: 'https://placehold.co/300x200/1a1a2e/ff6b9d?text=Smart+Watch',
      source: 'facebook.com',
      timestamp: new Date(),
    },
    {
      id: '3',
      title: 'E-commerce Growth in Bangladesh 2024',
      url: 'https://business.com/bd-ecommerce',
      description: 'Bangladesh e-commerce sector sees 40% growth in 2024...',
      image: 'https://placehold.co/300x200/1a1a2e/a855f7?text=E-commerce',
      source: 'business.com',
      timestamp: new Date(),
    },
  ];

  const displayResults = results.length > 0 ? results : demoResults;

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <GlassCard className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder={language === 'bn' ? 'কী খুঁজছেন? (যেমন: winter jacket, smart watch)' : 'What are you looking for? (e.g., winter jacket, smart watch)'}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10 bg-muted/50 h-12"
              />
            </div>
          </div>
          <Tabs value={platform} onValueChange={setPlatform} className="w-auto">
            <TabsList className="bg-muted/30">
              <TabsTrigger value="all">{language === 'bn' ? 'সব' : 'All'}</TabsTrigger>
              <TabsTrigger value="facebook">Facebook</TabsTrigger>
              <TabsTrigger value="daraz">Daraz</TabsTrigger>
              <TabsTrigger value="amazon">Amazon</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button 
            onClick={handleSearch} 
            disabled={isLoading}
            className="bg-gradient-primary text-primary-foreground h-12 px-6"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Globe className="w-5 h-5 mr-2" />
                {language === 'bn' ? 'লাইভ স্ক্র্যাপ' : 'Live Scrape'}
              </>
            )}
          </Button>
        </div>
        {lastScraped && (
          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {language === 'bn' ? 'সর্বশেষ স্ক্র্যাপ:' : 'Last scraped:'} {lastScraped.toLocaleTimeString()}
          </p>
        )}
      </GlassCard>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <GlassCard className="p-4 text-center">
          <TrendingUp className="w-6 h-6 mx-auto mb-2 text-success" />
          <p className="text-2xl font-bold text-success">{displayResults.length}</p>
          <p className="text-xs text-muted-foreground">{language === 'bn' ? 'ট্রেন্ডিং আইটেম' : 'Trending Items'}</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <Globe className="w-6 h-6 mx-auto mb-2 text-primary" />
          <p className="text-2xl font-bold gradient-text">4</p>
          <p className="text-xs text-muted-foreground">{language === 'bn' ? 'প্ল্যাটফর্ম' : 'Platforms'}</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <RefreshCw className="w-6 h-6 mx-auto mb-2 text-warning" />
          <p className="text-2xl font-bold text-warning">24/7</p>
          <p className="text-xs text-muted-foreground">{language === 'bn' ? 'লাইভ মনিটরিং' : 'Live Monitoring'}</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <Image className="w-6 h-6 mx-auto mb-2 text-primary" />
          <p className="text-2xl font-bold gradient-text">AI</p>
          <p className="text-xs text-muted-foreground">{language === 'bn' ? 'স্মার্ট স্ক্র্যাপিং' : 'Smart Scraping'}</p>
        </GlassCard>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayResults.map((result) => (
          <GlassCard key={result.id} hover className="overflow-hidden">
            {result.image && (
              <div className="h-40 overflow-hidden">
                <img 
                  src={result.image} 
                  alt={result.title}
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </div>
            )}
            <div className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="font-semibold text-sm line-clamp-2">{result.title}</h4>
                <a 
                  href={result.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors flex-shrink-0"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{result.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs px-2 py-1 bg-primary/10 rounded-full text-primary">{result.source}</span>
                <span className="text-xs text-muted-foreground">
                  {result.timestamp.toLocaleDateString()}
                </span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
          <GlassCard className="p-8 text-center">
            <Loader2 className="w-12 h-12 mx-auto mb-4 text-primary animate-spin" />
            <p className="text-lg font-semibold gradient-text">
              {language === 'bn' ? 'লাইভ স্ক্র্যাপিং চলছে...' : 'Live Scraping in Progress...'}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              {language === 'bn' ? 'Firecrawl AI দিয়ে ডাটা সংগ্রহ হচ্ছে' : 'Collecting data with Firecrawl AI'}
            </p>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
