import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/GlassCard';
import { cn } from '@/lib/utils';

export function PricingSection() {
  const { t } = useTranslation();
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      key: 'basic',
      popular: false,
    },
    {
      key: 'pro',
      popular: true,
    },
    {
      key: 'enterprise',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            {t('pricing.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            {t('pricing.subtitle')}
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 p-1 rounded-full glass-card">
            <button
              onClick={() => setIsYearly(false)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all',
                !isYearly ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
              )}
            >
              {t('pricing.monthly')}
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all',
                isYearly ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
              )}
            >
              {t('pricing.yearly')}
              <span className="ml-2 text-xs text-success">-20%</span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <GlassCard
              key={plan.key}
              hover
              glow={plan.popular ? 'cyan' : 'none'}
              gradient={plan.popular}
              className={cn(
                'p-8 relative overflow-visible',
                plan.popular && 'scale-105 md:scale-110'
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-primary text-primary-foreground text-xs font-semibold">
                  {t('pricing.popular')}
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold font-display mb-2">
                  {t(`pricing.${plan.key}.name`)}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t(`pricing.${plan.key}.description`)}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold font-display gradient-text">
                    {t(`pricing.${plan.key}.price`)}
                  </span>
                  {plan.key !== 'enterprise' && (
                    <span className="text-muted-foreground">/{t('pricing.monthly').toLowerCase()}</span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {(t(`pricing.${plan.key}.features`, { returnObjects: true }) as string[]).map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-success flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={cn(
                  'w-full',
                  plan.popular
                    ? 'bg-gradient-primary text-primary-foreground'
                    : 'bg-muted hover:bg-muted/80'
                )}
              >
                {t('pricing.cta')}
              </Button>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
