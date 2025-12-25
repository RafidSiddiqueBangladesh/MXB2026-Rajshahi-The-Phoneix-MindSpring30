import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export interface UserApiKey {
  id: string;
  user_id: string;
  platform: string;
  api_key: string;
  is_connected: boolean;
  last_verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export function useUserApiKeys() {
  const [apiKeys, setApiKeys] = useState<UserApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchApiKeys = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('user_api_keys')
        .select('*')
        .order('platform');

      if (error) throw error;
      setApiKeys(data || []);
    } catch (error: any) {
      console.error('Error fetching API keys:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveApiKey = async (platform: string, apiKey: string): Promise<boolean> => {
    if (!user) return false;
    
    setIsSaving(true);
    try {
      const existing = apiKeys.find(k => k.platform === platform);
      
      if (existing) {
        const { error } = await supabase
          .from('user_api_keys')
          .update({ 
            api_key: apiKey,
            is_connected: false,
            last_verified_at: null 
          })
          .eq('id', existing.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('user_api_keys')
          .insert({
            user_id: user.id,
            platform,
            api_key: apiKey,
            is_connected: false
          });

        if (error) throw error;
      }

      await fetchApiKeys();
      
      toast({
        title: 'API Key Saved',
        description: `Your ${platform} API key has been saved securely.`,
      });
      
      return true;
    } catch (error: any) {
      console.error('Error saving API key:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to save API key',
        variant: 'destructive',
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const deleteApiKey = async (platform: string): Promise<boolean> => {
    if (!user) return false;
    
    try {
      const { error } = await supabase
        .from('user_api_keys')
        .delete()
        .eq('user_id', user.id)
        .eq('platform', platform);

      if (error) throw error;
      
      setApiKeys(prev => prev.filter(k => k.platform !== platform));
      
      toast({
        title: 'API Key Removed',
        description: `Your ${platform} API key has been removed.`,
      });
      
      return true;
    } catch (error: any) {
      console.error('Error deleting API key:', error);
      return false;
    }
  };

  const verifyAndConnect = async (platform: string): Promise<boolean> => {
    if (!user) return false;
    
    const key = apiKeys.find(k => k.platform === platform);
    if (!key) return false;

    try {
      // Call the edge function to verify the API key
      const { data, error } = await supabase.functions.invoke('verify-api-key', {
        body: { platform, apiKey: key.api_key }
      });

      if (error) throw error;

      if (data?.valid) {
        await supabase
          .from('user_api_keys')
          .update({ 
            is_connected: true,
            last_verified_at: new Date().toISOString()
          })
          .eq('id', key.id);

        await fetchApiKeys();
        
        toast({
          title: 'Connected!',
          description: `Successfully connected to ${platform}.`,
        });
        
        return true;
      } else {
        toast({
          title: 'Invalid API Key',
          description: data?.message || `Could not verify ${platform} API key.`,
          variant: 'destructive',
        });
        return false;
      }
    } catch (error: any) {
      console.error('Error verifying API key:', error);
      toast({
        title: 'Verification Failed',
        description: error.message || 'Could not verify API key',
        variant: 'destructive',
      });
      return false;
    }
  };

  const getApiKey = (platform: string): UserApiKey | undefined => {
    return apiKeys.find(k => k.platform === platform);
  };

  const isConnected = (platform: string): boolean => {
    const key = apiKeys.find(k => k.platform === platform);
    return key?.is_connected || false;
  };

  useEffect(() => {
    if (user) {
      fetchApiKeys();
    }
  }, [user]);

  return {
    apiKeys,
    isLoading,
    isSaving,
    fetchApiKeys,
    saveApiKey,
    deleteApiKey,
    verifyAndConnect,
    getApiKey,
    isConnected,
  };
}
