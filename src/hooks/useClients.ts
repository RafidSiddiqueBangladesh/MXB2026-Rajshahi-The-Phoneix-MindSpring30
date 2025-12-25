import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export interface Client {
  id: string;
  admin_id: string;
  client_name: string;
  client_name_bn: string | null;
  email: string | null;
  phone: string | null;
  company: string | null;
  company_bn: string | null;
  status: string;
  total_revenue: number;
  total_products: number;
  last_activity: string;
  created_at: string;
  updated_at: string;
}

export function useClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchClients = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setClients((data as Client[]) || []);
    } catch (error: any) {
      console.error('Error fetching clients:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addClient = async (client: Partial<Client>) => {
    if (!user) return null;

    try {
      const insertData = {
        admin_id: user.id,
        client_name: client.client_name || 'Unknown',
        client_name_bn: client.client_name_bn || null,
        email: client.email || null,
        phone: client.phone || null,
        company: client.company || null,
        company_bn: client.company_bn || null,
        status: client.status || 'active',
        total_revenue: client.total_revenue || 0,
        total_products: client.total_products || 0,
      };

      const { data, error } = await supabase
        .from('clients')
        .insert(insertData)
        .select()
        .single();

      if (error) throw error;
      
      setClients(prev => [(data as Client), ...prev]);
      toast({
        title: 'Success',
        description: 'Client added successfully',
      });
      return data as Client;
    } catch (error: any) {
      console.error('Error adding client:', error);
      toast({
        title: 'Error',
        description: 'Failed to add client',
        variant: 'destructive',
      });
      return null;
    }
  };

  const updateClient = async (id: string, updates: Partial<Client>) => {
    try {
      const { data, error } = await supabase
        .from('clients')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      
      setClients(prev => prev.map(c => c.id === id ? (data as Client) : c));
      return data as Client;
    } catch (error: any) {
      console.error('Error updating client:', error);
      return null;
    }
  };

  const deleteClient = async (id: string) => {
    try {
      const { error } = await supabase
        .from('clients')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      setClients(prev => prev.filter(c => c.id !== id));
      toast({
        title: 'Success',
        description: 'Client removed successfully',
      });
      return true;
    } catch (error: any) {
      console.error('Error deleting client:', error);
      return false;
    }
  };

  useEffect(() => {
    if (user && (user.role === 'admin' || user.role === 'root_admin')) {
      fetchClients();
    } else {
      setIsLoading(false);
    }
  }, [user]);

  return {
    clients,
    isLoading,
    fetchClients,
    addClient,
    updateClient,
    deleteClient,
  };
}
