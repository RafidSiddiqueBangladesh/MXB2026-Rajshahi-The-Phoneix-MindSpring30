import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface PriceElasticity {
  id: string;
  city: string;
  city_bn: string | null;
  product_category: string;
  product_category_bn: string | null;
  date: string;
  elasticity_value: number;
  price_change_percent: number | null;
  demand_change_percent: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

interface ElasticityFilters {
  city?: string;
  product_category?: string;
  startDate?: string;
  endDate?: string;
}

export function usePriceElasticity(filters?: ElasticityFilters) {
  const [elasticityData, setElasticityData] = useState<PriceElasticity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cities, setCities] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const fetchElasticityData = async () => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('price_elasticity')
        .select('*')
        .order('date', { ascending: true });

      if (filters?.city) {
        query = query.eq('city', filters.city);
      }
      if (filters?.product_category) {
        query = query.eq('product_category', filters.product_category);
      }
      if (filters?.startDate) {
        query = query.gte('date', filters.startDate);
      }
      if (filters?.endDate) {
        query = query.lte('date', filters.endDate);
      }

      const { data, error } = await query;

      if (error) throw error;
      setElasticityData(data || []);
    } catch (error: any) {
      console.error('Error fetching elasticity data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchFilters = async () => {
    try {
      const { data: cityData } = await supabase
        .from('price_elasticity')
        .select('city')
        .order('city');

      const { data: categoryData } = await supabase
        .from('price_elasticity')
        .select('product_category')
        .order('product_category');

      if (cityData) {
        const uniqueCities = [...new Set(cityData.map(d => d.city))];
        setCities(uniqueCities);
      }
      if (categoryData) {
        const uniqueCategories = [...new Set(categoryData.map(d => d.product_category))];
        setCategories(uniqueCategories);
      }
    } catch (error: any) {
      console.error('Error fetching filters:', error);
    }
  };

  const addElasticityData = async (data: Omit<PriceElasticity, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data: newData, error } = await supabase
        .from('price_elasticity')
        .insert(data)
        .select()
        .single();

      if (error) throw error;
      await fetchElasticityData();
      return newData;
    } catch (error: any) {
      console.error('Error adding elasticity data:', error);
      throw error;
    }
  };

  const updateElasticityData = async (id: string, updates: Partial<PriceElasticity>) => {
    try {
      const { error } = await supabase
        .from('price_elasticity')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      await fetchElasticityData();
    } catch (error: any) {
      console.error('Error updating elasticity data:', error);
      throw error;
    }
  };

  const deleteElasticityData = async (id: string) => {
    try {
      const { error } = await supabase
        .from('price_elasticity')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchElasticityData();
    } catch (error: any) {
      console.error('Error deleting elasticity data:', error);
      throw error;
    }
  };

  useEffect(() => {
    fetchElasticityData();
    fetchFilters();
  }, [filters?.city, filters?.product_category, filters?.startDate, filters?.endDate]);

  return {
    elasticityData,
    cities,
    categories,
    isLoading,
    fetchElasticityData,
    addElasticityData,
    updateElasticityData,
    deleteElasticityData,
  };
}
