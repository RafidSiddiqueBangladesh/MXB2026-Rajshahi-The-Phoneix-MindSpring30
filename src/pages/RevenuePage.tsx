import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, DollarSign, TrendingUp, Calendar, Target } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { GlassCard, StatCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { mockChartData } from '@/data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const RevenuePage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const revenueBreakdown = [
    { category: 'Electronics', categoryBn: 'ইলেকট্রনিক্স', amount: 380000, percentage: 38 },
    { category: 'Fashion', categoryBn: 'ফ্যাশন', amount: 290000, percentage: 29 },
    { category: 'Home & Living', categoryBn: 'গৃহসজ্জা', amount: 180000, percentage: 18 },
    { category: 'Beauty', categoryBn: 'সৌন্দর্য', amount: 158000, percentage: 15 },
  ];

  const monthlyComparison = [
    { month: 'Oct', current: 850000, previous: 720000 },
    { month: 'Nov', current: 920000, previous: 780000 },
    { month: 'Dec', current: 1008000, previous: 850000 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-8 px-4">
        <div className="container mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/dashboard')} 
            className="mb-4 gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>

          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-primary/10">
              <DollarSign className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-display">Revenue Analytics</h1>
              <p className="text-muted-foreground">Detailed revenue breakdown and insights</p>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard
              title="Total Revenue"
              value="10.08L"
              prefix="৳"
              change={15.3}
              icon={<DollarSign className="w-6 h-6" />}
            />
            <StatCard
              title="This Month"
              value="3.2L"
              prefix="৳"
              change={12.5}
              icon={<Calendar className="w-6 h-6" />}
            />
            <StatCard
              title="Avg. Order Value"
              value="4,320"
              prefix="৳"
              change={8.2}
              icon={<Target className="w-6 h-6" />}
            />
            <StatCard
              title="Growth Rate"
              value="15.3%"
              change={3.1}
              icon={<TrendingUp className="w-6 h-6" />}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Revenue Trend */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold font-display mb-4">Revenue Trend (Last 6 Months)</h3>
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

            {/* Revenue by Category */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold font-display mb-4">Revenue by Category</h3>
              <div className="space-y-4">
                {revenueBreakdown.map((item) => (
                  <div key={item.category} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{item.category}</span>
                      <span className="text-muted-foreground">৳{item.amount.toLocaleString()} ({item.percentage}%)</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Month Comparison */}
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold font-display mb-4">Year-over-Year Comparison</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 47% 18%)" />
                  <XAxis dataKey="month" stroke="hsl(215 20% 65%)" />
                  <YAxis stroke="hsl(215 20% 65%)" tickFormatter={(v) => `৳${(v/1000)}K`} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(222 47% 10%)', 
                      border: '1px solid hsl(222 47% 18%)',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`৳${value.toLocaleString()}`]}
                  />
                  <Bar dataKey="current" name="This Year" fill="hsl(190 100% 50%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="previous" name="Last Year" fill="hsl(330 80% 60%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      </main>
    </div>
  );
};

export default RevenuePage;
