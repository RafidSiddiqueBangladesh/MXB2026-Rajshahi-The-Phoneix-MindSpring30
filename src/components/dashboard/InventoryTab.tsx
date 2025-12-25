import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { GlassCard } from '@/components/ui/GlassCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProducts, Product } from '@/hooks/useProducts';
import { useAuth } from '@/contexts/AuthContext';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Package, AlertTriangle, CheckCircle, AlertCircle, Plus, Search, Upload, Trash2, Edit, X, Save, Cpu, Database, Download, ScanText } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

// Mock data for demonstration
const mockProducts: Omit<Product, 'id' | 'user_id' | 'created_at' | 'updated_at'>[] = [
  { name: 'Rice (Miniket)', name_bn: 'মিনিকেট চাল', category: 'Grains', price: 75, cost: 60, stock: 500, sku: 'GR001', platform: 'Manual', image_url: null, status: 'active', source: 'mock' },
  { name: 'Soybean Oil (5L)', name_bn: 'সয়াবিন তেল (৫ লি)', category: 'Cooking Oil', price: 850, cost: 720, stock: 120, sku: 'OL001', platform: 'Manual', image_url: null, status: 'active', source: 'mock' },
  { name: 'Sugar (Loose)', name_bn: 'চিনি (খোলা)', category: 'Sweetener', price: 120, cost: 95, stock: 15, sku: 'SW001', platform: 'Manual', image_url: null, status: 'active', source: 'mock' },
  { name: 'Lentils (Masoor)', name_bn: 'মসুর ডাল', category: 'Pulses', price: 140, cost: 110, stock: 200, sku: 'PL001', platform: 'Manual', image_url: null, status: 'active', source: 'mock' },
  { name: 'Onion', name_bn: 'পেঁয়াজ', category: 'Vegetables', price: 60, cost: 45, stock: 0, sku: 'VG001', platform: 'Manual', image_url: null, status: 'active', source: 'mock' },
  { name: 'Potato', name_bn: 'আলু', category: 'Vegetables', price: 35, cost: 25, stock: 8, sku: 'VG002', platform: 'Manual', image_url: null, status: 'active', source: 'mock' },
  { name: 'Chicken (Broiler)', name_bn: 'মুরগি (ব্রয়লার)', category: 'Meat', price: 220, cost: 180, stock: 50, sku: 'MT001', platform: 'Manual', image_url: null, status: 'active', source: 'mock' },
  { name: 'Egg (Dozen)', name_bn: 'ডিম (ডজন)', category: 'Dairy', price: 150, cost: 120, stock: 150, sku: 'DY001', platform: 'Manual', image_url: null, status: 'active', source: 'mock' },
];

