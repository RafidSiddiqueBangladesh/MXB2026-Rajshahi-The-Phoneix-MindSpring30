import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GlassCard } from '@/components/ui/GlassCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useTrendSources, TrendSource } from '@/hooks/useTrendSources';
import { mockDemandForecast } from '@/data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, Snowflake, Calendar, Facebook, Instagram, Newspaper, BookOpen, ExternalLink, Edit2, Plus, Trash2, Save, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

const seasonalData = [
  { month: 'Jan', winter: 90, eid: 20, wedding: 40 },
  { month: 'Feb', winter: 70, eid: 15, wedding: 50 },
  { month: 'Mar', winter: 30, eid: 40, wedding: 60 },
  { month: 'Apr', winter: 10, eid: 85, wedding: 70 },
  { month: 'May', winter: 5, eid: 95, wedding: 80 },
  { month: 'Jun', winter: 5, eid: 30, wedding: 85 },
  { month: 'Jul', winter: 5, eid: 20, wedding: 60 },
  { month: 'Aug', winter: 10, eid: 25, wedding: 50 },
  { month: 'Sep', winter: 15, eid: 30, wedding: 55 },
  { month: 'Oct', winter: 40, eid: 70, wedding: 75 },
  { month: 'Nov', winter: 75, eid: 40, wedding: 90 },
  { month: 'Dec', winter: 95, eid: 25, wedding: 95 },
];

