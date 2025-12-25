import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Json } from '@/integrations/supabase/types';

export interface LocalMarket {
  id: string;
  market_data_id: string | null;
  market_type: string;
  market_name: string;
  market_name_bn: string | null;
  market_size: number | null;
  growth_rate: number | null;
  key_players: string[] | null;
  market_share: Json | null;
  trends: string[] | null;
  trends_bn: string[] | null;
  description: string | null;
  description_bn: string | null;
  created_at: string;
  updated_at: string;
}

export function useLocalMarkets(marketDataId?: string) {
  const [localMarkets, setLocalMarkets] = useState<LocalMarket[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchLocalMarkets = async () => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('local_markets')
        .select('*')
        .order('market_size', { ascending: false });

      if (marketDataId) {
        query = query.eq('market_data_id', marketDataId);
      }

      const { data, error } = await query;

      if (error) throw error;
      setLocalMarkets(data || []);
    } catch (error: any) {
      console.error('Error fetching local markets:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addLocalMarket = async (market: Omit<LocalMarket, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('local_markets')
        .insert(market)
        .select()
        .single();

      if (error) throw error;
      await fetchLocalMarkets();
      return data;
    } catch (error: any) {
      console.error('Error adding local market:', error);
      throw error;
    }
  };

  const updateLocalMarket = async (id: string, updates: Partial<LocalMarket>) => {
    try {
      const { error } = await supabase
        .from('local_markets')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      await fetchLocalMarkets();
    } catch (error: any) {
      console.error('Error updating local market:', error);
      throw error;
    }
  };

  const deleteLocalMarket = async (id: string) => {
    try {
      const { error } = await supabase
        .from('local_markets')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchLocalMarkets();
    } catch (error: any) {
      console.error('Error deleting local market:', error);
      throw error;
    }
  };

  useEffect(() => {
    fetchLocalMarkets();
  }, [marketDataId]);

  return {
    localMarkets,
    isLoading,
    fetchLocalMarkets,
    addLocalMarket,
    updateLocalMarket,
    deleteLocalMarket,
  };
}
