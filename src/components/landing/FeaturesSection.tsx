import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
  LayoutDashboard, 
  TrendingUp, 
  LineChart, 
  DollarSign, 
  Package, 
  Share2, 
  Bot, 
  Plug, 
  MapPin, 
  Users 
} from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';

const featureIcons = {
  dashboard: LayoutDashboard,
  market: TrendingUp,
  demand: LineChart,
  price: DollarSign,
  inventory: Package,
  social: Share2,
  copilot: Bot,
  integrations: Plug,
  localInsights: MapPin,
  competitor: Users,
};

const featureColors = {
  dashboard: 'text-cyan',
  market: 'text-pink',
  demand: 'text-purple',
  price: 'text-success',
  inventory: 'text-warning',
  social: 'text-accent',
  copilot: 'text-primary',
  integrations: 'text-secondary',
  localInsights: 'text-cyan',
  competitor: 'text-pink',
};

export function FeaturesSection() {
  const { t } = useTranslation();

  const features = [
    { key: 'dashboard', icon: featureIcons.dashboard, color: featureColors.dashboard },
    { key: 'market', icon: featureIcons.market, color: featureColors.market },
    { key: 'demand', icon: featureIcons.demand, color: featureColors.demand },
    { key: 'price', icon: featureIcons.price, color: featureColors.price },
    { key: 'inventory', icon: featureIcons.inventory, color: featureColors.inventory },
    { key: 'social', icon: featureIcons.social, color: featureColors.social },
    { key: 'copilot', icon: featureIcons.copilot, color: featureColors.copilot },
    { key: 'integrations', icon: featureIcons.integrations, color: featureColors.integrations },
    { key: 'localInsights', icon: featureIcons.localInsights, color: featureColors.localInsights },
    { key: 'competitor', icon: featureIcons.competitor, color: featureColors.competitor },
  ];

  return (
    <section id="features" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            {t('features.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('features.subtitle')}
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <GlassCard
                key={feature.key}
                hover
                className="p-6 group cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${feature.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold font-display mb-2">
                  {t(`features.${feature.key}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`features.${feature.key}.description`)}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
