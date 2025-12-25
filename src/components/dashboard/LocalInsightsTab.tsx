import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { GlassCard } from '@/components/ui/GlassCard';
import { useMarketData } from '@/hooks/useMarketData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Users, TrendingUp, ShoppingBag, Building2, Utensils } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface LocalInsightsTabProps {
  initialDistrict?: string;
}

// Extended district data with famous foods and coordinates
const districtData: Record<string, {
  nameBn: string;
  famousFoods: string[];
  famousFoodsBn: string[];
  famousProducts: string[];
  famousProductsBn: string[];
  population: number;
  marketSize: number;
  lat: number;
  lng: number;
  specialties: { name: string; nameBn: string; value: number }[];
}> = {
  'Dhaka': {
    nameBn: 'ঢাকা',
    famousFoods: ['Biriyani', 'Kacchi', 'Fuchka', 'Jilapi', 'Halim'],
    famousFoodsBn: ['বিরিয়ানি', 'কাচ্চি', 'ফুচকা', 'জিলাপি', 'হালিম'],
    famousProducts: ['Jamdani', 'Garments', 'Electronics'],
    famousProductsBn: ['জামদানি', 'গার্মেন্টস', 'ইলেকট্রনিক্স'],
    population: 21000000,
    marketSize: 120000000000,
    lat: 23.8103,
    lng: 90.4125,
    specialties: [
      { name: 'Food', nameBn: 'খাবার', value: 95 },
      { name: 'Fashion', nameBn: 'ফ্যাশন', value: 90 },
      { name: 'Tech', nameBn: 'প্রযুক্তি', value: 85 },
      { name: 'Real Estate', nameBn: 'রিয়েল এস্টেট', value: 88 },
      { name: 'Services', nameBn: 'সেবা', value: 92 },
    ],
  },
  'Chittagong': {
    nameBn: 'চট্টগ্রাম',
    famousFoods: ['Mezban Beef', 'Shutki', 'Seafood', 'Paratha', 'Mohon Bhog'],
    famousFoodsBn: ['মেজবানি গরু', 'শুঁটকি', 'সীফুড', 'পরোটা', 'মোহনভোগ'],
    famousProducts: ['Dry Fish', 'Shrimp', 'Salt', 'Ship Breaking'],
    famousProductsBn: ['শুঁটকি', 'চিংড়ি', 'লবণ', 'শিপ ব্রেকিং'],
    population: 8500000,
    marketSize: 85000000000,
    lat: 22.3569,
    lng: 91.7832,
    specialties: [
      { name: 'Port Trade', nameBn: 'বন্দর বাণিজ্য', value: 98 },
      { name: 'Tourism', nameBn: 'পর্যটন', value: 85 },
      { name: 'Seafood', nameBn: 'সীফুড', value: 92 },
      { name: 'Industry', nameBn: 'শিল্প', value: 88 },
      { name: 'Services', nameBn: 'সেবা', value: 80 },
    ],
  },
  'Sylhet': {
    nameBn: 'সিলেট',
    famousFoods: ['Shatkora Beef', 'Pitha', 'Tea', '7 Layer Tea', 'Sattu'],
    famousFoodsBn: ['সাতকড়া গরু', 'পিঠা', 'চা', 'সাত রঙ চা', 'সাত্তু'],
    famousProducts: ['Tea', 'Orange', 'Natural Gas', 'Handicrafts'],
    famousProductsBn: ['চা', 'কমলা', 'প্রাকৃতিক গ্যাস', 'হস্তশিল্প'],
    population: 3100000,
    marketSize: 38000000000,
    lat: 24.8949,
    lng: 91.8687,
    specialties: [
      { name: 'Tea', nameBn: 'চা', value: 98 },
      { name: 'Remittance', nameBn: 'রেমিট্যান্স', value: 95 },
      { name: 'Tourism', nameBn: 'পর্যটন', value: 85 },
      { name: 'Agriculture', nameBn: 'কৃষি', value: 78 },
      { name: 'Natural Gas', nameBn: 'গ্যাস', value: 90 },
    ],
  },
  'Rajshahi': {
    nameBn: 'রাজশাহী',
    famousFoods: ['Mango', 'Kalai Roti', 'Luchi', 'Chhana', 'Dudh Puli'],
    famousFoodsBn: ['আম', 'কলাই রুটি', 'লুচি', 'ছানা', 'দুধ পুলি'],
    famousProducts: ['Silk', 'Mango', 'Rice', 'Jute'],
    famousProductsBn: ['সিল্ক', 'আম', 'ধান', 'পাট'],
    population: 2500000,
    marketSize: 45000000000,
    lat: 24.3745,
    lng: 88.6042,
    specialties: [
      { name: 'Silk', nameBn: 'সিল্ক', value: 95 },
      { name: 'Mango', nameBn: 'আম', value: 98 },
      { name: 'Education', nameBn: 'শিক্ষা', value: 88 },
      { name: 'Agriculture', nameBn: 'কৃষি', value: 90 },
      { name: 'Handicrafts', nameBn: 'হস্তশিল্প', value: 82 },
    ],
  },
  'Khulna': {
    nameBn: 'খুলনা',
    famousFoods: ['Golda Chingri', 'Bagda Chingri', 'Koral Fish', 'Chui Jhal', 'Pitha'],
    famousFoodsBn: ['গলদা চিংড়ি', 'বাগদা চিংড়ি', 'কোরাল মাছ', 'চুই ঝাল', 'পিঠা'],
    famousProducts: ['Shrimp', 'Jute', 'Rice', 'Khulna Cloth'],
    famousProductsBn: ['চিংড়ি', 'পাট', 'ধান', 'খুলনা কাপড়'],
    population: 2300000,
    marketSize: 42000000000,
    lat: 22.8456,
    lng: 89.5403,
    specialties: [
      { name: 'Shrimp', nameBn: 'চিংড়ি', value: 98 },
      { name: 'Sundarbans', nameBn: 'সুন্দরবন', value: 95 },
      { name: 'Jute', nameBn: 'পাট', value: 88 },
      { name: 'Industry', nameBn: 'শিল্প', value: 78 },
      { name: 'Fisheries', nameBn: 'মৎস্য', value: 92 },
    ],
  },
  'Bogura': {
    nameBn: 'বগুড়া',
    famousFoods: ['Doi (Yogurt)', 'Chomchom', 'Curd', 'Roshmalai', 'Shandesh'],
    famousFoodsBn: ['দই', 'চমচম', 'মিষ্টি দই', 'রসমালাই', 'সন্দেশ'],
    famousProducts: ['Yogurt', 'Sweet', 'Rice', 'Nakshi Kantha'],
    famousProductsBn: ['দই', 'মিষ্টি', 'ধান', 'নকশি কাঁথা'],
    population: 3400000,
    marketSize: 35000000000,
    lat: 24.8510,
    lng: 89.3697,
    specialties: [
      { name: 'Dairy', nameBn: 'দুগ্ধ', value: 98 },
      { name: 'Sweets', nameBn: 'মিষ্টি', value: 95 },
      { name: 'Agriculture', nameBn: 'কৃষি', value: 88 },
      { name: 'Handicrafts', nameBn: 'হস্তশিল্প', value: 75 },
      { name: 'Trade', nameBn: 'বাণিজ্য', value: 80 },
    ],
  },
  'Tangail': {
    nameBn: 'টাঙ্গাইল',
    famousFoods: ['Chomchom', 'Tangail Saree', 'Pitha', 'Roshmalai'],
    famousFoodsBn: ['চমচম', 'টাঙ্গাইল শাড়ি', 'পিঠা', 'রসমালাই'],
    famousProducts: ['Tangail Saree', 'Chomchom', 'Handloom', 'Jackfruit'],
    famousProductsBn: ['টাঙ্গাইল শাড়ি', 'চমচম', 'তাঁত', 'কাঁঠাল'],
    population: 3600000,
    marketSize: 32000000000,
    lat: 24.2513,
    lng: 89.9167,
    specialties: [
      { name: 'Textile', nameBn: 'বস্ত্র', value: 98 },
      { name: 'Sweets', nameBn: 'মিষ্টি', value: 92 },
      { name: 'Handloom', nameBn: 'তাঁত', value: 95 },
      { name: 'Agriculture', nameBn: 'কৃষি', value: 85 },
      { name: 'Tourism', nameBn: 'পর্যটন', value: 72 },
    ],
  },
  'Dinajpur': {
    nameBn: 'দিনাজপুর',
    famousFoods: ['Lychee', 'Katari Bhog Rice', 'Chhana Poda', 'Pitha'],
    famousFoodsBn: ['লিচু', 'কাটারি ভোগ চাল', 'ছানা পোড়া', 'পিঠা'],
    famousProducts: ['Lychee', 'Rice', 'Mango', 'Potato'],
    famousProductsBn: ['লিচু', 'ধান', 'আম', 'আলু'],
    population: 3000000,
    marketSize: 28000000000,
    lat: 25.6279,
    lng: 88.6332,
    specialties: [
      { name: 'Lychee', nameBn: 'লিচু', value: 98 },
      { name: 'Rice', nameBn: 'ধান', value: 92 },
      { name: 'Potato', nameBn: 'আলু', value: 88 },
      { name: 'Mango', nameBn: 'আম', value: 85 },
      { name: 'Agriculture', nameBn: 'কৃষি', value: 90 },
    ],
  },
};

