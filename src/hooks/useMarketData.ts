import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface MarketData {
  id: string;
  district: string;
  district_bn: string | null;
  gdp_projection: number | null;
  development_index: number | null;
  population: number | null;
  market_size: number | null;
  famous_products: string[] | null;
  region: string | null;
  region_type: string | null;
  country: string | null;
  country_bn: string | null;
  parent_location_id: string | null;
  created_at: string;
  updated_at: string;
}

export function useMarketData() {
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchMarketData = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('market_data')
        .select('*')
        .order('gdp_projection', { ascending: false });

      if (error) throw error;
      setMarketData(data || []);
    } catch (error: any) {
      console.error('Error fetching market data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMarketData();
  }, []);

  return {
    marketData,
    isLoading,
    fetchMarketData,
  };
}
