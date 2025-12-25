import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export interface ScrapedData {
  id: string;
  user_id: string;
  platform: string;
  search_query: string | null;
  product_name: string | null;
  product_name_bn: string | null;
  price: number | null;
  currency: string;
  image_url: string | null;
  seller_name: string | null;
  rating: number | null;
  reviews_count: number | null;
  product_url: string | null;
  scraped_at: string;
  created_at: string;
}

// Mock scraped data generator
const generateMockScrapedData = (query: string, platform: string): Omit<ScrapedData, 'id' | 'user_id' | 'created_at'>[] => {
  const products = [
    { name: `${query} - Premium Quality`, nameBn: `${query} - প্রিমিয়াম কোয়ালিটি`, price: 2500, seller: 'Fashion House BD' },
    { name: `${query} - Budget Friendly`, nameBn: `${query} - বাজেট ফ্রেন্ডলি`, price: 1200, seller: 'Daraz Official' },
    { name: `${query} - Traditional Design`, nameBn: `${query} - ঐতিহ্যবাহী ডিজাইন`, price: 3500, seller: 'Heritage Crafts' },
    { name: `${query} - Modern Style`, nameBn: `${query} - আধুনিক স্টাইল`, price: 1800, seller: 'StyleBD' },
    { name: `${query} - Handmade`, nameBn: `${query} - হাতে তৈরি`, price: 4200, seller: 'Artisan Collective' },
  ];

  return products.map((p, i) => ({
    platform,
    search_query: query,
    product_name: p.name,
    product_name_bn: p.nameBn,
    price: p.price + Math.floor(Math.random() * 500),
    currency: 'BDT',
    image_url: `https://picsum.photos/seed/${query}${i}/200/200`,
    seller_name: p.seller,
    rating: 3.5 + Math.random() * 1.5,
    reviews_count: Math.floor(Math.random() * 500) + 10,
    product_url: `https://${platform}.com/product/${i}`,
    scraped_at: new Date().toISOString(),
  }));
};

export function useScrapedData() {
  const [scrapedData, setScrapedData] = useState<ScrapedData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isScraping, setIsScraping] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchScrapedData = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('scraped_data')
        .select('*')
        .order('scraped_at', { ascending: false });

      if (error) throw error;
      setScrapedData(data || []);
    } catch (error: any) {
      console.error('Error fetching scraped data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const scrape = async (query: string, platform: string): Promise<ScrapedData[]> => {
    if (!user) return [];
    
    setIsScraping(true);
    try {
      // Simulate scraping delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate mock data
      const mockData = generateMockScrapedData(query, platform);

      // Insert into database
      const { data, error } = await supabase
        .from('scraped_data')
        .insert(
          mockData.map(item => ({
            ...item,
            user_id: user.id,
          }))
        )
        .select();

      if (error) throw error;

      setScrapedData(prev => [...(data || []), ...prev]);
      
      toast({
        title: 'Scraping Complete!',
        description: `Found ${data?.length || 0} products for "${query}"`,
      });

      return data || [];
    } catch (error: any) {
      console.error('Error scraping:', error);
      toast({
        title: 'Scraping Failed',
        description: error.message || 'Failed to scrape data',
        variant: 'destructive',
      });
      return [];
    } finally {
      setIsScraping(false);
    }
  };

  const deleteScrapedData = async (id: string) => {
    try {
      const { error } = await supabase
        .from('scraped_data')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      setScrapedData(prev => prev.filter(d => d.id !== id));
      return true;
    } catch (error: any) {
      console.error('Error deleting scraped data:', error);
      return false;
    }
  };

  useEffect(() => {
    if (user) {
      fetchScrapedData();
    }
  }, [user]);

  return {
    scrapedData,
    isLoading,
    isScraping,
    fetchScrapedData,
    scrape,
    deleteScrapedData,
  };
}
