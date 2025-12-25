import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface TrendSource {
  id: string;
  source_type: string;
  title: string;
  title_bn: string | null;
  description: string | null;
  description_bn: string | null;
  source_url: string | null;
  author: string | null;
  author_bn: string | null;
  publication: string | null;
  publication_bn: string | null;
  published_at: string | null;
  relevance_score: number | null;
  tags: string[] | null;
  image_url: string | null;
  is_featured: boolean | null;
  created_at: string;
  updated_at: string;
}

export function useTrendSources(sourceType?: string) {
  const [trendSources, setTrendSources] = useState<TrendSource[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTrendSources = async () => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('trend_sources')
        .select('*')
        .order('relevance_score', { ascending: false });

      if (sourceType) {
        query = query.eq('source_type', sourceType);
      }

      const { data, error } = await query;

      if (error) throw error;
      setTrendSources(data || []);
    } catch (error: any) {
      console.error('Error fetching trend sources:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addTrendSource = async (source: Omit<TrendSource, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('trend_sources')
        .insert(source)
        .select()
        .single();

      if (error) throw error;
      await fetchTrendSources();
      return data;
    } catch (error: any) {
      console.error('Error adding trend source:', error);
      throw error;
    }
  };

  const updateTrendSource = async (id: string, updates: Partial<TrendSource>) => {
    try {
      const { error } = await supabase
        .from('trend_sources')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      await fetchTrendSources();
    } catch (error: any) {
      console.error('Error updating trend source:', error);
      throw error;
    }
  };

  const deleteTrendSource = async (id: string) => {
    try {
      const { error } = await supabase
        .from('trend_sources')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchTrendSources();
    } catch (error: any) {
      console.error('Error deleting trend source:', error);
      throw error;
    }
  };

  useEffect(() => {
    fetchTrendSources();
  }, [sourceType]);

  return {
    trendSources,
    isLoading,
    fetchTrendSources,
    addTrendSource,
    updateTrendSource,
    deleteTrendSource,
  };
}
