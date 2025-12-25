import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Percent, DollarSign, PieChart } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { GlassCard, StatCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { mockChartData } from '@/data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPie, Pie, Cell } from 'recharts';

const ProfitPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const profitMargins = [
    { name: 'Jamdani Saree', margin: 45, profit: 85000 },
    { name: 'Winter Jacket', margin: 32, profit: 72000 },
    { name: 'Smart Watch', margin: 28, profit: 58000 },
    { name: 'LED TV', margin: 22, profit: 45000 },
    { name: 'Power Bank', margin: 18, profit: 32000 },
  ];

  const costBreakdown = [
    { name: 'Product Cost', value: 45, color: 'hsl(190 100% 50%)' },
    { name: 'Shipping', value: 15, color: 'hsl(330 80% 60%)' },
    { name: 'Marketing', value: 12, color: 'hsl(270 60% 60%)' },
    { name: 'Operations', value: 10, color: 'hsl(150 60% 50%)' },
    { name: 'Net Profit', value: 18, color: 'hsl(45 90% 55%)' },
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
            <div className="p-3 rounded-lg bg-accent/10">
              <TrendingUp className="w-8 h-8 text-accent" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-display">Profit Analytics</h1>
              <p className="text-muted-foreground">Margins, costs, and profitability insights</p>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard
              title="Total Profit"
              value="4.23L"
              prefix="৳"
              change={8.7}
              icon={<TrendingUp className="w-6 h-6" />}
            />
            <StatCard
              title="Profit Margin"
              value="42%"
              change={2.3}
              icon={<Percent className="w-6 h-6" />}
            />
            <StatCard
              title="Gross Revenue"
              value="10.08L"
              prefix="৳"
              change={15.3}
              icon={<DollarSign className="w-6 h-6" />}
            />
            <StatCard
              title="Cost Ratio"
              value="58%"
              change={-1.2}
              icon={<PieChart className="w-6 h-6" />}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Profit Trend */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold font-display mb-4">Profit Trend (Last 6 Months)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockChartData.profit}>
                    <defs>
                      <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(330 80% 60%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(330 80% 60%)" stopOpacity={0}/>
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
                      formatter={(value: number) => [`৳${value.toLocaleString()}`, 'Profit']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="hsl(330 80% 60%)" 
                      fillOpacity={1} 
                      fill="url(#colorProfit)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* Cost Breakdown Pie */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold font-display mb-4">Cost Breakdown</h3>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPie>
                    <Pie
                      data={costBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {costBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(222 47% 10%)', 
                        border: '1px solid hsl(222 47% 18%)',
                        borderRadius: '8px'
                      }}
                      formatter={(value: number) => [`${value}%`]}
                    />
                  </RechartsPie>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {costBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}: {item.value}%</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Profit by Product */}
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold font-display mb-4">Profit Margins by Product</h3>
            <div className="space-y-4">
              {profitMargins.map((item) => (
                <div key={item.name} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-muted-foreground">৳{item.profit.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-accent to-primary rounded-full"
                        style={{ width: `${item.margin}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-bold text-accent w-12 text-right">{item.margin}%</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </main>
    </div>
  );
};

export default ProfitPage;
