import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/Navbar';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardTab } from '@/components/dashboard/DashboardTab';
import { MarketTab } from '@/components/dashboard/MarketTab';
import { DemandTab } from '@/components/dashboard/DemandTab';
import { PriceTab } from '@/components/dashboard/PriceTab';
import { InventoryTab } from '@/components/dashboard/InventoryTab';
import { CopilotTab } from '@/components/dashboard/OtherTabs';
import { IntegrationsTab } from '@/components/dashboard/IntegrationsTab';
import { LocalInsightsTab } from '@/components/dashboard/LocalInsightsTab';
import { SocialBuzzTab } from '@/components/dashboard/SocialBuzzTab';
import { CompetitorAnalysisTab } from '@/components/dashboard/CompetitorAnalysisTab';
import { LayoutDashboard, TrendingUp, LineChart, DollarSign, Package, Share2, Bot, Plug, MapPin, Users, Shield } from 'lucide-react';

const Dashboard = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedLocalDistrict, setSelectedLocalDistrict] = useState<string | undefined>(undefined);

  const isAdmin = user?.role === 'admin' || user?.role === 'root_admin';

  const handleNavigateToLocalInsights = (district: string) => {
    setSelectedLocalDistrict(district);
    setActiveTab('local');
  };

  const tabs = [
    { id: 'dashboard', icon: LayoutDashboard, label: t('dashboard.tabs.dashboard') },
    { id: 'market', icon: TrendingUp, label: t('dashboard.tabs.market') },
    { id: 'demand', icon: LineChart, label: t('dashboard.tabs.demand') },
    { id: 'price', icon: DollarSign, label: t('dashboard.tabs.price') },
    { id: 'inventory', icon: Package, label: t('dashboard.tabs.inventory') },
    { id: 'social', icon: Share2, label: t('dashboard.tabs.social') },
    { id: 'copilot', icon: Bot, label: t('dashboard.tabs.copilot') },
    { id: 'integrations', icon: Plug, label: t('dashboard.tabs.integrations') },
    { id: 'local', icon: MapPin, label: t('dashboard.tabs.local') },
    { id: 'competitor', icon: Users, label: t('dashboard.tabs.competitor') },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-8 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h1 className="text-2xl md:text-3xl font-bold font-display">
              {t('dashboard.welcome')} 👋
            </h1>
            {isAdmin && (
              <Button 
                variant="outline" 
                onClick={() => navigate('/admin/users')}
                className="gap-2"
              >
                <Shield className="w-4 h-4" />
                {language === 'bn' ? 'ব্যবহারকারী ব্যবস্থাপনা' : 'User Management'}
              </Button>
            )}
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="overflow-x-auto pb-2 mb-6">
              <TabsList className="inline-flex h-auto p-1 bg-muted/30 gap-1 min-w-max">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="tab-trigger flex items-center gap-2 data-[state=active]:bg-primary/10"
                  >
                    <tab.icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <TabsContent value="dashboard"><DashboardTab /></TabsContent>
            <TabsContent value="market"><MarketTab onNavigateToLocalInsights={handleNavigateToLocalInsights} /></TabsContent>
            <TabsContent value="demand"><DemandTab /></TabsContent>
            <TabsContent value="price"><PriceTab /></TabsContent>
            <TabsContent value="inventory"><InventoryTab /></TabsContent>
            <TabsContent value="social"><SocialBuzzTab /></TabsContent>
            <TabsContent value="copilot"><CopilotTab /></TabsContent>
            <TabsContent value="integrations"><IntegrationsTab /></TabsContent>
            <TabsContent value="local"><LocalInsightsTab initialDistrict={selectedLocalDistrict} /></TabsContent>
            <TabsContent value="competitor"><CompetitorAnalysisTab /></TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