export function InventoryTab() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { user } = useAuth();
  const { products, isLoading, addProduct, updateProduct, deleteProduct, fetchProducts } = useProducts();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isIoTDialogOpen, setIsIoTDialogOpen] = useState(false);
  const [isOcrDialogOpen, setIsOcrDialogOpen] = useState(false);
  const [isOcrLoading, setIsOcrLoading] = useState(false);
  const [ocrImageDataUrl, setOcrImageDataUrl] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<Product>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const iotFileInputRef = useRef<HTMLInputElement>(null);
  const ocrFileInputRef = useRef<HTMLInputElement>(null);
  const addNewOcrFileInputRef = useRef<HTMLInputElement>(null);
  const [mockDataLoaded, setMockDataLoaded] = useState(false);
  const [showMockPreview, setShowMockPreview] = useState(true);

  // New product form state
  const [newProduct, setNewProduct] = useState({
    name: '',
    name_bn: '',
    category: '',
    price: '',
    cost: '',
    stock: '',
    sku: '',
    platform: '',
  });

  // IoT device state
  const [iotDevice, setIotDevice] = useState({
    deviceId: '',
    deviceName: '',
  });

  const filteredProducts = products.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (product: Product) => {
    const stock = product.stock || 0;
    if (stock === 0) {
      return (
        <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-destructive/20 text-destructive text-xs">
          <AlertCircle className="w-3 h-3" />
          {language === 'bn' ? 'শেষ' : 'Out'}
        </span>
      );
    } else if (stock < 20) {
      return (
        <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-warning/20 text-warning text-xs">
          <AlertTriangle className="w-3 h-3" />
          {language === 'bn' ? 'কম' : 'Low'}
        </span>
      );
    } else if (stock > 100) {
      return (
        <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs">
          <Package className="w-3 h-3" />
          {language === 'bn' ? 'অতিরিক্ত' : 'Overstock'}
        </span>
      );
    }
    return (
      <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-success/20 text-success text-xs">
        <CheckCircle className="w-3 h-3" />
        {language === 'bn' ? 'স্বাভাবিক' : 'OK'}
      </span>
    );
  };

  const totalStock = products.reduce((acc, item) => acc + (item.stock || 0), 0);
  const lowStockCount = products.filter(item => (item.stock || 0) < 20).length;
  const totalValue = products.reduce((acc, item) => acc + ((item.stock || 0) * item.price), 0);

  // Load mock data
  const handleLoadMockData = async () => {
    for (const product of mockProducts) {
      await addProduct(product);
    }
    setMockDataLoaded(true);
    toast({
      title: language === 'bn' ? 'সফল' : 'Success',
      description: language === 'bn' ? 'মক ডেটা লোড হয়েছে' : 'Mock data loaded successfully',
    });
  };

  const handleCSVUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').filter(line => line.trim());
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());

      let addedCount = 0;
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim());
        const row: any = {};
        headers.forEach((header, index) => {
          row[header] = values[index];
        });

        await addProduct({
          name: row.name || row.product_name || `Product ${i}`,
          name_bn: row.name_bn || null,
          category: row.category || null,
          price: parseFloat(row.price) || 0,
          cost: parseFloat(row.cost) || null,
          stock: parseInt(row.stock) || 0,
          sku: row.sku || null,
          platform: row.platform || null,
          image_url: row.image_url || null,
          status: 'active',
          source: 'csv',
        });
        addedCount++;
      }

      toast({
        title: language === 'bn' ? 'সফল' : 'Success',
        description: language === 'bn' ? `${addedCount}টি পণ্য যোগ করা হয়েছে` : `${addedCount} products added`,
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleIoTUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target?.result as string;
      try {
        // Try to parse as JSON (common IoT format)
        const data = JSON.parse(text);
        let items = Array.isArray(data) ? data : data.items || data.products || [data];
        
        let addedCount = 0;
        for (const item of items) {
          await addProduct({
            name: item.name || item.product_name || item.item_name || `IoT Item ${addedCount + 1}`,
            name_bn: item.name_bn || null,
            category: item.category || item.type || 'IoT Import',
            price: parseFloat(item.price) || 0,
            cost: parseFloat(item.cost) || null,
            stock: parseInt(item.stock || item.quantity || item.count) || 0,
            sku: item.sku || item.barcode || item.id || null,
            platform: item.platform || `IoT-${iotDevice.deviceId || 'Unknown'}`,
            image_url: null,
            status: 'active',
            source: 'iot',
          });
          addedCount++;
        }

        toast({
          title: language === 'bn' ? 'সফল' : 'Success',
          description: language === 'bn' ? `${addedCount}টি IoT ডেটা আপলোড হয়েছে` : `${addedCount} IoT entries uploaded`,
        });
        setIsIoTDialogOpen(false);
      } catch {
        // Fallback to CSV parsing for IoT
        const lines = text.split('\n').filter(line => line.trim());
        const headers = lines[0].split(',').map(h => h.trim().toLowerCase());

        let addedCount = 0;
        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(',').map(v => v.trim());
          const row: any = {};
          headers.forEach((header, index) => {
            row[header] = values[index];
          });

          await addProduct({
            name: row.name || row.product_name || `IoT Item ${i}`,
            name_bn: row.name_bn || null,
            category: row.category || 'IoT Import',
            price: parseFloat(row.price) || 0,
            cost: parseFloat(row.cost) || null,
            stock: parseInt(row.stock || row.quantity) || 0,
            sku: row.sku || row.barcode || null,
            platform: `IoT-${iotDevice.deviceId || 'Unknown'}`,
            image_url: null,
            status: 'active',
            source: 'iot',
          });
          addedCount++;
        }

        toast({
          title: language === 'bn' ? 'সফল' : 'Success',
          description: language === 'bn' ? `${addedCount}টি IoT ডেটা আপলোড হয়েছে` : `${addedCount} IoT entries uploaded`,
        });
        setIsIoTDialogOpen(false);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.price) {
      toast({
        title: language === 'bn' ? 'ত্রুটি' : 'Error',
        description: language === 'bn' ? 'নাম এবং দাম আবশ্যক' : 'Name and price are required',
        variant: 'destructive',
      });
      return;
    }

    await addProduct({
      name: newProduct.name,
      name_bn: newProduct.name_bn || null,
      category: newProduct.category || null,
      price: parseFloat(newProduct.price),
      cost: newProduct.cost ? parseFloat(newProduct.cost) : null,
      stock: parseInt(newProduct.stock) || 0,
      sku: newProduct.sku || null,
      platform: newProduct.platform || null,
      image_url: null,
      status: 'active',
      source: 'manual',
    });

    setNewProduct({ name: '', name_bn: '', category: '', price: '', cost: '', stock: '', sku: '', platform: '' });
    setIsAddDialogOpen(false);
  };

  const downloadCsv = () => {
    if (!products.length) {
      toast({
        title: language === 'bn' ? 'তথ্য নেই' : 'No data',
        description: language === 'bn' ? 'এক্সপোর্ট করার মতো কোনো পণ্য নেই' : 'No products to export',
        variant: 'destructive',
      });
      return;
    }

    const headers = ['name', 'name_bn', 'category', 'price', 'cost', 'stock', 'sku', 'platform', 'status', 'source'];
    const escape = (v: unknown) => {
      const s = v === null || v === undefined ? '' : String(v);
      return /[\n\r,\"]/g.test(s) ? `"${s.replace(/\"/g, '""')}"` : s;
    };

    const rows = products.map((p) => headers.map((h) => escape((p as any)[h])).join(','));
    const csv = [headers.join(','), ...rows].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventory.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleOcrImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setOcrImageDataUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const runOcr = async () => {
    if (!ocrImageDataUrl) return;

    setIsOcrLoading(true);
    try {
      const { supabase } = await import('@/integrations/supabase/client');
      const { data, error } = await supabase.functions.invoke('inventory-ocr', {
        body: { imageDataUrl: ocrImageDataUrl },
      });

      // Handle specific error codes from edge function response
      if (data?.error) {
        if (data.error.includes('Rate limits')) {
          toast({
            title: language === 'bn' ? 'অনুগ্রহ করে অপেক্ষা করুন' : 'Rate Limited',
            description: language === 'bn' ? 'কিছুক্ষণ পরে আবার চেষ্টা করুন' : 'Too many requests. Please wait and try again.',
            variant: 'destructive',
          });
          return;
        }
        if (data.error.includes('Credits required')) {
          toast({
            title: language === 'bn' ? 'ক্রেডিট প্রয়োজন' : 'Credits Required',
            description: language === 'bn' ? 'চালিয়ে যেতে ক্রেডিট যোগ করুন' : 'Please add credits to continue using OCR.',
            variant: 'destructive',
          });
          return;
        }
        throw new Error(data.error);
      }

      if (error) throw error;
      if (!data?.item) throw new Error('OCR failed to extract data');

      const item = data.item as {
        name?: string;
        name_bn?: string | null;
        category?: string | null;
        price?: number | null;
        cost?: number | null;
        stock?: number | null;
        sku?: string | null;
        platform?: string | null;
      };

      setNewProduct({
        name: item.name || '',
        name_bn: item.name_bn || '',
        category: item.category || '',
        price: item.price != null ? String(item.price) : '',
        cost: item.cost != null ? String(item.cost) : '',
        stock: item.stock != null ? String(item.stock) : '',
        sku: item.sku || '',
        platform: item.platform || 'OCR',
      });

      toast({
        title: language === 'bn' ? 'তথ্য পাওয়া গেছে' : 'Extracted',
        description: language === 'bn' ? 'পণ্য তথ্য ফর্মে যুক্ত হয়েছে' : 'Product details added to the form',
      });

      setOcrImageDataUrl(null);
      setIsOcrDialogOpen(false);
      setIsAddDialogOpen(true);
    } catch (e: any) {
      toast({
        title: language === 'bn' ? 'OCR ব্যর্থ' : 'OCR failed',
        description: e?.message || 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setIsOcrLoading(false);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setEditData({
      name: product.name,
      price: product.price,
      stock: product.stock,
      category: product.category,
    });
  };

  const handleSaveEdit = async (id: string) => {
    await updateProduct(id, editData);
    setEditingId(null);
    setEditData({});
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleDelete = async (id: string) => {
    if (confirm(language === 'bn' ? 'আপনি কি নিশ্চিত?' : 'Are you sure?')) {
      await deleteProduct(id);
    }
  };

  if (!user) {
    return (
      <GlassCard className="p-6 text-center">
        <p className="text-warning">{language === 'bn' ? 'ইনভেন্টরি দেখতে লগইন করুন' : 'Please login to view inventory'}</p>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard className="p-6 text-center">
          <Package className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-sm text-muted-foreground mb-1">
            {language === 'bn' ? 'মোট স্টক' : 'Total Stock'}
          </p>
          <p className="text-3xl font-bold gradient-text">{totalStock}</p>
          <p className="text-sm text-muted-foreground">{language === 'bn' ? 'ইউনিট' : 'units'}</p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <AlertTriangle className="w-8 h-8 text-warning mx-auto mb-3" />
          <p className="text-sm text-muted-foreground mb-1">
            {language === 'bn' ? 'কম স্টক আইটেম' : 'Low Stock Items'}
          </p>
          <p className="text-3xl font-bold text-warning">{lowStockCount}</p>
          <p className="text-sm text-muted-foreground">{language === 'bn' ? 'পণ্য' : 'products'}</p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <p className="text-sm text-muted-foreground mb-1">
            {language === 'bn' ? 'স্টক মূল্য' : 'Stock Value'}
          </p>
          <p className="text-3xl font-bold gradient-text">৳{(totalValue/100000).toFixed(2)}L</p>
        </GlassCard>
      </div>

      {/* Inventory Table */}
      <GlassCard className="p-6">
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
            <h3 className="text-lg font-semibold font-display">
              {language === 'bn' ? 'ইনভেন্টরি তালিকা' : 'Inventory List'}
            </h3>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder={language === 'bn' ? 'অনুসন্ধান...' : 'Search...'}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-48 bg-muted/50"
                />
              </div>

              {/* Mock Data */}
              <Button
                variant="outline"
                onClick={handleLoadMockData}
                disabled={products.length > 0 && mockDataLoaded}
                title={language === 'bn' ? 'ডেমোর জন্য মক ডেটা' : 'Mock data for demo'}
              >
                <Database className="w-4 h-4 mr-2" />
                {language === 'bn' ? 'মক ডেটা' : 'Mock Data'}
              </Button>

              {/* CSV Upload */}
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleCSVUpload}
              />
              <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                <Upload className="w-4 h-4 mr-2" />
                {language === 'bn' ? 'CSV আপলোড' : 'Upload CSV'}
              </Button>

              {/* Export CSV */}
              <Button variant="outline" onClick={downloadCsv}>
                <Download className="w-4 h-4 mr-2" />
                {language === 'bn' ? 'CSV এক্সপোর্ট' : 'Export CSV'}
              </Button>

              {/* OCR Upload Dialog */}
              <Dialog open={isOcrDialogOpen} onOpenChange={(open) => {
                setIsOcrDialogOpen(open);
                if (!open) {
                  setOcrImageDataUrl(null);
                  setIsOcrLoading(false);
                }
              }}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <ScanText className="w-4 h-4 mr-2" />
                    {language === 'bn' ? 'OCR ছবি' : 'OCR Photo'}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{language === 'bn' ? 'ছবি থেকে পণ্য যোগ করুন' : 'Add product from photo (OCR)'}</DialogTitle>
                    <DialogDescription>
                      {language === 'bn'
                        ? 'লেবেল/রসিদ থেকে নাম, দাম, স্টক ইত্যাদি পড়বে। তারপর Add New ফর্মে অটো-ফিল হবে।'
                        : 'Reads name, price, stock etc. from a label/receipt, then auto-fills the Add New form.'}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4">
                    <div className="border border-border rounded-lg p-4">
                      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                        <div>
                          <p className="text-sm font-medium">{language === 'bn' ? 'পণ্যের ছবি দিন' : 'Upload a product photo'}</p>
                          <p className="text-xs text-muted-foreground">
                            {language === 'bn' ? 'দাম/স্টক/নাম লেখা লেবেল/রসিদ হলে ভালো কাজ করবে' : 'Best with label/receipt showing name, price, stock'}
                          </p>
                        </div>
                        <input
                          ref={ocrFileInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleOcrImagePick}
                        />
                        <Button variant="outline" onClick={() => ocrFileInputRef.current?.click()}>
                          <Upload className="w-4 h-4 mr-2" />
                          {language === 'bn' ? 'ছবি নির্বাচন' : 'Select photo'}
                        </Button>
                      </div>

                      {ocrImageDataUrl && (
                        <div className="mt-4">
                          <img
                            src={ocrImageDataUrl}
                            alt={language === 'bn' ? 'OCR এর জন্য আপলোড করা ছবি' : 'Uploaded photo for OCR'}
                            className="w-full max-h-64 object-contain rounded-md bg-muted/30"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <DialogFooter className="mt-4 gap-2">
                    <Button variant="outline" onClick={() => setIsOcrDialogOpen(false)}>
                      {language === 'bn' ? 'বাতিল' : 'Cancel'}
                    </Button>
                    <Button
                      className="bg-gradient-primary text-primary-foreground"
                      onClick={runOcr}
                      disabled={!ocrImageDataUrl || isOcrLoading}
                    >
                      <ScanText className="w-4 h-4 mr-2" />
                      {isOcrLoading
                        ? (language === 'bn' ? 'পড়া হচ্ছে...' : 'Reading...')
                        : (language === 'bn' ? 'Extract & Add' : 'Extract & Add')}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* IoT Upload Dialog */}
              <Dialog open={isIoTDialogOpen} onOpenChange={setIsIoTDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Cpu className="w-4 h-4 mr-2" />
                    {language === 'bn' ? 'IoT' : 'IoT'}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md max-h-[85vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{language === 'bn' ? 'IoT ডেটা আপলোড' : 'Upload IoT Data'}</DialogTitle>
                    <DialogDescription>
                      {language === 'bn' ? 'JSON বা CSV ফাইল দিয়ে ইনভেন্টরিতে আইটেম যোগ করুন।' : 'Add items to inventory by uploading a JSON or CSV file.'}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div>
                      <Label>{language === 'bn' ? 'ডিভাইস আইডি' : 'Device ID'}</Label>
                      <Input
                        value={iotDevice.deviceId}
                        onChange={(e) => setIotDevice({ ...iotDevice, deviceId: e.target.value })}
                        placeholder="e.g., IOT-001"
                        className="bg-muted/50"
                      />
                    </div>
                    <div>
                      <Label>{language === 'bn' ? 'ডিভাইসের নাম' : 'Device Name'}</Label>
                      <Input
                        value={iotDevice.deviceName}
                        onChange={(e) => setIotDevice({ ...iotDevice, deviceName: e.target.value })}
                        placeholder="e.g., Warehouse Scanner"
                        className="bg-muted/50"
                      />
                    </div>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <Cpu className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground mb-3">
                        {language === 'bn' ? 'JSON বা CSV ফাইল আপলোড করুন' : 'Upload JSON or CSV file from IoT device'}
                      </p>
                      <input
                        ref={iotFileInputRef}
                        type="file"
                        accept=".json,.csv"
                        className="hidden"
                        onChange={handleIoTUpload}
                      />
                      <Button variant="outline" onClick={() => iotFileInputRef.current?.click()}>
                        <Upload className="w-4 h-4 mr-2" />
                        {language === 'bn' ? 'ফাইল নির্বাচন' : 'Select File'}
                      </Button>
                    </div>
                  </div>
                  <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => setIsIoTDialogOpen(false)}>
                      {language === 'bn' ? 'বাতিল' : 'Cancel'}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Add New Product Dialog */}
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-primary text-primary-foreground">
                    <Plus className="w-4 h-4 mr-2" />
                    {language === 'bn' ? 'নতুন' : 'Add New'}
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md w-[95vw] max-h-[85vh] flex flex-col fixed top-[10%] translate-y-0">
                  <DialogHeader className="flex-shrink-0">
                    <DialogTitle>{language === 'bn' ? 'নতুন পণ্য যোগ করুন' : 'Add New Product'}</DialogTitle>
                    <DialogDescription>
                      {language === 'bn'
                        ? 'ম্যানুয়ালি তথ্য দিন অথবা ছবি আপলোড করে (OCR) অটো-ফিল করুন।'
                        : 'Enter details manually or upload a photo (OCR) to auto-fill.'}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex-1 overflow-y-auto space-y-4 py-4 px-1">
                    <div className="rounded-lg border border-border bg-muted/20 p-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium">{language === 'bn' ? 'ছবি থেকে অটো-ফিল (OCR)' : 'Auto-fill from photo (OCR)'}</p>
                          <p className="text-xs text-muted-foreground">
                            {language === 'bn' ? 'লেবেল/রসিদ/প্যাকেটের ছবি দিন' : 'Use a label/receipt/package photo'}
                          </p>
                        </div>
                        <input
                          ref={addNewOcrFileInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            handleOcrImagePick(e);
                            // Open OCR dialog so user can see preview + confirm
                            setIsOcrDialogOpen(true);
                          }}
                        />
                        <Button variant="outline" onClick={() => addNewOcrFileInputRef.current?.click()}>
                          <Upload className="w-4 h-4 mr-2" />
                          {language === 'bn' ? 'ছবি আপলোড' : 'Upload photo'}
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label>{language === 'bn' ? 'পণ্যের নাম' : 'Product Name'} *</Label>
                      <Input
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        placeholder={language === 'bn' ? 'পণ্যের নাম লিখুন' : 'Enter product name'}
                        className="bg-muted/50"
                      />
                    </div>
                    <div>
                      <Label>{language === 'bn' ? 'বাংলা নাম' : 'Bengali Name'}</Label>
                      <Input
                        value={newProduct.name_bn}
                        onChange={(e) => setNewProduct({ ...newProduct, name_bn: e.target.value })}
                        placeholder={language === 'bn' ? 'বাংলায় নাম' : 'Name in Bengali'}
                        className="bg-muted/50"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>{language === 'bn' ? 'দাম' : 'Price'} *</Label>
                        <Input
                          type="number"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                          placeholder="0"
                          className="bg-muted/50"
                        />
                      </div>
                      <div>
                        <Label>{language === 'bn' ? 'খরচ' : 'Cost'}</Label>
                        <Input
                          type="number"
                          value={newProduct.cost}
                          onChange={(e) => setNewProduct({ ...newProduct, cost: e.target.value })}
                          placeholder="0"
                          className="bg-muted/50"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>{language === 'bn' ? 'স্টক' : 'Stock'}</Label>
                        <Input
                          type="number"
                          value={newProduct.stock}
                          onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                          placeholder="0"
                          className="bg-muted/50"
                        />
                      </div>
                      <div>
                        <Label>{language === 'bn' ? 'ক্যাটাগরি' : 'Category'}</Label>
                        <Input
                          value={newProduct.category}
                          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                          placeholder={language === 'bn' ? 'ক্যাটাগরি' : 'Category'}
                          className="bg-muted/50"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>SKU</Label>
                        <Input
                          value={newProduct.sku}
                          onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                          placeholder="e.g., SKU001"
                          className="bg-muted/50"
                        />
                      </div>
                      <div>
                        <Label>{language === 'bn' ? 'প্ল্যাটফর্ম' : 'Platform'}</Label>
                        <Input
                          value={newProduct.platform}
                          onChange={(e) => setNewProduct({ ...newProduct, platform: e.target.value })}
                          placeholder={language === 'bn' ? 'প্ল্যাটফর্ম' : 'Platform'}
                          className="bg-muted/50"
                        />
                      </div>
                    </div>
                  </div>
                  <DialogFooter className="flex-shrink-0 gap-2 pt-4 border-t border-border">
                    <Button variant="outline" onClick={() => addNewOcrFileInputRef.current?.click()}>
                      <Upload className="w-4 h-4 mr-2" />
                      {language === 'bn' ? 'ছবি আপলোড' : 'Upload photo'}
                    </Button>
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      {language === 'bn' ? 'বাতিল' : 'Cancel'}
                    </Button>
                    <Button className="bg-gradient-primary text-primary-foreground" onClick={handleAddProduct}>
                      <Plus className="w-4 h-4 mr-2" />
                      {language === 'bn' ? 'যোগ করুন' : 'Add Product'}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Loading...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-10 space-y-6">
            <div className="text-center">
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium mb-2">
                {language === 'bn' ? 'কোনো পণ্য নেই' : 'No products yet'}
              </p>
              <p className="text-muted-foreground mb-6">
                {language === 'bn'
                  ? 'মক ডেটা দেখুন/ইমপোর্ট করুন, CSV আপলোড করুন, অথবা নতুন পণ্য যোগ করুন'
                  : 'Preview/import mock data, upload CSV, or add products manually'}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button variant="outline" onClick={handleLoadMockData}>
                  <Database className="w-4 h-4 mr-2" />
                  {language === 'bn' ? 'মক ডেটা ইমপোর্ট' : 'Import Mock Data'}
                </Button>
                <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                  <Upload className="w-4 h-4 mr-2" />
                  {language === 'bn' ? 'CSV আপলোড' : 'Upload CSV'}
                </Button>
                <Button variant="outline" onClick={() => setIsOcrDialogOpen(true)}>
                  <ScanText className="w-4 h-4 mr-2" />
                  {language === 'bn' ? 'OCR ছবি' : 'OCR Photo'}
                </Button>
                <Button className="bg-gradient-primary text-primary-foreground" onClick={() => setIsAddDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  {language === 'bn' ? 'নতুন যোগ করুন' : 'Add New'}
                </Button>
              </div>
            </div>

            {showMockPreview && (
              <div className="rounded-lg border border-border/60 overflow-hidden">
                <div className="flex items-center justify-between gap-3 p-3 bg-muted/30">
                  <p className="text-sm font-medium">
                    {language === 'bn' ? 'মক ইনভেন্টরি (প্রিভিউ)' : 'Mock inventory (preview)'}
                  </p>
                  <Button size="sm" variant="ghost" onClick={() => setShowMockPreview(false)}>
                    <X className="w-4 h-4 mr-2" />
                    {language === 'bn' ? 'লুকান' : 'Hide'}
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border/50">
                        <TableHead>{language === 'bn' ? 'পণ্য' : 'Product'}</TableHead>
                        <TableHead>{language === 'bn' ? 'ক্যাটাগরি' : 'Category'}</TableHead>
                        <TableHead className="text-center">{language === 'bn' ? 'স্টক' : 'Stock'}</TableHead>
                        <TableHead className="text-center">{language === 'bn' ? 'মূল্য' : 'Price'}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockProducts.slice(0, 6).map((p) => (
                        <TableRow key={p.sku || p.name} className="border-border/50">
                          <TableCell className="font-medium">
                            <div>
                              <p>{p.name}</p>
                              {p.name_bn && <p className="text-xs text-muted-foreground">{p.name_bn}</p>}
                            </div>
                          </TableCell>
                          <TableCell className="text-muted-foreground">{p.category || '-'}</TableCell>
                          <TableCell className="text-center font-bold">{p.stock || 0}</TableCell>
                          <TableCell className="text-center">৳{p.price.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="p-3 border-t border-border/50 text-xs text-muted-foreground">
                  {language === 'bn'
                    ? 'এইগুলো এডিট/ডিলিট করতে ইমপোর্ট করুন।'
                    : 'Import to edit/delete these rows.'}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border/50">
                  <TableHead>{language === 'bn' ? 'পণ্য' : 'Product'}</TableHead>
                  <TableHead>{language === 'bn' ? 'ক্যাটাগরি' : 'Category'}</TableHead>
                  <TableHead className="text-center">{language === 'bn' ? 'স্টক' : 'Stock'}</TableHead>
                  <TableHead className="text-center">{language === 'bn' ? 'মূল্য' : 'Price'}</TableHead>
                  <TableHead className="text-center">{language === 'bn' ? 'অবস্থা' : 'Status'}</TableHead>
                  <TableHead className="text-center">{language === 'bn' ? 'কার্যক্রম' : 'Actions'}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((item) => (
                  <TableRow key={item.id} className="border-border/50">
                    <TableCell className="font-medium">
                      {editingId === item.id ? (
                        <Input 
                          value={editData.name || ''} 
                          onChange={(e) => setEditData({...editData, name: e.target.value})}
                          className="w-32 h-8 bg-muted/50"
                        />
                      ) : (
                        <div>
                          <p>{item.name}</p>
                          {item.name_bn && <p className="text-xs text-muted-foreground">{item.name_bn}</p>}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {editingId === item.id ? (
                        <Input 
                          value={editData.category || ''} 
                          onChange={(e) => setEditData({...editData, category: e.target.value})}
                          className="w-24 h-8 bg-muted/50"
                        />
                      ) : (
                        item.category || '-'
                      )}
                    </TableCell>
                    <TableCell className={cn(
                      'text-center font-bold',
                      (item.stock || 0) === 0 && 'text-destructive',
                      (item.stock || 0) < 20 && (item.stock || 0) > 0 && 'text-warning'
                    )}>
                      {editingId === item.id ? (
                        <Input 
                          type="number"
                          value={editData.stock || 0} 
                          onChange={(e) => setEditData({...editData, stock: parseInt(e.target.value)})}
                          className="w-20 h-8 bg-muted/50 text-center"
                        />
                      ) : (
                        item.stock || 0
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {editingId === item.id ? (
                        <Input 
                          type="number"
                          value={editData.price || 0} 
                          onChange={(e) => setEditData({...editData, price: parseFloat(e.target.value)})}
                          className="w-24 h-8 bg-muted/50 text-center"
                        />
                      ) : (
                        `৳${item.price.toLocaleString()}`
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {getStatusBadge(item)}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex justify-center gap-1">
                        {editingId === item.id ? (
                          <>
                            <Button size="sm" variant="ghost" onClick={() => handleSaveEdit(item.id)} className="h-8 w-8 p-0 text-success hover:text-success">
                              <Save className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={handleCancelEdit} className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
                              <X className="w-4 h-4" />
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button size="sm" variant="ghost" onClick={() => handleEdit(item)} className="h-8 w-8 p-0 text-muted-foreground hover:text-primary">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => handleDelete(item.id)} className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
