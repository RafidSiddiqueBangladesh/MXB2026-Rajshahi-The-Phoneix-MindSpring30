import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Settings, ExternalLink, TrendingUp, DollarSign, Users, Eye, BarChart3, Target, PieChart, Loader2, Check, X } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useUserApiKeys } from '@/hooks/useUserApiKeys';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
// Mock data for different platforms
const mockFacebookData = {
  pageViews: 125000,
  reach: 450000,
  engagement: 8.5,
  adSpend: 45000,
  costPerResult: 12.5,
  conversions: 3600,
  monthlyData: [
    { month: 'Jul', reach: 320000, engagement: 7.2, spend: 35000 },
    { month: 'Aug', reach: 380000, engagement: 7.8, spend: 38000 },
    { month: 'Sep', reach: 400000, engagement: 8.0, spend: 40000 },
    { month: 'Oct', reach: 420000, engagement: 8.2, spend: 42000 },
    { month: 'Nov', reach: 440000, engagement: 8.4, spend: 44000 },
    { month: 'Dec', reach: 450000, engagement: 8.5, spend: 45000 },
  ],
  topPosts: [
    { id: 1, title: 'Winter Collection Launch', engagement: 12.5, reach: 85000 },
    { id: 2, title: 'Flash Sale Announcement', engagement: 10.2, reach: 72000 },
    { id: 3, title: 'Customer Testimonial', engagement: 9.8, reach: 65000 },
  ],
};

const mockYouTubeData = {
  subscribers: 45000,
  totalViews: 2500000,
  watchTime: 156000,
  revenue: 28000,
  monthlyData: [
    { month: 'Jul', views: 180000, subs: 38000, revenue: 18000 },
    { month: 'Aug', views: 220000, subs: 40000, revenue: 20000 },
    { month: 'Sep', views: 280000, subs: 41500, revenue: 22000 },
    { month: 'Oct', views: 320000, subs: 43000, revenue: 24000 },
    { month: 'Nov', views: 380000, subs: 44000, revenue: 26000 },
    { month: 'Dec', views: 420000, subs: 45000, revenue: 28000 },
  ],
  topVideos: [
    { id: 1, title: 'Product Review: Winter Jacket', views: 125000, engagement: 8.5 },
    { id: 2, title: 'How to Style Jamdani Saree', views: 98000, engagement: 9.2 },
    { id: 3, title: 'Tech Review: Smart Watch', views: 85000, engagement: 7.8 },
  ],
};

const mockGoogleAnalyticsData = {
  sessions: 850000,
  users: 320000,
  bounceRate: 42.5,
  avgSessionDuration: '3:45',
  conversionRate: 3.2,
  revenue: 1250000,
  monthlyData: [
    { month: 'Jul', sessions: 620000, users: 240000, revenue: 850000 },
    { month: 'Aug', sessions: 680000, users: 260000, revenue: 920000 },
    { month: 'Sep', sessions: 720000, users: 280000, revenue: 980000 },
    { month: 'Oct', sessions: 780000, users: 300000, revenue: 1100000 },
    { month: 'Nov', sessions: 820000, users: 310000, revenue: 1180000 },
    { month: 'Dec', sessions: 850000, users: 320000, revenue: 1250000 },
  ],
  topPages: [
    { page: '/products/winter-collection', views: 125000, conversion: 4.5 },
    { page: '/sale', views: 98000, conversion: 5.2 },
    { page: '/new-arrivals', views: 85000, conversion: 3.8 },
  ],
};

interface IntegrationCardProps {
  name: string;
  icon: string;
  status: 'connected' | 'disconnected' | 'pending';
  onConnect: () => void;
  onViewDetails: () => void;
}