const COLORS = ['#00d4ff', '#ff6b9d', '#a855f7', '#22c55e', '#f59e0b', '#ef4444'];

export function LocalInsightsTab({ initialDistrict }: LocalInsightsTabProps = {}) {
  const { language } = useLanguage();
  const { marketData } = useMarketData();
  const [selectedDistrict, setSelectedDistrict] = useState(initialDistrict || 'Dhaka');
  const districts = Object.keys(districtData);

  // Update when initialDistrict changes
  useEffect(() => {
    if (initialDistrict && districtData[initialDistrict]) {
      setSelectedDistrict(initialDistrict);
    }
  }, [initialDistrict]);

  const currentDistrict = districtData[selectedDistrict];

  const marketShareData = [
    { name: language === 'bn' ? 'FMCG' : 'FMCG', value: 35 },
    { name: language === 'bn' ? 'ফ্যাশন' : 'Fashion', value: 25 },
    { name: language === 'bn' ? 'ইলেকট্রনিক্স' : 'Electronics', value: 20 },
    { name: language === 'bn' ? 'খাদ্য' : 'Food', value: 12 },
    { name: language === 'bn' ? 'অন্যান্য' : 'Others', value: 8 },
  ];

  const economicData = districts.slice(0, 8).map(d => ({
    name: language === 'bn' ? districtData[d].nameBn : d,
    marketSize: districtData[d].marketSize / 1000000000,
    population: districtData[d].population / 1000000,
  }));

  return (
    <div className="space-y-6">
      {/* District Selector */}
      <GlassCard className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold font-display gradient-text">
              {language === 'bn' ? 'স্থানীয় বাজার বিশ্লেষণ' : 'Local Market Insights'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {language === 'bn' ? 'জেলা নির্বাচন করে বিস্তারিত তথ্য দেখুন' : 'Select a district to see detailed information'}
            </p>
          </div>
          <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
            <SelectTrigger className="w-48 bg-muted/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {districts.map(d => (
                <SelectItem key={d} value={d}>
                  {language === 'bn' ? districtData[d].nameBn : d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </GlassCard>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <GlassCard className="p-4 text-center">
          <MapPin className="w-6 h-6 mx-auto mb-2 text-primary" />
          <p className="text-2xl font-bold gradient-text">
            {language === 'bn' ? currentDistrict.nameBn : selectedDistrict}
          </p>
          <p className="text-xs text-muted-foreground">{language === 'bn' ? 'নির্বাচিত জেলা' : 'Selected District'}</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <Users className="w-6 h-6 mx-auto mb-2 text-success" />
          <p className="text-2xl font-bold text-success">{(currentDistrict.population / 1000000).toFixed(1)}M</p>
          <p className="text-xs text-muted-foreground">{language === 'bn' ? 'জনসংখ্যা' : 'Population'}</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <TrendingUp className="w-6 h-6 mx-auto mb-2 text-primary" />
          <p className="text-2xl font-bold gradient-text">৳{(currentDistrict.marketSize / 1000000000).toFixed(0)}B</p>
          <p className="text-xs text-muted-foreground">{language === 'bn' ? 'বাজার আকার' : 'Market Size'}</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <Building2 className="w-6 h-6 mx-auto mb-2 text-warning" />
          <p className="text-2xl font-bold text-warning">{currentDistrict.specialties.length}</p>
          <p className="text-xs text-muted-foreground">{language === 'bn' ? 'বিশেষত্ব' : 'Specialties'}</p>
        </GlassCard>
      </div>

      {/* Map and Famous Foods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Static Map */}
        <GlassCard className="p-6">
          <h4 className="font-semibold mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            {language === 'bn' ? 'মানচিত্র' : 'Location Map'}
          </h4>
          <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-64 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/30 flex items-center justify-center mx-auto mb-2 animate-pulse">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <p className="text-lg font-bold gradient-text">
                  {language === 'bn' ? currentDistrict.nameBn : selectedDistrict}
                </p>
                <p className="text-xs text-muted-foreground">
                  {currentDistrict.lat.toFixed(4)}°N, {currentDistrict.lng.toFixed(4)}°E
                </p>
              </div>
            </div>
            {/* Decorative map grid */}
            <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
        </GlassCard>

        {/* Famous Foods */}
        <GlassCard className="p-6">
          <h4 className="font-semibold mb-4 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-warning" />
            {language === 'bn' ? 'বিখ্যাত খাবার' : 'Famous Foods'}
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {currentDistrict.famousFoods.map((food, i) => (
              <div key={i} className="p-3 bg-gradient-to-br from-warning/10 to-orange-500/10 rounded-lg border border-warning/20">
                <p className="font-medium">
                  {language === 'bn' ? currentDistrict.famousFoodsBn[i] : food}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Famous Products */}
      <GlassCard className="p-6">
        <h4 className="font-semibold mb-4 flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-success" />
          {language === 'bn' ? 'বিখ্যাত পণ্য' : 'Famous Products'}
        </h4>
        <div className="flex flex-wrap gap-2">
          {currentDistrict.famousProducts.map((product, i) => (
            <span key={i} className="px-4 py-2 bg-gradient-to-r from-success/20 to-emerald-500/20 rounded-full text-sm font-medium border border-success/20">
              {language === 'bn' ? currentDistrict.famousProductsBn[i] : product}
            </span>
          ))}
        </div>
      </GlassCard>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart - Specialties */}
        <GlassCard className="p-6">
          <h4 className="font-semibold mb-4">{language === 'bn' ? 'বিশেষত্ব বিশ্লেষণ' : 'Specialties Analysis'}</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={currentDistrict.specialties}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis 
                  dataKey={language === 'bn' ? 'nameBn' : 'name'} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar
                  name={language === 'bn' ? 'স্কোর' : 'Score'}
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Pie Chart - Market Share */}
        <GlassCard className="p-6">
          <h4 className="font-semibold mb-4">{language === 'bn' ? 'বাজার শেয়ার' : 'Market Share'}</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={marketShareData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {marketShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Economic Comparison */}
      <GlassCard className="p-6">
        <h4 className="font-semibold mb-4">{language === 'bn' ? 'অর্থনৈতিক তুলনা' : 'Economic Comparison'}</h4>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={economicData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 11 }} />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
              <Legend />
              <Bar dataKey="marketSize" name={language === 'bn' ? 'বাজার (বিলিয়ন)' : 'Market (B)'} fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="population" name={language === 'bn' ? 'জনসংখ্যা (মিলিয়ন)' : 'Population (M)'} fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
}