const sourceTypeInfo = {
  facebook: { icon: Facebook, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  instagram: { icon: Instagram, color: 'text-pink-500', bg: 'bg-pink-500/10' },
  economist: { icon: BookOpen, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  newspaper: { icon: Newspaper, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  article: { icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-500/10' },
};

export function DemandTab() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { user } = useAuth();
  const { trendSources, isLoading, addTrendSource, updateTrendSource, deleteTrendSource } = useTrendSources();
  const [activeSourceTab, setActiveSourceTab] = useState('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<TrendSource>>({});
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newSource, setNewSource] = useState({
    source_type: 'facebook',
    title: '',
    title_bn: '',
    description: '',
    description_bn: '',
    source_url: '',
    author: '',
    publication: '',
    relevance_score: 80,
    is_featured: false,
  });

  const isAdmin = user?.role === 'admin' || user?.role === 'root_admin';

  const radarData = mockDemandForecast.categories.map(c => ({
    category: language === 'bn' ? c.nameBn : c.name,
    demand: c.demand,
  }));

  const filteredSources = activeSourceTab === 'all' 
    ? trendSources 
    : trendSources.filter(s => s.source_type === activeSourceTab);

  const handleSave = async () => {
    if (!editingId) return;
    try {
      await updateTrendSource(editingId, editForm);
      toast.success('Updated');
      setEditingId(null);
    } catch (error) {
      toast.error('Failed to update');
    }
  };

  const handleAdd = async () => {
    try {
      await addTrendSource(newSource as any);
      toast.success('Added');
      setIsAddOpen(false);
      setNewSource({
        source_type: 'facebook',
        title: '',
        title_bn: '',
        description: '',
        description_bn: '',
        source_url: '',
        author: '',
        publication: '',
        relevance_score: 80,
        is_featured: false,
      });
    } catch (error) {
      toast.error('Failed to add');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this source?')) return;
    try {
      await deleteTrendSource(id);
      toast.success('Deleted');
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  return (
    <div className="space-y-6">
      {/* Forecast Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-6 text-center">
          <TrendingUp className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-sm text-muted-foreground mb-1">
            {language === 'bn' ? 'পরবর্তী মাসে পূর্বাভাস' : 'Next Month Forecast'}
          </p>
          <p className="text-3xl font-bold gradient-text">{mockDemandForecast.nextMonth.units}</p>
          <p className="text-sm text-muted-foreground">{language === 'bn' ? 'ইউনিট' : 'units'}</p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <div className="w-8 h-8 mx-auto mb-3 rounded-full bg-success/20 flex items-center justify-center">
            <span className="text-success font-bold">{mockDemandForecast.nextMonth.confidence}%</span>
          </div>
          <p className="text-sm text-muted-foreground mb-1">
            {language === 'bn' ? 'আত্মবিশ্বাস' : 'Confidence'}
          </p>
          <p className="text-2xl font-bold text-success">{language === 'bn' ? 'উচ্চ' : 'High'}</p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <Calendar className="w-8 h-8 text-accent mx-auto mb-3" />
          <p className="text-sm text-muted-foreground mb-1">
            {language === 'bn' ? 'প্রত্যাশিত রাজস্ব' : 'Expected Revenue'}
          </p>
          <p className="text-3xl font-bold gradient-text">৳{mockDemandForecast.nextMonth.revenue}</p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <Snowflake className="w-8 h-8 text-cyan mx-auto mb-3" />
          <p className="text-sm text-muted-foreground mb-1">
            {language === 'bn' ? 'মৌসুমী প্রভাব' : 'Seasonal Impact'}
          </p>
          <p className="text-lg font-bold">
            {language === 'bn' ? mockDemandForecast.seasonalBn : mockDemandForecast.seasonal}
          </p>
        </GlassCard>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Seasonal Demand Chart */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold font-display mb-4">
            {language === 'bn' ? 'মৌসুমী চাহিদা ট্রেন্ড' : 'Seasonal Demand Trends'}
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={seasonalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 47% 18%)" />
                <XAxis dataKey="month" stroke="hsl(215 20% 65%)" />
                <YAxis stroke="hsl(215 20% 65%)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(222 47% 10%)', 
                    border: '1px solid hsl(222 47% 18%)',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="winter" stroke="hsl(190 100% 50%)" strokeWidth={2} name={language === 'bn' ? 'শীতকাল' : 'Winter'} />
                <Line type="monotone" dataKey="eid" stroke="hsl(330 100% 65%)" strokeWidth={2} name={language === 'bn' ? 'ঈদ' : 'Eid'} />
                <Line type="monotone" dataKey="wedding" stroke="hsl(280 100% 65%)" strokeWidth={2} name={language === 'bn' ? 'বিবাহ' : 'Wedding'} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan" />
              <span className="text-sm">{language === 'bn' ? 'শীতকাল' : 'Winter'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink" />
              <span className="text-sm">{language === 'bn' ? 'ঈদ' : 'Eid'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple" />
              <span className="text-sm">{language === 'bn' ? 'বিবাহ' : 'Wedding'}</span>
            </div>
          </div>
        </GlassCard>

        {/* Category Radar */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold font-display mb-4">
            {language === 'bn' ? 'বিভাগ অনুযায়ী চাহিদা' : 'Demand by Category'}
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(222 47% 18%)" />
                <PolarAngleAxis dataKey="category" tick={{ fill: 'hsl(215 20% 65%)', fontSize: 12 }} />
                <PolarRadiusAxis stroke="hsl(222 47% 18%)" />
                <Radar 
                  name="Demand" 
                  dataKey="demand" 
                  stroke="hsl(190 100% 50%)" 
                  fill="hsl(190 100% 50%)" 
                  fillOpacity={0.3} 
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Trend Sources Section */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold font-display">
            {language === 'bn' ? 'ট্রেন্ড সোর্স ও পূর্বাভাস' : 'Trend Sources & Predictions'}
          </h3>
          {isAdmin && (
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" />
                  {language === 'bn' ? 'নতুন যোগ করুন' : 'Add Source'}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>{language === 'bn' ? 'নতুন ট্রেন্ড সোর্স' : 'New Trend Source'}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  <Select
                    value={newSource.source_type}
                    onValueChange={(v) => setNewSource({ ...newSource, source_type: v })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Source Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="facebook">Facebook Trending</SelectItem>
                      <SelectItem value="instagram">Instagram Trending</SelectItem>
                      <SelectItem value="economist">Economist Prediction</SelectItem>
                      <SelectItem value="newspaper">Newspaper Article</SelectItem>
                      <SelectItem value="article">Research Article</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="Title (English)"
                    value={newSource.title}
                    onChange={(e) => setNewSource({ ...newSource, title: e.target.value })}
                  />
                  <Input
                    placeholder="Title (বাংলা)"
                    value={newSource.title_bn}
                    onChange={(e) => setNewSource({ ...newSource, title_bn: e.target.value })}
                  />
                  <Textarea
                    placeholder="Description"
                    value={newSource.description}
                    onChange={(e) => setNewSource({ ...newSource, description: e.target.value })}
                  />
                  <Input
                    placeholder="Source URL"
                    value={newSource.source_url}
                    onChange={(e) => setNewSource({ ...newSource, source_url: e.target.value })}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Author"
                      value={newSource.author}
                      onChange={(e) => setNewSource({ ...newSource, author: e.target.value })}
                    />
                    <Input
                      placeholder="Publication"
                      value={newSource.publication}
                      onChange={(e) => setNewSource({ ...newSource, publication: e.target.value })}
                    />
                  </div>
                  <Input
                    type="number"
                    placeholder="Relevance Score (0-100)"
                    value={newSource.relevance_score}
                    onChange={(e) => setNewSource({ ...newSource, relevance_score: Number(e.target.value) })}
                  />
                  <Button onClick={handleAdd} className="w-full">Add</Button>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <Tabs value={activeSourceTab} onValueChange={setActiveSourceTab}>
          <TabsList className="flex flex-wrap h-auto gap-1 bg-muted/30 mb-4">
            <TabsTrigger value="all">
              {language === 'bn' ? 'সব' : 'All'}
            </TabsTrigger>
            <TabsTrigger value="facebook" className="gap-2">
              <Facebook className="w-4 h-4" />
              Facebook
            </TabsTrigger>
            <TabsTrigger value="instagram" className="gap-2">
              <Instagram className="w-4 h-4" />
              Instagram
            </TabsTrigger>
            <TabsTrigger value="economist" className="gap-2">
              <BookOpen className="w-4 h-4" />
              {language === 'bn' ? 'অর্থনীতিবিদ' : 'Economist'}
            </TabsTrigger>
            <TabsTrigger value="newspaper" className="gap-2">
              <Newspaper className="w-4 h-4" />
              {language === 'bn' ? 'সংবাদপত্র' : 'Newspaper'}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Loading...</div>
        ) : filteredSources.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            {language === 'bn' ? 'কোনো সোর্স নেই' : 'No sources found'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSources.map((source) => {
              const typeInfo = sourceTypeInfo[source.source_type as keyof typeof sourceTypeInfo] || sourceTypeInfo.article;
              const Icon = typeInfo.icon;
              
              return (
                <div 
                  key={source.id} 
                  className={cn(
                    "p-4 rounded-lg border relative group",
                    typeInfo.bg,
                    source.is_featured && "ring-2 ring-primary"
                  )}
                >
                  {isAdmin && (
                    <div className="absolute top-2 right-2 hidden group-hover:flex gap-1">
                      <button
                        onClick={() => { setEditingId(source.id); setEditForm(source); }}
                        className="p-1.5 rounded bg-background/80 hover:bg-background"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete(source.id)}
                        className="p-1.5 rounded bg-destructive/80 hover:bg-destructive text-destructive-foreground"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}

                  {editingId === source.id ? (
                    <div className="space-y-2">
                      <Input
                        value={editForm.title || ''}
                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                        placeholder="Title"
                      />
                      <Textarea
                        value={editForm.description || ''}
                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                        placeholder="Description"
                        rows={2}
                      />
                      <Input
                        value={editForm.source_url || ''}
                        onChange={(e) => setEditForm({ ...editForm, source_url: e.target.value })}
                        placeholder="URL"
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={handleSave}>Save</Button>
                        <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start gap-3 mb-2">
                        <Icon className={cn("w-5 h-5 mt-0.5", typeInfo.color)} />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm truncate">
                            {language === 'bn' ? (source.title_bn || source.title) : source.title}
                          </h4>
                          <p className="text-xs text-muted-foreground">
                            {source.publication && `${language === 'bn' ? (source.publication_bn || source.publication) : source.publication} • `}
                            {source.author && (language === 'bn' ? (source.author_bn || source.author) : source.author)}
                          </p>
                        </div>
                        {source.is_featured && (
                          <span className="px-2 py-0.5 text-xs rounded bg-primary/20 text-primary">Featured</span>
                        )}
                      </div>
                      
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                        {language === 'bn' ? (source.description_bn || source.description) : source.description}
                      </p>

                      {source.source_url && (
                        <a 
                          href={source.source_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {language === 'bn' ? 'সোর্স দেখুন' : 'View Source'}
                        </a>
                      )}

                      {source.relevance_score && (
                        <div className="mt-2">
                          <div className="h-1 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${source.relevance_score}%` }}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {language === 'bn' ? 'প্রাসঙ্গিকতা' : 'Relevance'}: {source.relevance_score}%
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </GlassCard>

      {/* AI Insights */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold font-display mb-4">
          {language === 'bn' ? 'এআই অন্তর্দৃষ্টি' : 'AI Insights'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-sm">
              {language === 'bn' 
                ? '🎯 শীতের জ্যাকেট এবং সোয়েটারের স্টক বাড়ান - ডিসেম্বরে ৪৫% বৃদ্ধি প্রত্যাশিত'
                : '🎯 Stock up on winter jackets and sweaters - 45% increase expected in December'}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/20">
            <p className="text-sm">
              {language === 'bn' 
                ? '📈 ইলেকট্রনিক্স বিক্রয় স্থিতিশীল থাকবে - স্মার্ট ওয়াচ এবং পাওয়ার ব্যাংকে ফোকাস করুন'
                : '📈 Electronics sales will remain stable - focus on smart watches and power banks'}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
            <p className="text-sm">
              {language === 'bn' 
                ? '💡 বিবাহের মৌসুম শুরু হচ্ছে - জামদানি এবং সিল্ক শাড়ির চাহিদা বাড়বে'
                : '💡 Wedding season starting - Jamdani and Silk saree demand will increase'}
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
