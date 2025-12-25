import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, UserPlus, ShoppingBag, Star } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { GlassCard, StatCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const CustomersPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const customerGrowth = [
    { month: 'Jul', customers: 1850 },
    { month: 'Aug', customers: 1920 },
    { month: 'Sep', customers: 2050 },
    { month: 'Oct', customers: 2150 },
    { month: 'Nov', customers: 2280 },
    { month: 'Dec', customers: 2340 },
  ];

  const customerSegments = [
    { name: 'New Customers', value: 35, color: 'hsl(190 100% 50%)' },
    { name: 'Returning', value: 45, color: 'hsl(330 80% 60%)' },
    { name: 'VIP', value: 15, color: 'hsl(45 90% 55%)' },
    { name: 'Inactive', value: 5, color: 'hsl(215 20% 45%)' },
  ];

  const topCustomers = [
    { name: 'Rahim Ahmed', orders: 45, spent: 125000 },
    { name: 'Fatima Khan', orders: 38, spent: 98000 },
    { name: 'Kamal Hossain', orders: 32, spent: 87000 },
    { name: 'Nusrat Jahan', orders: 28, spent: 76000 },
    { name: 'Tariq Rahman', orders: 25, spent: 68000 },
  ];

  const locationData = [
    { location: 'Dhaka', customers: 980, percentage: 42 },
    { location: 'Chittagong', customers: 420, percentage: 18 },
    { location: 'Sylhet', customers: 280, percentage: 12 },
    { location: 'Rajshahi', customers: 235, percentage: 10 },
    { location: 'Others', customers: 425, percentage: 18 },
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
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-display">Customer Analytics</h1>
              <p className="text-muted-foreground">Customer insights and growth metrics</p>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard
              title="Active Customers"
              value="2,340"
              change={5.2}
              icon={<Users className="w-6 h-6" />}
            />
            <StatCard
              title="New This Month"
              value={156}
              change={12.8}
              icon={<UserPlus className="w-6 h-6" />}
            />
            <StatCard
              title="Avg. Orders/Customer"
              value="4.2"
              change={3.5}
              icon={<ShoppingBag className="w-6 h-6" />}
            />
            <StatCard
              title="Customer Rating"
              value="4.7"
              change={0.2}
              icon={<Star className="w-6 h-6" />}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Customer Growth */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold font-display mb-4">Customer Growth</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={customerGrowth}>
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
                    <Line 
                      type="monotone" 
                      dataKey="customers" 
                      stroke="hsl(190 100% 50%)" 
                      strokeWidth={3}
                      dot={{ fill: 'hsl(190 100% 50%)', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* Customer Segments */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold font-display mb-4">Customer Segments</h3>
              <div className="h-48 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={customerSegments}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {customerSegments.map((entry, index) => (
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
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {customerSegments.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}: {item.value}%</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Customers */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold font-display mb-4">Top Customers</h3>
              <div className="space-y-3">
                {topCustomers.map((customer, idx) => (
                  <div key={customer.name} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold">
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <p className="font-medium">{customer.name}</p>
                      <p className="text-xs text-muted-foreground">{customer.orders} orders</p>
                    </div>
                    <p className="font-bold text-primary">৳{customer.spent.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Location Distribution */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold font-display mb-4">Customers by Location</h3>
              <div className="space-y-4">
                {locationData.map((loc) => (
                  <div key={loc.location} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{loc.location}</span>
                      <span className="text-muted-foreground">{loc.customers} ({loc.percentage}%)</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        style={{ width: `${loc.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomersPage;