function IntegrationCard({ name, icon, status, onConnect, onViewDetails }: IntegrationCardProps) {
  const { language } = useLanguage();
  const isAnalyticsPlatform = ['Facebook Page', 'YouTube Analytics', 'Google Analytics'].includes(name);
  
  return (
    <GlassCard hover className="p-6">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{icon}</span>
        <p className="font-semibold">{name}</p>
      </div>
      <div className="flex items-center justify-between">
        <span className={`px-3 py-1 rounded-full text-xs ${
          status === 'connected' ? 'bg-success/20 text-success' : 
          status === 'pending' ? 'bg-warning/20 text-warning' :
          'bg-muted text-muted-foreground'
        }`}>
          {status === 'connected' ? (language === 'bn' ? 'সংযুক্ত' : 'Connected') : 
           status === 'pending' ? (language === 'bn' ? 'অপেক্ষমাণ' : 'Pending') :
           (language === 'bn' ? 'বিচ্ছিন্ন' : 'Disconnected')}
        </span>
        <div className="flex gap-2">
          {/* Always show View Demo/Details button for analytics platforms */}
          {isAnalyticsPlatform && (
            <Button variant="ghost" size="sm" onClick={onViewDetails} title={status === 'connected' ? 'View Live Data' : 'View Demo'}>
              <Eye className="w-4 h-4" />
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={status === 'connected' ? onViewDetails : onConnect}>
            {status === 'connected' ? <Settings className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
          </Button>
        </div>
      </div>
      {/* Show demo hint for disconnected analytics platforms */}
      {isAnalyticsPlatform && status !== 'connected' && (
        <p className="text-xs text-muted-foreground mt-2">
          {language === 'bn' ? 'ডেমো দেখতে 👁 ক্লিক করুন' : 'Click 👁 to view demo'}
        </p>
      )}
    </GlassCard>
  );
}

export function IntegrationsTab() {
  const { language } = useLanguage();
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [inputApiKeys, setInputApiKeys] = useState<Record<string, string>>({});
  const [showApiDialog, setShowApiDialog] = useState(false);
  const [currentPlatform, setCurrentPlatform] = useState('');
  const [liveData, setLiveData] = useState<Record<string, any>>({});
  const [isFetchingLive, setIsFetchingLive] = useState(false);
  
  const { apiKeys, isLoading, isSaving, saveApiKey, verifyAndConnect, isConnected, getApiKey } = useUserApiKeys();
  const { toast } = useToast();

  const handleConnect = (platform: string) => {
    setCurrentPlatform(platform);
    setShowApiDialog(true);
  };

  const handleSaveApiKey = async (platform: string) => {
    const key = inputApiKeys[platform];
    if (!key) {
      toast({
        title: 'Error',
        description: 'Please enter an API key',
        variant: 'destructive',
      });
      return;
    }
    
    const saved = await saveApiKey(platform, key);
    if (saved) {
      // Try to verify and connect
      await verifyAndConnect(platform);
      setInputApiKeys(prev => ({ ...prev, [platform]: '' }));
    }
  };

  const handleSaveAllApiKeys = async () => {
    const platforms = ['facebook', 'youtube', 'google_analytics'];
    for (const platform of platforms) {
      const key = inputApiKeys[platform];
      if (key) {
        await saveApiKey(platform, key);
        await verifyAndConnect(platform);
      }
    }
    setInputApiKeys({});
  };

  const fetchLiveData = async (platform: string) => {
    setIsFetchingLive(true);
    try {
      const { data, error } = await supabase.functions.invoke('fetch-platform-data', {
        body: { platform }
      });

      if (error) throw error;

      if (data?.connected) {
        setLiveData(prev => ({ ...prev, [platform]: data.data }));
        toast({
          title: 'Live Data Fetched',
          description: `Got latest data from ${platform}`,
        });
      } else {
        toast({
          title: 'Not Connected',
          description: data?.message || 'Please add your API key first',
          variant: 'destructive',
        });
      }
    } catch (error: any) {
      console.error('Error fetching live data:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to fetch live data',
        variant: 'destructive',
      });
    } finally {
      setIsFetchingLive(false);
    }
  };

  const getConnectionStatus = (platform: string): 'connected' | 'disconnected' | 'pending' => {
    const key = getApiKey(platform);
    if (!key) return 'disconnected';
    if (key.is_connected) return 'connected';
    return 'pending';
  };

  // Get data - use live data if available, otherwise mock
  const getFacebookData = () => liveData.facebook || mockFacebookData;
  const getYouTubeData = () => liveData.youtube || mockYouTubeData;
  const getGoogleAnalyticsData = () => liveData.google_analytics || mockGoogleAnalyticsData;

  const renderFacebookDetails = () => {
    const data = getFacebookData();
    const isLive = !!liveData.facebook;
    
    return (
      <div className="space-y-6">
        {isLive && (
          <div className="p-3 bg-success/10 rounded-lg border border-success/20">
            <p className="text-sm font-medium text-success">🔴 {language === 'bn' ? 'লাইভ ডাটা দেখাচ্ছে' : 'Showing Live Data'}</p>
          </div>
        )}
        {!isLive && isConnected('facebook') && (
          <div className="p-3 bg-warning/10 rounded-lg border border-warning/20 flex items-center justify-between">
            <p className="text-sm font-medium text-warning">{language === 'bn' ? 'ডেমো ডাটা দেখাচ্ছে। লাইভ ডাটা লোড করুন।' : 'Showing demo data. Load live data.'}</p>
            <Button size="sm" variant="outline" onClick={() => fetchLiveData('facebook')} disabled={isFetchingLive}>
              {isFetchingLive ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Load Live'}
            </Button>
          </div>
        )}
        {!isLive && !isConnected('facebook') && (
          <div className="p-3 bg-primary/10 rounded-lg border border-primary/20 flex items-center justify-between">
            <p className="text-sm font-medium text-primary">📊 {language === 'bn' ? 'ডেমো ডাটা দেখাচ্ছে। API কী যোগ করুন রিয়েল ডাটার জন্য।' : 'Showing demo data. Add API key for real data.'}</p>
            <Button size="sm" variant="outline" onClick={() => handleConnect('facebook')}>
              {language === 'bn' ? 'সংযুক্ত করুন' : 'Connect'}
            </Button>
          </div>
        )}
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <GlassCard className="p-4 text-center">
            <Eye className="w-6 h-6 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold gradient-text">{((data.pageViews || 0) / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'পেজ ভিউ' : 'Page Views'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <Users className="w-6 h-6 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold gradient-text">{((data.reach || data.totalFollowers || 0) / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'রিচ' : 'Reach'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-success" />
            <p className="text-2xl font-bold text-success">{data.engagement || 0}%</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'এনগেজমেন্ট' : 'Engagement'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <DollarSign className="w-6 h-6 mx-auto mb-2 text-warning" />
            <p className="text-2xl font-bold text-warning">৳{((data.adSpend || 0) / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'বিজ্ঞাপন খরচ' : 'Ad Spend'}</p>
          </GlassCard>
        </div>

      <GlassCard className="p-4">
        <h4 className="font-semibold mb-4">{language === 'bn' ? 'মাসিক পারফরম্যান্স' : 'Monthly Performance'}</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.monthlyData || mockFacebookData.monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
              <Area type="monotone" dataKey="reach" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.3)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <GlassCard className="p-4">
        <h4 className="font-semibold mb-4">{language === 'bn' ? 'অপটিমাইজেশন সাজেশন' : 'Optimization Suggestions'}</h4>
        <div className="space-y-3">
          <div className="p-3 bg-success/10 rounded-lg border border-success/20">
            <p className="text-sm font-medium text-success">✓ {language === 'bn' ? 'ভিডিও কনটেন্ট বাড়ান - ২৫% বেশি এনগেজমেন্ট পাবেন' : 'Increase video content - Get 25% more engagement'}</p>
          </div>
          <div className="p-3 bg-warning/10 rounded-lg border border-warning/20">
            <p className="text-sm font-medium text-warning">⚡ {language === 'bn' ? 'সন্ধ্যা ৭-৯টায় পোস্ট করুন' : 'Post between 7-9 PM for best reach'}</p>
          </div>
          <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
            <p className="text-sm font-medium text-primary">💡 {language === 'bn' ? 'রিটার্গেটিং বিজ্ঞাপন চালু করুন' : 'Enable retargeting ads for better conversions'}</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

  const renderYouTubeDetails = () => {
    const data = getYouTubeData();
    const isLive = !!liveData.youtube;
    
    return (
      <div className="space-y-6">
        {isLive && (
          <div className="p-3 bg-success/10 rounded-lg border border-success/20">
            <p className="text-sm font-medium text-success">🔴 {language === 'bn' ? 'লাইভ ডাটা দেখাচ্ছে' : 'Showing Live Data'}</p>
          </div>
        )}
        {!isLive && isConnected('youtube') && (
          <div className="p-3 bg-warning/10 rounded-lg border border-warning/20 flex items-center justify-between">
            <p className="text-sm font-medium text-warning">{language === 'bn' ? 'ডেমো ডাটা দেখাচ্ছে। লাইভ ডাটা লোড করুন।' : 'Showing demo data. Load live data.'}</p>
            <Button size="sm" variant="outline" onClick={() => fetchLiveData('youtube')} disabled={isFetchingLive}>
              {isFetchingLive ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Load Live'}
            </Button>
          </div>
        )}
        {!isLive && !isConnected('youtube') && (
          <div className="p-3 bg-primary/10 rounded-lg border border-primary/20 flex items-center justify-between">
            <p className="text-sm font-medium text-primary">📊 {language === 'bn' ? 'ডেমো ডাটা দেখাচ্ছে। API কী যোগ করুন রিয়েল ডাটার জন্য।' : 'Showing demo data. Add API key for real data.'}</p>
            <Button size="sm" variant="outline" onClick={() => handleConnect('youtube')}>
              {language === 'bn' ? 'সংযুক্ত করুন' : 'Connect'}
            </Button>
          </div>
        )}
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <GlassCard className="p-4 text-center">
            <Users className="w-6 h-6 mx-auto mb-2 text-red-500" />
            <p className="text-2xl font-bold text-red-500">{((data.subscribers || 0) / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'সাবস্ক্রাইবার' : 'Subscribers'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <Eye className="w-6 h-6 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold gradient-text">{((data.totalViews || 0) / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'মোট ভিউ' : 'Total Views'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <BarChart3 className="w-6 h-6 mx-auto mb-2 text-success" />
            <p className="text-2xl font-bold text-success">{((data.watchTime || 0) / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'ওয়াচ টাইম (ঘণ্টা)' : 'Watch Time (hrs)'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <DollarSign className="w-6 h-6 mx-auto mb-2 text-success" />
            <p className="text-2xl font-bold text-success">৳{((data.revenue || 0) / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'আয়' : 'Revenue'}</p>
          </GlassCard>
        </div>

        <GlassCard className="p-4">
          <h4 className="font-semibold mb-4">{language === 'bn' ? 'গ্রোথ ট্রেন্ড' : 'Growth Trend'}</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.monthlyData || mockYouTubeData.monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Line type="monotone" dataKey="views" stroke="#FF0000" strokeWidth={2} />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--success))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h4 className="font-semibold mb-4">{language === 'bn' ? 'টপ ভিডিও' : 'Top Videos'}</h4>
          <div className="space-y-2">
            {(data.topVideos || mockYouTubeData.topVideos).map((video: any, idx: number) => (
              <div key={video.id || idx} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium">{video.title}</p>
                  <p className="text-xs text-muted-foreground">{((video.views || 0) / 1000).toFixed(0)}K views</p>
                </div>
                <span className="text-success font-bold">{video.engagement || 0}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    );
  };

  const renderGoogleAnalyticsDetails = () => {
    const data = getGoogleAnalyticsData();
    const isLive = !!liveData.google_analytics;
    
    return (
      <div className="space-y-6">
        {isLive && (
          <div className="p-3 bg-success/10 rounded-lg border border-success/20">
            <p className="text-sm font-medium text-success">🔴 {language === 'bn' ? 'লাইভ ডাটা দেখাচ্ছে' : 'Showing Live Data'}</p>
          </div>
        )}
        {!isLive && isConnected('google_analytics') && (
          <div className="p-3 bg-warning/10 rounded-lg border border-warning/20 flex items-center justify-between">
            <p className="text-sm font-medium text-warning">{language === 'bn' ? 'ডেমো ডাটা দেখাচ্ছে। লাইভ ডাটা লোড করুন।' : 'Showing demo data. Load live data.'}</p>
            <Button size="sm" variant="outline" onClick={() => fetchLiveData('google_analytics')} disabled={isFetchingLive}>
              {isFetchingLive ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Load Live'}
            </Button>
          </div>
        )}
        {!isLive && !isConnected('google_analytics') && (
          <div className="p-3 bg-primary/10 rounded-lg border border-primary/20 flex items-center justify-between">
            <p className="text-sm font-medium text-primary">📊 {language === 'bn' ? 'ডেমো ডাটা দেখাচ্ছে। API কী যোগ করুন রিয়েল ডাটার জন্য।' : 'Showing demo data. Add API key for real data.'}</p>
            <Button size="sm" variant="outline" onClick={() => handleConnect('google_analytics')}>
              {language === 'bn' ? 'সংযুক্ত করুন' : 'Connect'}
            </Button>
          </div>
        )}
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <GlassCard className="p-4 text-center">
            <p className="text-xl font-bold gradient-text">{((data.sessions || 0) / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'সেশন' : 'Sessions'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <p className="text-xl font-bold gradient-text">{((data.users || 0) / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'ইউজার' : 'Users'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <p className="text-xl font-bold text-warning">{data.bounceRate || 0}%</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'বাউন্স রেট' : 'Bounce Rate'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <p className="text-xl font-bold text-primary">{data.avgSessionDuration || '0:00'}</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'গড় সময়' : 'Avg Duration'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <p className="text-xl font-bold text-success">{data.conversionRate || 0}%</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'কনভার্শন' : 'Conversion'}</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <p className="text-xl font-bold text-success">৳{((data.revenue || 0) / 100000).toFixed(1)}L</p>
            <p className="text-xs text-muted-foreground">{language === 'bn' ? 'আয়' : 'Revenue'}</p>
          </GlassCard>
        </div>

        <GlassCard className="p-4">
          <h4 className="font-semibold mb-4">{language === 'bn' ? 'ট্রাফিক ও রেভিনিউ' : 'Traffic & Revenue'}</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.monthlyData || mockGoogleAnalyticsData.monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Area type="monotone" dataKey="sessions" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.2)" />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--success))" fill="hsl(var(--success) / 0.2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h4 className="font-semibold mb-4">{language === 'bn' ? 'টপ পেজ' : 'Top Pages'}</h4>
          <div className="space-y-2">
            {(data.topPages || mockGoogleAnalyticsData.topPages).map((page: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium text-sm">{page.page}</p>
                  <p className="text-xs text-muted-foreground">{((page.views || 0) / 1000).toFixed(0)}K views</p>
                </div>
                <span className="text-success font-bold">{page.conversion || 0}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    );
  };

  const integrations = [
    { name: 'Facebook Page', icon: '📘', platform: 'facebook' },
    { name: 'YouTube Analytics', icon: '📺', platform: 'youtube' },
    { name: 'Google Analytics', icon: '📊', platform: 'google_analytics' },
    { name: 'Daraz API', icon: '🛒', platform: 'daraz' },
    { name: 'bKash Payment', icon: '💳', platform: 'bkash' },
    { name: 'SSL Wireless', icon: '📱', platform: 'ssl' },
  ];

  return (
    <div className="space-y-6">
      {selectedPlatform ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" onClick={() => setSelectedPlatform(null)}>
              ← {language === 'bn' ? 'পিছনে' : 'Back'}
            </Button>
            {isConnected(selectedPlatform) && (
              <Button 
                variant="outline" 
                onClick={() => fetchLiveData(selectedPlatform)}
                disabled={isFetchingLive}
              >
                {isFetchingLive ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : null}
                {language === 'bn' ? 'লাইভ ডাটা রিফ্রেশ' : 'Refresh Live Data'}
              </Button>
            )}
          </div>
          {selectedPlatform === 'facebook' && renderFacebookDetails()}
          {selectedPlatform === 'youtube' && renderYouTubeDetails()}
          {selectedPlatform === 'google_analytics' && renderGoogleAnalyticsDetails()}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations.map((item, i) => (
              <IntegrationCard
                key={i}
                name={item.name}
                icon={item.icon}
                status={getConnectionStatus(item.platform)}
                onConnect={() => handleConnect(item.platform)}
                onViewDetails={() => setSelectedPlatform(item.platform)}
              />
            ))}
          </div>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold">{language === 'bn' ? 'কাস্টম API সংযোগ' : 'Custom API Connection'}</h4>
              {isLoading && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {language === 'bn' 
                ? 'আপনার নিজের API কী দিয়ে রিয়েল ডাটা পান। মক ডাটা আপনার API ডাটা দিয়ে প্রতিস্থাপিত হবে।'
                : 'Connect with your own API keys to get real data. Mock data will be replaced with your API data.'
              }
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <Label>Facebook Access Token</Label>
                  {isConnected('facebook') && <Check className="w-4 h-4 text-success" />}
                </div>
                <Input 
                  type="password" 
                  placeholder={isConnected('facebook') ? '••••••••' : 'Enter access token...'}
                  value={inputApiKeys.facebook || ''}
                  onChange={(e) => setInputApiKeys({...inputApiKeys, facebook: e.target.value})}
                  className="bg-muted/50"
                />
                {inputApiKeys.facebook && (
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="mt-2 w-full"
                    onClick={() => handleSaveApiKey('facebook')}
                    disabled={isSaving}
                  >
                    {isSaving ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : null}
                    Save & Connect
                  </Button>
                )}
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <Label>YouTube API Key</Label>
                  {isConnected('youtube') && <Check className="w-4 h-4 text-success" />}
                </div>
                <Input 
                  type="password" 
                  placeholder={isConnected('youtube') ? '••••••••' : 'Enter API key...'}
                  value={inputApiKeys.youtube || ''}
                  onChange={(e) => setInputApiKeys({...inputApiKeys, youtube: e.target.value})}
                  className="bg-muted/50"
                />
                {inputApiKeys.youtube && (
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="mt-2 w-full"
                    onClick={() => handleSaveApiKey('youtube')}
                    disabled={isSaving}
                  >
                    {isSaving ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : null}
                    Save & Connect
                  </Button>
                )}
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <Label>Google Analytics Property ID</Label>
                  {isConnected('google_analytics') && <Check className="w-4 h-4 text-success" />}
                </div>
                <Input 
                  type="password" 
                  placeholder={isConnected('google_analytics') ? '••••••••' : 'Enter property ID...'}
                  value={inputApiKeys.google_analytics || ''}
                  onChange={(e) => setInputApiKeys({...inputApiKeys, google_analytics: e.target.value})}
                  className="bg-muted/50"
                />
                {inputApiKeys.google_analytics && (
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="mt-2 w-full"
                    onClick={() => handleSaveApiKey('google_analytics')}
                    disabled={isSaving}
                  >
                    {isSaving ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : null}
                    Save & Connect
                  </Button>
                )}
              </div>
            </div>
          </GlassCard>
        </>
      )}
    </div>
  );
}
