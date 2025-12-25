import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { 
  DollarSign, 
  TrendingUp, 
  Package, 
  Users,
  AlertTriangle,
  AlertCircle,
  Info
} from 'lucide-react';
import { StatCard } from '@/components/ui/GlassCard';
import { GlassCard } from '@/components/ui/GlassCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { mockMetrics, mockTrendingProducts, mockAlerts, mockChartData } from '@/data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

export function DashboardTab() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const navigate = useNavigate();

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'danger': return <AlertCircle className="w-4 h-4 text-destructive" />;
      default: return <Info className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title={t('dashboard.metrics.revenue')}
          value={mockMetrics.revenue.value}
          prefix={mockMetrics.revenue.prefix}
          change={mockMetrics.revenue.change}
          icon={<DollarSign className="w-6 h-6" />}
          onClick={() => navigate('/revenue')}
        />
        <StatCard
          title={t('dashboard.metrics.profit')}
          value={mockMetrics.profit.value}
          prefix={mockMetrics.profit.prefix}
          change={mockMetrics.profit.change}
          icon={<TrendingUp className="w-6 h-6" />}
          onClick={() => navigate('/profit')}
        />
        <StatCard
          title={t('dashboard.metrics.products')}
          value={mockMetrics.products.value}
          change={mockMetrics.products.change}
          icon={<Package className="w-6 h-6" />}
          onClick={() => navigate('/products')}
        />
        <StatCard
          title={t('dashboard.metrics.customers')}
          value={mockMetrics.customers.value}
          change={mockMetrics.customers.change}
          icon={<Users className="w-6 h-6" />}
          onClick={() => navigate('/customers')}
        />
      </div>

      {/* Charts and Trending */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold font-display mb-4">
            {t('dashboard.metrics.revenue')} & {t('dashboard.metrics.profit')}
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData.revenue}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(190 100% 50%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(190 100% 50%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 47% 18%)" />
                <XAxis dataKey="month" stroke="hsl(215 20% 65%)" />
                <YAxis stroke="hsl(215 20% 65%)" tickFormatter={(v) => `৳${(v/1000)}K`} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(222 47% 10%)', 
                    border: '1px solid hsl(222 47% 18%)',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`৳${value.toLocaleString()}`, 'Revenue']}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(190 100% 50%)" 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Trending Products */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold font-display mb-4">
            {t('dashboard.trending')}
          </h3>
          <div className="space-y-4">
            {mockTrendingProducts.slice(0, 5).map((product) => (
              <div key={product.rank} className="flex items-center gap-3">
                <span className={cn(
                  'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold',
                  product.rank === 1 && 'bg-warning/20 text-warning',
                  product.rank === 2 && 'bg-muted text-muted-foreground',
                  product.rank === 3 && 'bg-accent/20 text-accent',
                  product.rank > 3 && 'bg-muted/50 text-muted-foreground'
                )}>
                  #{product.rank}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    {language === 'bn' ? product.nameBn : product.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {product.mentions} mentions
                  </p>
                </div>
                <span className="metric-badge positive">
                  +{product.growth}%
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Alerts */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold font-display mb-4">
          {t('dashboard.alerts')}
        </h3>
        <div className="space-y-3">
          {mockAlerts.map((alert, index) => (
            <div 
              key={index} 
              className={cn(
                'flex items-center gap-3 p-3 rounded-lg',
                alert.type === 'warning' && 'bg-warning/10',
                alert.type === 'danger' && 'bg-destructive/10',
                alert.type === 'info' && 'bg-primary/10'
              )}
            >
              {getAlertIcon(alert.type)}
              <span className="text-sm">
                {language === 'bn' ? alert.messageBn : alert.message}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
