import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import type { Json } from '@/integrations/supabase/types';

export interface DataUpload {
  id: string;
  user_id: string;
  upload_type: string;
  file_name: string | null;
  records_count: number;
  status: string;
  data: Json;
  created_at: string;
}

interface ManualEntry {
  name: string;
  nameBn?: string;
  category?: string;
  price: number;
  cost?: number;
  stock: number;
}

export function useDataUpload() {
  const [uploads, setUploads] = useState<DataUpload[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchUploads = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('data_uploads')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUploads((data as DataUpload[]) || []);
    } catch (error: any) {
      console.error('Error fetching uploads:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const uploadCSV = async (file: File): Promise<boolean> => {
    if (!user) return false;
    
    setIsUploading(true);
    try {
      const text = await file.text();
      const lines = text.split('\n').filter(line => line.trim());
      const headers = lines[0].split(',').map(h => h.trim());
      
      const records: Json[] = lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim());
        const record: { [key: string]: string } = {};
        headers.forEach((header, i) => {
          record[header] = values[i];
        });
        return record;
      });

      // Create upload record
      const { data: upload, error: uploadError } = await supabase
        .from('data_uploads')
        .insert([{
          user_id: user.id,
          upload_type: 'csv',
          file_name: file.name,
          records_count: records.length,
          status: 'completed',
          data: records,
        }])
        .select()
        .single();

      if (uploadError) throw uploadError;

      // Insert as products
      const products = (records as Array<{ [key: string]: string }>).map(r => ({
        user_id: user.id,
        name: r.name || r.product_name || 'Unknown',
        name_bn: r.name_bn || null,
        category: r.category || null,
        price: parseFloat(r.price) || 0,
        cost: parseFloat(r.cost) || null,
        stock: parseInt(r.stock) || 0,
        sku: r.sku || null,
        platform: r.platform || null,
        source: 'csv',
      }));

      const { error: productsError } = await supabase
        .from('products')
        .insert(products);

      if (productsError) throw productsError;

      if (upload) {
        setUploads(prev => [(upload as DataUpload), ...prev]);
      }
      
      toast({
        title: 'Upload Successful!',
        description: `Imported ${records.length} products from ${file.name}`,
      });

      return true;
    } catch (error: any) {
      console.error('Error uploading CSV:', error);
      toast({
        title: 'Upload Failed',
        description: error.message || 'Failed to process CSV file',
        variant: 'destructive',
      });
      return false;
    } finally {
      setIsUploading(false);
    }
  };

  const addManualEntry = async (entry: ManualEntry): Promise<boolean> => {
    if (!user) return false;
    
    setIsUploading(true);
    try {
      // Add product
      const { error: productError } = await supabase
        .from('products')
        .insert([{
          user_id: user.id,
          name: entry.name,
          name_bn: entry.nameBn || null,
          category: entry.category || null,
          price: entry.price,
          cost: entry.cost || null,
          stock: entry.stock,
          source: 'manual',
        }]);

      if (productError) throw productError;

      // Create upload record with proper Json type
      const entryData: Json = {
        name: entry.name,
        nameBn: entry.nameBn || null,
        category: entry.category || null,
        price: entry.price,
        cost: entry.cost || null,
        stock: entry.stock,
      };

      const { data: upload, error: uploadError } = await supabase
        .from('data_uploads')
        .insert([{
          user_id: user.id,
          upload_type: 'manual',
          file_name: null,
          records_count: 1,
          status: 'completed',
          data: entryData,
        }])
        .select()
        .single();

      if (uploadError) throw uploadError;

      if (upload) {
        setUploads(prev => [(upload as DataUpload), ...prev]);
      }
      
      toast({
        title: 'Product Added!',
        description: `${entry.name} has been added successfully`,
      });

      return true;
    } catch (error: any) {
      console.error('Error adding manual entry:', error);
      toast({
        title: 'Failed',
        description: error.message || 'Failed to add product',
        variant: 'destructive',
      });
      return false;
    } finally {
      setIsUploading(false);
    }
  };

  const simulateIoTUpload = async (deviceId: string): Promise<boolean> => {
    if (!user) return false;
    
    setIsUploading(true);
    try {
      // Simulate IoT data with proper Json type
      const iotData: Json[] = Array.from({ length: 5 }, (_, i) => ({
        sensor_id: `${deviceId}-${i}`,
        value: Math.random() * 100,
        timestamp: new Date().toISOString(),
      }));

      const { data: upload, error } = await supabase
        .from('data_uploads')
        .insert([{
          user_id: user.id,
          upload_type: 'iot',
          file_name: deviceId,
          records_count: iotData.length,
          status: 'completed',
          data: iotData,
        }])
        .select()
        .single();

      if (error) throw error;

      if (upload) {
        setUploads(prev => [(upload as DataUpload), ...prev]);
      }
      
      toast({
        title: 'IoT Data Synced!',
        description: `Received ${iotData.length} readings from ${deviceId}`,
      });

      return true;
    } catch (error: any) {
      console.error('Error syncing IoT:', error);
      toast({
        title: 'Sync Failed',
        description: error.message || 'Failed to sync IoT data',
        variant: 'destructive',
      });
      return false;
    } finally {
      setIsUploading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchUploads();
    }
  }, [user]);

  return {
    uploads,
    isLoading,
    isUploading,
    fetchUploads,
    uploadCSV,
    addManualEntry,
    simulateIoTUpload,
  };
}
