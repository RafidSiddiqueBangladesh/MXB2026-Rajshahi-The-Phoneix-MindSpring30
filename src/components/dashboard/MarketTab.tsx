import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GlassCard } from '@/components/ui/GlassCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useMarketData, MarketData } from '@/hooks/useMarketData';
import { useLocalMarkets, LocalMarket } from '@/hooks/useLocalMarkets';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MapPin, Building2, TrendingUp, Globe, Edit2, Save, X, Plus, Trash2, ChevronRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const COLORS = ['hsl(190, 100%, 50%)', 'hsl(330, 100%, 65%)', 'hsl(280, 100%, 65%)', 'hsl(145, 80%, 45%)'];

const regions = [
  { id: 'bangladesh', name: 'Bangladesh', nameBn: 'বাংলাদেশ' },
  { id: 'asia', name: 'Asia', nameBn: 'এশিয়া' },
  { id: 'north_america', name: 'North America', nameBn: 'উত্তর আমেরিকা' },
  { id: 'europe', name: 'Europe', nameBn: 'ইউরোপ' },
  { id: 'middle_east', name: 'Middle East', nameBn: 'মধ্যপ্রাচ্য' },
];

interface MarketTabProps {
  onNavigateToLocalInsights?: (district: string) => void;
}

export function MarketTab({ onNavigateToLocalInsights }: MarketTabProps = {}) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { user } = useAuth();
  const { marketData, isLoading, fetchMarketData } = useMarketData();
  const [selectedRegion, setSelectedRegion] = useState<string>('bangladesh');
  const [selectedLocation, setSelectedLocation] = useState<MarketData | null>(null);
  const [showLocalMarkets, setShowLocalMarkets] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<MarketData>>({});
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newMarket, setNewMarket] = useState({
    district: '',
    district_bn: '',
    gdp_projection: 0,
    development_index: 0,
    population: 0,
    market_size: 0,
    region: 'bangladesh',
    region_type: 'district',
    country: 'Bangladesh',
    country_bn: 'বাংলাদেশ',
  });

  const isAdmin = user?.role === 'admin' || user?.role === 'root_admin';

  const filteredData = marketData.filter(d => {
    if (selectedRegion === 'bangladesh') {
      return d.region === 'bangladesh';
    }
    return d.region === selectedRegion;
  });

  const chartData = filteredData.slice(0, 10).map(d => ({
    name: language === 'bn' ? (d.district_bn || d.district) : d.district,
    gdp: (d.gdp_projection || 0) / 1000,
    index: d.development_index || 0,
  }));

  const handleEdit = (item: MarketData) => {
    setEditingId(item.id);
    setEditForm(item);
  };

  const handleSave = async () => {
    if (!editingId) return;
    try {
      const { error } = await supabase
        .from('market_data')
        .update({
          district: editForm.district,
          district_bn: editForm.district_bn,
          gdp_projection: editForm.gdp_projection,
          development_index: editForm.development_index,
          population: editForm.population,
          market_size: editForm.market_size,
        })
        .eq('id', editingId);

      if (error) throw error;
      toast.success('Market data updated');
      setEditingId(null);
      fetchMarketData();
    } catch (error: any) {
      toast.error('Failed to update: ' + error.message);
    }
  };

  const handleAdd = async () => {
    try {
      const { error } = await supabase
        .from('market_data')
        .insert(newMarket);

      if (error) throw error;
      toast.success('Market added');
      setIsAddDialogOpen(false);
      setNewMarket({
        district: '',
        district_bn: '',
        gdp_projection: 0,
        development_index: 0,
        population: 0,
        market_size: 0,
        region: 'bangladesh',
        region_type: 'district',
        country: 'Bangladesh',
        country_bn: 'বাংলাদেশ',
      });
      fetchMarketData();
    } catch (error: any) {
      toast.error('Failed to add: ' + error.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this market?')) return;
    try {
      const { error } = await supabase
        .from('market_data')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Market deleted');
      fetchMarketData();
    } catch (error: any) {
      toast.error('Failed to delete: ' + error.message);
    }
  };

  if (showLocalMarkets && selectedLocation) {
    return (
      <LocalMarketsView 
        location={selectedLocation} 
        onBack={() => setShowLocalMarkets(false)} 
        language={language}
        isAdmin={isAdmin}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Region Tabs */}
      <Tabs value={selectedRegion} onValueChange={setSelectedRegion}>
        <TabsList className="flex flex-wrap h-auto gap-1 bg-muted/30">
          {regions.map((region) => (
            <TabsTrigger key={region.id} value={region.id} className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              {language === 'bn' ? region.nameBn : region.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Admin Controls */}
      {isAdmin && (
        <div className="flex justify-end">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                {language === 'bn' ? 'নতুন বাজার যোগ করুন' : 'Add New Market'}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{language === 'bn' ? 'নতুন বাজার' : 'New Market'}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Name (English)"
                  value={newMarket.district}
                  onChange={(e) => setNewMarket({ ...newMarket, district: e.target.value })}
                />
                <Input
                  placeholder="Name (বাংলা)"
                  value={newMarket.district_bn}
                  onChange={(e) => setNewMarket({ ...newMarket, district_bn: e.target.value })}
                />
                <Select
                  value={newMarket.region}
                  onValueChange={(v) => setNewMarket({ ...newMarket, region: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Region" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map((r) => (
                      <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select
                  value={newMarket.region_type}
                  onValueChange={(v) => setNewMarket({ ...newMarket, region_type: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="country">Country</SelectItem>
                    <SelectItem value="city">City</SelectItem>
                    <SelectItem value="district">District</SelectItem>
                  </SelectContent>
                </Select>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="number"
                    placeholder="GDP (Billions)"
                    value={newMarket.gdp_projection}
                    onChange={(e) => setNewMarket({ ...newMarket, gdp_projection: Number(e.target.value) })}
                  />
                  <Input
                    type="number"
                    placeholder="Dev Index"
                    value={newMarket.development_index}
                    onChange={(e) => setNewMarket({ ...newMarket, development_index: Number(e.target.value) })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="number"
                    placeholder="Population"
                    value={newMarket.population}
                    onChange={(e) => setNewMarket({ ...newMarket, population: Number(e.target.value) })}
                  />
                  <Input
                    type="number"
                    placeholder="Market Size"
                    value={newMarket.market_size}
                    onChange={(e) => setNewMarket({ ...newMarket, market_size: Number(e.target.value) })}
                  />
                </div>
                <Button onClick={handleAdd} className="w-full">
                  {language === 'bn' ? 'যোগ করুন' : 'Add Market'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}

      {/* GDP Rankings Chart */}
      <GlassCard className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold font-display">
            {language === 'bn' ? 'জিডিপি র‍্যাঙ্কিং' : 'GDP Rankings'}
          </h3>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 47% 18%)" />
              <XAxis type="number" stroke="hsl(215 20% 65%)" />
              <YAxis 
                dataKey="name" 
                type="category" 
                stroke="hsl(215 20% 65%)" 
                width={120}
                tick={{ fontSize: 11 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(222 47% 10%)', 
                  border: '1px solid hsl(222 47% 18%)',
                  borderRadius: '8px'
                }}
                formatter={(value: number, name: string) => [
                  name === 'gdp' ? `$${value}B GDP` : `${value} Index`,
                  name === 'gdp' ? 'GDP' : 'Development Index'
                ]}
              />
              <Bar dataKey="gdp" fill="hsl(190 100% 50%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Location Grid */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold font-display mb-4">
          {language === 'bn' ? 'অবস্থান নির্বাচন করুন' : 'Select a Location'}
        </h3>
        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Loading...</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {filteredData.map((item) => (
              <div key={item.id} className="relative group">
                <button
                  onClick={() => setSelectedLocation(item)}
                  className={cn(
                    'w-full p-3 rounded-lg text-sm transition-all text-left',
                    selectedLocation?.id === item.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/50 hover:bg-muted'
                  )}
                >
                  <div className="font-medium truncate">
                    {language === 'bn' ? (item.district_bn || item.district) : item.district}
                  </div>
                  <div className="text-xs opacity-70 mt-1">
                    ${((item.gdp_projection || 0) / 1000).toFixed(0)}B
                  </div>
                </button>
                {isAdmin && (
                  <div className="absolute top-1 right-1 hidden group-hover:flex gap-1">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-1 rounded bg-background/80 hover:bg-background"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1 rounded bg-destructive/80 hover:bg-destructive text-destructive-foreground"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Selected Location Details */}
        {selectedLocation && (
          <div className="mt-6 p-4 rounded-lg bg-muted/30">
            {editingId === selectedLocation.id ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="Name"
                    value={editForm.district || ''}
                    onChange={(e) => setEditForm({ ...editForm, district: e.target.value })}
                  />
                  <Input
                    placeholder="Name (বাংলা)"
                    value={editForm.district_bn || ''}
                    onChange={(e) => setEditForm({ ...editForm, district_bn: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <Input
                    type="number"
                    placeholder="GDP"
                    value={editForm.gdp_projection || 0}
                    onChange={(e) => setEditForm({ ...editForm, gdp_projection: Number(e.target.value) })}
                  />
                  <Input
                    type="number"
                    placeholder="Dev Index"
                    value={editForm.development_index || 0}
                    onChange={(e) => setEditForm({ ...editForm, development_index: Number(e.target.value) })}
                  />
                  <Input
                    type="number"
                    placeholder="Population"
                    value={editForm.population || 0}
                    onChange={(e) => setEditForm({ ...editForm, population: Number(e.target.value) })}
                  />
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSave}>
                    <Save className="w-4 h-4 mr-1" /> Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                    <X className="w-4 h-4 mr-1" /> Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold gradient-text">
                      ${((selectedLocation.gdp_projection || 0) / 1000).toFixed(0)}B
                    </p>
                    <p className="text-sm text-muted-foreground">GDP</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold gradient-text">{selectedLocation.development_index || 0}</p>
                    <p className="text-sm text-muted-foreground">{language === 'bn' ? 'উন্নয়ন সূচক' : 'Dev Index'}</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold gradient-text">
                      {((selectedLocation.population || 0) / 1000000).toFixed(1)}M
                    </p>
                    <p className="text-sm text-muted-foreground">{language === 'bn' ? 'জনসংখ্যা' : 'Population'}</p>
                  </div>
                </div>
                {selectedLocation.region === 'bangladesh' && (
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setShowLocalMarkets(true)}
                      className="gap-2"
                    >
                      {language === 'bn' ? 'স্থানীয় বাজার দেখুন' : 'View Local Markets'}
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                    {onNavigateToLocalInsights && (
                      <Button
                        className="bg-gradient-primary text-primary-foreground gap-2"
                        onClick={() => {
                          // Map district name to LocalInsights format
                          const districtName = selectedLocation.district;
                          onNavigateToLocalInsights(districtName);
                        }}
                      >
                        {language === 'bn' ? 'লোকাল ইনসাইটস' : 'Local Insights'}
                        <MapPin className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </GlassCard>
    </div>
  );
}

// Local Markets Detail View
function LocalMarketsView({ 
  location, 
  onBack, 
  language,
  isAdmin 
}: { 
  location: MarketData; 
  onBack: () => void; 
  language: string;
  isAdmin: boolean;
}) {
  const { localMarkets, isLoading, addLocalMarket, updateLocalMarket, deleteLocalMarket } = useLocalMarkets(location.id);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<LocalMarket>>({});
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newMarket, setNewMarket] = useState({
    market_data_id: location.id,
    market_type: 'retail',
    market_name: '',
    market_name_bn: '',
    market_size: 0,
    growth_rate: 0,
    description: '',
    description_bn: '',
  });

  const handleSave = async () => {
    if (!editingId) return;
    try {
      await updateLocalMarket(editingId, editForm);
      toast.success('Updated');
      setEditingId(null);
    } catch (error) {
      toast.error('Failed to update');
    }
  };

  const handleAdd = async () => {
    try {
      await addLocalMarket(newMarket as any);
      toast.success('Added');
      setIsAddOpen(false);
      setNewMarket({
        market_data_id: location.id,
        market_type: 'retail',
        market_name: '',
        market_name_bn: '',
        market_size: 0,
        growth_rate: 0,
        description: '',
        description_bn: '',
      });
    } catch (error) {
      toast.error('Failed to add');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this market segment?')) return;
    try {
      await deleteLocalMarket(id);
      toast.success('Deleted');
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const marketTypeIcons: Record<string, string> = {
    fmcg: '🛒',
    rice: '🌾',
    housing: '🏠',
    supershop: '🏪',
    retail: '🏬',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          {language === 'bn' ? 'ফিরে যান' : 'Back'}
        </Button>
        <h2 className="text-xl font-bold">
          {language === 'bn' ? (location.district_bn || location.district) : location.district} - 
          {language === 'bn' ? ' স্থানীয় বাজার' : ' Local Markets'}
        </h2>
        {isAdmin && (
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="ml-auto gap-2">
                <Plus className="w-4 h-4" />
                {language === 'bn' ? 'নতুন সেগমেন্ট' : 'Add Segment'}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{language === 'bn' ? 'নতুন বাজার সেগমেন্ট' : 'New Market Segment'}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Select
                  value={newMarket.market_type}
                  onValueChange={(v) => setNewMarket({ ...newMarket, market_type: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Market Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fmcg">FMCG</SelectItem>
                    <SelectItem value="rice">Rice & Grain</SelectItem>
                    <SelectItem value="housing">Housing & Real Estate</SelectItem>
                    <SelectItem value="supershop">Supershop & Retail</SelectItem>
                    <SelectItem value="retail">Traditional Retail</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Market Name"
                  value={newMarket.market_name}
                  onChange={(e) => setNewMarket({ ...newMarket, market_name: e.target.value })}
                />
                <Input
                  placeholder="Market Name (বাংলা)"
                  value={newMarket.market_name_bn}
                  onChange={(e) => setNewMarket({ ...newMarket, market_name_bn: e.target.value })}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="number"
                    placeholder="Market Size (Cr)"
                    value={newMarket.market_size}
                    onChange={(e) => setNewMarket({ ...newMarket, market_size: Number(e.target.value) })}
                  />
                  <Input
                    type="number"
                    placeholder="Growth Rate %"
                    value={newMarket.growth_rate}
                    onChange={(e) => setNewMarket({ ...newMarket, growth_rate: Number(e.target.value) })}
                  />
                </div>
                <Button onClick={handleAdd} className="w-full">Add</Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading...</div>
      ) : localMarkets.length === 0 ? (
        <GlassCard className="p-8 text-center">
          <p className="text-muted-foreground">
            {language === 'bn' ? 'কোনো স্থানীয় বাজার ডেটা নেই' : 'No local market data available'}
          </p>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {localMarkets.map((market) => (
            <GlassCard key={market.id} className="p-6 relative group">
              {isAdmin && (
                <div className="absolute top-2 right-2 hidden group-hover:flex gap-1">
                  <button
                    onClick={() => { setEditingId(market.id); setEditForm(market); }}
                    className="p-1.5 rounded bg-muted hover:bg-muted/80"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(market.id)}
                    className="p-1.5 rounded bg-destructive/80 hover:bg-destructive text-destructive-foreground"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {editingId === market.id ? (
                <div className="space-y-3">
                  <Input
                    value={editForm.market_name || ''}
                    onChange={(e) => setEditForm({ ...editForm, market_name: e.target.value })}
                  />
                  <Input
                    value={editForm.market_name_bn || ''}
                    onChange={(e) => setEditForm({ ...editForm, market_name_bn: e.target.value })}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="number"
                      value={editForm.market_size || 0}
                      onChange={(e) => setEditForm({ ...editForm, market_size: Number(e.target.value) })}
                    />
                    <Input
                      type="number"
                      value={editForm.growth_rate || 0}
                      onChange={(e) => setEditForm({ ...editForm, growth_rate: Number(e.target.value) })}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSave}>Save</Button>
                    <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{marketTypeIcons[market.market_type] || '📊'}</span>
                    <div>
                      <h3 className="font-semibold">
                        {language === 'bn' ? (market.market_name_bn || market.market_name) : market.market_name}
                      </h3>
                      <p className="text-xs text-muted-foreground capitalize">{market.market_type}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-2xl font-bold gradient-text">৳{(market.market_size || 0).toLocaleString()}Cr</p>
                      <p className="text-xs text-muted-foreground">{language === 'bn' ? 'বাজার আকার' : 'Market Size'}</p>
                    </div>
                    <div>
                      <p className={cn(
                        "text-2xl font-bold",
                        (market.growth_rate || 0) > 0 ? "text-success" : "text-destructive"
                      )}>
                        {(market.growth_rate || 0) > 0 ? '+' : ''}{market.growth_rate}%
                      </p>
                      <p className="text-xs text-muted-foreground">{language === 'bn' ? 'বৃদ্ধির হার' : 'Growth Rate'}</p>
                    </div>
                  </div>

                  {market.key_players && market.key_players.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs text-muted-foreground mb-1">{language === 'bn' ? 'প্রধান খেলোয়াড়' : 'Key Players'}</p>
                      <div className="flex flex-wrap gap-1">
                        {market.key_players.slice(0, 4).map((player, i) => (
                          <span key={i} className="px-2 py-0.5 text-xs rounded bg-primary/10 text-primary">
                            {player}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {market.trends && market.trends.length > 0 && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">{language === 'bn' ? 'ট্রেন্ড' : 'Trends'}</p>
                      <ul className="text-xs space-y-1">
                        {(language === 'bn' ? (market.trends_bn || market.trends) : market.trends).slice(0, 3).map((trend, i) => (
                          <li key={i} className="flex items-center gap-1">
                            <span className="w-1 h-1 rounded-full bg-primary" />
                            {trend}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
