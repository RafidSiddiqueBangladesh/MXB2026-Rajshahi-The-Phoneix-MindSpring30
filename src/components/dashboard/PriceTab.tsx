import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { GlassCard } from '@/components/ui/GlassCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { usePriceElasticity, PriceElasticity } from '@/hooks/usePriceElasticity';
import { mockPriceComparison } from '@/data/mockData';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart } from 'recharts';
import { DollarSign, TrendingDown, TrendingUp, Calculator, Activity, Edit2, Plus, Trash2, Save, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export function PriceTab() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { user } = useAuth();
  
  // Elasticity filters
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  const { elasticityData, cities, categories, isLoading, addElasticityData, updateElasticityData, deleteElasticityData } = usePriceElasticity({
    city: selectedCity || undefined,
    product_category: selectedCategory || undefined,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<PriceElasticity>>({});
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newData, setNewData] = useState({
    city: '',
    city_bn: '',
    product_category: '',
    product_category_bn: '',
    date: new Date().toISOString().split('T')[0],
    elasticity_value: -1.0,
    price_change_percent: 10,
    demand_change_percent: -10,
    notes: '',
  });

  const isAdmin = user?.role === 'admin' || user?.role === 'root_admin';

  const getLowestPrice = (product: typeof mockPriceComparison[0]) => {
    return Math.min(product.daraz, product.amazon, product.facebook, product.alibaba);
  };

  // Prepare elasticity chart data
  const elasticityChartData = useMemo(() => {
    return elasticityData.map(d => ({
      date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      elasticity: d.elasticity_value,
      priceChange: d.price_change_percent,
      demandChange: d.demand_change_percent,
      city: d.city,
      category: d.product_category,
    }));
  }, [elasticityData]);

  const handleSave = async () => {
    if (!editingId) return;
    try {
      await updateElasticityData(editingId, editForm);
      toast.success('Updated');
      setEditingId(null);
    } catch (error) {
      toast.error('Failed to update');
    }
  };

  const handleAdd = async () => {
    try {
      await addElasticityData(newData as any);
      toast.success('Added');
      setIsAddOpen(false);
      setNewData({
        city: '',
        city_bn: '',
        product_category: '',
        product_category_bn: '',
        date: new Date().toISOString().split('T')[0],
        elasticity_value: -1.0,
        price_change_percent: 10,
        demand_change_percent: -10,
        notes: '',
      });
    } catch (error) {
      toast.error('Failed to add');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this data point?')) return;
    try {
      await deleteElasticityData(id);
      toast.success('Deleted');
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  // Calculate average elasticity
  const avgElasticity = useMemo(() => {
    if (elasticityData.length === 0) return 0;
    return elasticityData.reduce((sum, d) => sum + d.elasticity_value, 0) / elasticityData.length;
  }, [elasticityData]);

  const getElasticityInterpretation = (value: number) => {
    const absValue = Math.abs(value);
    if (absValue > 1.5) return { text: language === 'bn' ? 'অত্যন্ত ইলাস্টিক' : 'Highly Elastic', color: 'text-destructive' };
    if (absValue > 1) return { text: language === 'bn' ? 'ইলাস্টিক' : 'Elastic', color: 'text-warning' };
    if (absValue > 0.5) return { text: language === 'bn' ? 'মাঝারি ইনইলাস্টিক' : 'Moderately Inelastic', color: 'text-amber-500' };
    return { text: language === 'bn' ? 'ইনইলাস্টিক' : 'Inelastic', color: 'text-success' };
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard className="p-6 text-center">
          <DollarSign className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-sm text-muted-foreground mb-1">
            {language === 'bn' ? 'গড় মূল্য পার্থক্য' : 'Avg Price Difference'}
          </p>
          <p className="text-3xl font-bold gradient-text">23%</p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <TrendingDown className="w-8 h-8 text-success mx-auto mb-3" />
          <p className="text-sm text-muted-foreground mb-1">
            {language === 'bn' ? 'সবচেয়ে সস্তা প্ল্যাটফর্ম' : 'Cheapest Platform'}
          </p>
          <p className="text-2xl font-bold text-success">Alibaba</p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <Calculator className="w-8 h-8 text-accent mx-auto mb-3" />
          <p className="text-sm text-muted-foreground mb-1">
            {language === 'bn' ? 'সম্ভাব্য সঞ্চয়' : 'Potential Savings'}
          </p>
          <p className="text-3xl font-bold gradient-text">৳12,500</p>
        </GlassCard>
      </div>

      {/* Price Elasticity Section */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold font-display">
              {language === 'bn' ? 'মূল্য ইলাস্টিসিটি বিশ্লেষণ' : 'Price Elasticity Analysis'}
            </h3>
          </div>
          {isAdmin && (
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" />
                  {language === 'bn' ? 'নতুন ডেটা' : 'Add Data'}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{language === 'bn' ? 'নতুন ইলাস্টিসিটি ডেটা' : 'New Elasticity Data'}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="City"
                      value={newData.city}
                      onChange={(e) => setNewData({ ...newData, city: e.target.value })}
                    />
                    <Input
                      placeholder="City (বাংলা)"
                      value={newData.city_bn}
                      onChange={(e) => setNewData({ ...newData, city_bn: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Product Category"
                      value={newData.product_category}
                      onChange={(e) => setNewData({ ...newData, product_category: e.target.value })}
                    />
                    <Input
                      placeholder="Category (বাংলা)"
                      value={newData.product_category_bn}
                      onChange={(e) => setNewData({ ...newData, product_category_bn: e.target.value })}
                    />
                  </div>
                  <Input
                    type="date"
                    value={newData.date}
                    onChange={(e) => setNewData({ ...newData, date: e.target.value })}
                  />
                  <div className="grid grid-cols-3 gap-4">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="Elasticity"
                      value={newData.elasticity_value}
                      onChange={(e) => setNewData({ ...newData, elasticity_value: Number(e.target.value) })}
                    />
                    <Input
                      type="number"
                      placeholder="Price Change %"
                      value={newData.price_change_percent}
                      onChange={(e) => setNewData({ ...newData, price_change_percent: Number(e.target.value) })}
                    />
                    <Input
                      type="number"
                      placeholder="Demand Change %"
                      value={newData.demand_change_percent}
                      onChange={(e) => setNewData({ ...newData, demand_change_percent: Number(e.target.value) })}
                    />
                  </div>
                  <Input
                    placeholder="Notes"
                    value={newData.notes}
                    onChange={(e) => setNewData({ ...newData, notes: e.target.value })}
                  />
                  <Button onClick={handleAdd} className="w-full">Add</Button>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Filters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Select value={selectedCity || 'all'} onValueChange={(v) => setSelectedCity(v === 'all' ? '' : v)}>
            <SelectTrigger>
              <SelectValue placeholder={language === 'bn' ? 'শহর নির্বাচন' : 'Select City'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{language === 'bn' ? 'সব শহর' : 'All Cities'}</SelectItem>
              {cities.map(city => (
                <SelectItem key={city} value={city}>{city}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedCategory || 'all'} onValueChange={(v) => setSelectedCategory(v === 'all' ? '' : v)}>
            <SelectTrigger>
              <SelectValue placeholder={language === 'bn' ? 'পণ্য নির্বাচন' : 'Select Product'} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{language === 'bn' ? 'সব পণ্য' : 'All Products'}</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            type="date"
            placeholder="Start Date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <Input
            type="date"
            placeholder="End Date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        {/* Elasticity Summary */}
        {elasticityData.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <p className="text-3xl font-bold">{avgElasticity.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground">
                {language === 'bn' ? 'গড় ইলাস্টিসিটি' : 'Avg Elasticity'}
              </p>
              <p className={cn("text-sm font-medium", getElasticityInterpretation(avgElasticity).color)}>
                {getElasticityInterpretation(avgElasticity).text}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <p className="text-3xl font-bold">{elasticityData.length}</p>
              <p className="text-sm text-muted-foreground">
                {language === 'bn' ? 'ডেটা পয়েন্ট' : 'Data Points'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <p className="text-3xl font-bold">
                {Math.abs(avgElasticity) > 1 ? '⚠️' : '✅'}
              </p>
              <p className="text-sm text-muted-foreground">
                {Math.abs(avgElasticity) > 1 
                  ? (language === 'bn' ? 'মূল্য পরিবর্তনে সতর্ক থাকুন' : 'Be careful with price changes')
                  : (language === 'bn' ? 'মূল্য বাড়ানো যেতে পারে' : 'Price increase possible')
                }
              </p>
            </div>
          </div>
        )}

        {/* Elasticity Chart */}
        {isLoading ? (
          <div className="h-64 flex items-center justify-center text-muted-foreground">Loading...</div>
        ) : elasticityChartData.length === 0 ? (
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            {language === 'bn' ? 'ফিল্টার নির্বাচন করুন' : 'Select filters to view data'}
          </div>
        ) : (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={elasticityChartData}>
                <defs>
                  <linearGradient id="elasticityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(190 100% 50%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(190 100% 50%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 47% 18%)" />
                <XAxis dataKey="date" stroke="hsl(215 20% 65%)" />
                <YAxis stroke="hsl(215 20% 65%)" domain={[-2, 0]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(222 47% 10%)', 
                    border: '1px solid hsl(222 47% 18%)',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number, name: string) => {
                    if (name === 'elasticity') return [value.toFixed(2), 'Elasticity'];
                    return [value, name];
                  }}
                />
                <ReferenceLine y={-1} stroke="hsl(330 100% 65%)" strokeDasharray="5 5" label={{ value: 'Unit Elastic', fill: 'hsl(330 100% 65%)', fontSize: 10 }} />
                <Area 
                  type="monotone" 
                  dataKey="elasticity" 
                  stroke="hsl(190 100% 50%)" 
                  fill="url(#elasticityGradient)"
                  strokeWidth={2}
                  name="elasticity"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Elasticity Data Table */}
        {elasticityData.length > 0 && (
          <div className="mt-6 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border/50">
                  <TableHead>{language === 'bn' ? 'তারিখ' : 'Date'}</TableHead>
                  <TableHead>{language === 'bn' ? 'শহর' : 'City'}</TableHead>
                  <TableHead>{language === 'bn' ? 'পণ্য' : 'Product'}</TableHead>
                  <TableHead className="text-center">{language === 'bn' ? 'ইলাস্টিসিটি' : 'Elasticity'}</TableHead>
                  <TableHead className="text-center">{language === 'bn' ? 'মূল্য পরিবর্তন' : 'Price Δ'}</TableHead>
                  <TableHead className="text-center">{language === 'bn' ? 'চাহিদা পরিবর্তন' : 'Demand Δ'}</TableHead>
                  {isAdmin && <TableHead></TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {elasticityData.slice(0, 10).map((item) => (
                  <TableRow key={item.id} className="border-border/50">
                    {editingId === item.id ? (
                      <>
                        <TableCell colSpan={6}>
                          <div className="flex gap-2 items-center">
                            <Input
                              type="number"
                              step="0.1"
                              value={editForm.elasticity_value || 0}
                              onChange={(e) => setEditForm({ ...editForm, elasticity_value: Number(e.target.value) })}
                              className="w-24"
                            />
                            <Input
                              type="number"
                              value={editForm.price_change_percent || 0}
                              onChange={(e) => setEditForm({ ...editForm, price_change_percent: Number(e.target.value) })}
                              className="w-24"
                            />
                            <Input
                              type="number"
                              value={editForm.demand_change_percent || 0}
                              onChange={(e) => setEditForm({ ...editForm, demand_change_percent: Number(e.target.value) })}
                              className="w-24"
                            />
                            <Button size="sm" onClick={handleSave}><Save className="w-3 h-3" /></Button>
                            <Button size="sm" variant="outline" onClick={() => setEditingId(null)}><X className="w-3 h-3" /></Button>
                          </div>
                        </TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                        <TableCell>{language === 'bn' ? (item.city_bn || item.city) : item.city}</TableCell>
                        <TableCell>{language === 'bn' ? (item.product_category_bn || item.product_category) : item.product_category}</TableCell>
                        <TableCell className={cn("text-center font-medium", getElasticityInterpretation(item.elasticity_value).color)}>
                          {item.elasticity_value.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-center">
                          {item.price_change_percent && item.price_change_percent > 0 ? '+' : ''}{item.price_change_percent}%
                        </TableCell>
                        <TableCell className={cn("text-center", (item.demand_change_percent || 0) < 0 ? 'text-destructive' : 'text-success')}>
                          {item.demand_change_percent && item.demand_change_percent > 0 ? '+' : ''}{item.demand_change_percent}%
                        </TableCell>
                        {isAdmin && (
                          <TableCell>
                            <div className="flex gap-1">
                              <button
                                onClick={() => { setEditingId(item.id); setEditForm(item); }}
                                className="p-1 rounded hover:bg-muted"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDelete(item.id)}
                                className="p-1 rounded hover:bg-destructive/20 text-destructive"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </TableCell>
                        )}
                      </>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </GlassCard>

      {/* Price Comparison Table */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold font-display mb-4">
          {language === 'bn' ? 'মাল্টি-প্ল্যাটফর্ম মূল্য তুলনা' : 'Multi-Platform Price Comparison'}
        </h3>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50">
                <TableHead>{language === 'bn' ? 'পণ্য' : 'Product'}</TableHead>
                <TableHead className="text-center">Daraz</TableHead>
                <TableHead className="text-center">Amazon</TableHead>
                <TableHead className="text-center">Facebook</TableHead>
                <TableHead className="text-center">Alibaba</TableHead>
                <TableHead className="text-center">{language === 'bn' ? 'সেরা মূল্য' : 'Best Price'}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPriceComparison.map((product, index) => {
                const lowest = getLowestPrice(product);
                return (
                  <TableRow key={index} className="border-border/50">
                    <TableCell className="font-medium">{product.product}</TableCell>
                    <TableCell className={cn(
                      'text-center',
                      product.daraz === lowest && 'text-success font-bold'
                    )}>
                      ৳{product.daraz.toLocaleString()}
                    </TableCell>
                    <TableCell className={cn(
                      'text-center',
                      product.amazon === lowest && 'text-success font-bold'
                    )}>
                      ৳{product.amazon.toLocaleString()}
                    </TableCell>
                    <TableCell className={cn(
                      'text-center',
                      product.facebook === lowest && 'text-success font-bold'
                    )}>
                      ৳{product.facebook.toLocaleString()}
                    </TableCell>
                    <TableCell className={cn(
                      'text-center',
                      product.alibaba === lowest && 'text-success font-bold'
                    )}>
                      ৳{product.alibaba.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="px-3 py-1 rounded-full bg-success/20 text-success text-sm font-medium">
                        ৳{lowest.toLocaleString()}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </GlassCard>

      {/* Pricing Recommendations */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold font-display mb-4">
          {language === 'bn' ? 'মূল্য নির্ধারণ সুপারিশ' : 'Pricing Recommendations'}
        </h3>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-success/10 border border-success/20 flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-success mt-0.5" />
            <div>
              <p className="font-medium text-success">
                {language === 'bn' ? 'মূল্য বাড়ানোর সুযোগ' : 'Price Increase Opportunity'}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {language === 'bn' 
                  ? 'জামদানি শাড়ি - প্রতিযোগীদের তুলনায় ১৫% কম দামে বিক্রি হচ্ছে। মূল্য বাড়ানো যেতে পারে।'
                  : 'Jamdani Saree - Selling 15% below competitors. Consider price increase.'}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-warning/10 border border-warning/20 flex items-start gap-3">
            <TrendingDown className="w-5 h-5 text-warning mt-0.5" />
            <div>
              <p className="font-medium text-warning">
                {language === 'bn' ? 'মার্কডাউন সুপারিশ' : 'Markdown Recommendation'}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {language === 'bn' 
                  ? 'পাওয়ার ব্যাংক - স্টক বেশি (১২০ ইউনিট)। ১০% ছাড় দিলে দ্রুত বিক্রি হবে।'
                  : 'Power Bank - Overstock (120 units). 10% discount will accelerate sales.'}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
