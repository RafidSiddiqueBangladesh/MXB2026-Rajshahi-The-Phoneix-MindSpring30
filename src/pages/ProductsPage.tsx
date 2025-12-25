import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, ShoppingCart, TrendingUp, AlertTriangle } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { GlassCard, StatCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { mockInventory, mockTrendingProducts } from '@/data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

const ProductsPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const productPerformance = mockTrendingProducts.map((p) => ({
    name: p.name,
    sales: Math.floor(Math.random() * 200) + 50,
    revenue: Math.floor(Math.random() * 500000) + 100000,
  }));

  const categoryStats = [
    { category: 'Fashion', products: 245, sales: 1250 },
    { category: 'Electronics', products: 180, sales: 890 },
    { category: 'Home & Living', products: 165, sales: 720 },
    { category: 'Beauty', products: 130, sales: 540 },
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
            <div className="p-3 rounded-lg bg-warning/10">
              <Package className="w-8 h-8 text-warning" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-display">Products Overview</h1>
              <p className="text-muted-foreground">Product performance and inventory insights</p>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard
              title="Total Products"
              value={720}
              change={12.5}
              icon={<Package className="w-6 h-6" />}
            />
            <StatCard
              title="Products Sold"
              value="3,400"
              change={18.2}
              icon={<ShoppingCart className="w-6 h-6" />}
            />
            <StatCard
              title="Top Performer"
              value="Jacket"
              icon={<TrendingUp className="w-6 h-6" />}
            />
            <StatCard
              title="Low Stock Items"
              value={5}
              change={-2}
              icon={<AlertTriangle className="w-6 h-6" />}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Product Sales Chart */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold font-display mb-4">Top Product Sales</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={productPerformance} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 47% 18%)" />
                    <XAxis type="number" stroke="hsl(215 20% 65%)" />
                    <YAxis dataKey="name" type="category" stroke="hsl(215 20% 65%)" width={100} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(222 47% 10%)', 
                        border: '1px solid hsl(222 47% 18%)',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="sales" fill="hsl(45 90% 55%)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* Category Stats */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold font-display mb-4">Products by Category</h3>
              <div className="space-y-4">
                {categoryStats.map((cat) => (
                  <div key={cat.category} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div>
                      <p className="font-medium">{cat.category}</p>
                      <p className="text-sm text-muted-foreground">{cat.products} products</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{cat.sales}</p>
                      <p className="text-xs text-muted-foreground">units sold</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Inventory Status */}
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold font-display mb-4">Inventory Status</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Product</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Stock</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Reorder Point</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Price</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockInventory.map((item) => (
                    <tr key={item.id} className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium">{item.name}</td>
                      <td className="py-3 px-4">{item.stock}</td>
                      <td className="py-3 px-4 text-muted-foreground">{item.reorderPoint}</td>
                      <td className="py-3 px-4">৳{item.price.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <span className={cn(
                          'px-2 py-1 rounded-full text-xs font-medium',
                          item.status === 'ok' && 'bg-green-500/20 text-green-400',
                          item.status === 'low' && 'bg-warning/20 text-warning',
                          item.status === 'out' && 'bg-destructive/20 text-destructive',
                          item.status === 'overstock' && 'bg-primary/20 text-primary'
                        )}>
                          {item.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      </main>
    </div>
  );
};

export default ProductsPage;
