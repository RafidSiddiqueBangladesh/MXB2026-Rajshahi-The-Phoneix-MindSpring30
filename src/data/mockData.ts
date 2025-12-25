// Mock data for the MindSpring30 dashboard

export const mockMetrics = {
  revenue: { value: '10.08L', change: 15.3, prefix: '৳' },
  profit: { value: '4.23L', change: 8.7, prefix: '৳' },
  products: { value: 720, change: 12.5 },
  customers: { value: 2340, change: 5.2 },
};

export const mockTrendingProducts = [
  { rank: 1, name: 'Winter Jacket', nameBn: 'শীতের জ্যাকেট', growth: 45, mentions: 1250, roi: 32 },
  { rank: 2, name: 'Smart Watch', nameBn: 'স্মার্ট ওয়াচ', growth: 38, mentions: 980, roi: 28 },
  { rank: 3, name: 'Jamdani Saree', nameBn: 'জামদানি শাড়ি', growth: 35, mentions: 850, roi: 45 },
  { rank: 4, name: 'LED TV', nameBn: 'এলইডি টিভি', growth: 28, mentions: 720, roi: 22 },
  { rank: 5, name: 'Power Bank', nameBn: 'পাওয়ার ব্যাংক', growth: 25, mentions: 650, roi: 18 },
];

export const mockAlerts = [
  { type: 'warning', message: 'Low stock: Winter Jacket (15 remaining)', messageBn: 'কম স্টক: শীতের জ্যাকেট (১৫টি বাকি)' },
  { type: 'danger', message: 'Out of stock: Smart Watch Black', messageBn: 'স্টক শেষ: স্মার্ট ওয়াচ কালো' },
  { type: 'info', message: 'Price drop detected: LED TV on Daraz', messageBn: 'মূল্য হ্রাস: দারাজে এলইডি টিভি' },
];

export const mockChartData = {
  revenue: [
    { month: 'Jul', value: 650000 },
    { month: 'Aug', value: 720000 },
    { month: 'Sep', value: 680000 },
    { month: 'Oct', value: 850000 },
    { month: 'Nov', value: 920000 },
    { month: 'Dec', value: 1008000 },
  ],
  profit: [
    { month: 'Jul', value: 250000 },
    { month: 'Aug', value: 290000 },
    { month: 'Sep', value: 270000 },
    { month: 'Oct', value: 350000 },
    { month: 'Nov', value: 380000 },
    { month: 'Dec', value: 423000 },
  ],
};

export const mockDistricts = [
  { name: 'Dhaka', nameBn: 'ঢাকা', gdp: 120000, developmentIndex: 92, population: 21000000 },
  { name: 'Chittagong', nameBn: 'চট্টগ্রাম', gdp: 85000, developmentIndex: 85, population: 8500000 },
  { name: 'Rajshahi', nameBn: 'রাজশাহী', gdp: 45000, developmentIndex: 78, population: 2500000 },
  { name: 'Khulna', nameBn: 'খুলনা', gdp: 42000, developmentIndex: 76, population: 2300000 },
  { name: 'Sylhet', nameBn: 'সিলেট', gdp: 38000, developmentIndex: 75, population: 3100000 },
  { name: 'Rangpur', nameBn: 'রংপুর', gdp: 32000, developmentIndex: 72, population: 2800000 },
  { name: 'Barisal', nameBn: 'বরিশাল', gdp: 28000, developmentIndex: 70, population: 2300000 },
  { name: 'Mymensingh', nameBn: 'ময়মনসিংহ', gdp: 25000, developmentIndex: 68, population: 5200000 },
];

export const mockGovProjects = [
  { name: "Cox's Bazar Port", nameBn: 'কক্সবাজার বন্দর', budget: 5000, status: 'ongoing', completion: 45 },
  { name: 'Dhaka Metro Rail', nameBn: 'ঢাকা মেট্রো রেল', budget: 3500, status: 'ongoing', completion: 75 },
  { name: 'Bagura Highway', nameBn: 'বগুড়া মহাসড়ক', budget: 1200, status: 'planned', completion: 10 },
  { name: 'Padma Bridge Rail', nameBn: 'পদ্মা সেতু রেল', budget: 4200, status: 'ongoing', completion: 60 },
];

export const mockDemandForecast = {
  nextMonth: { units: 850, confidence: 87, revenue: '11.9L', growth: 18 },
  seasonal: 'Peak - Winter season',
  seasonalBn: 'শীর্ষ - শীতকাল',
  categories: [
    { name: 'Winter Wear', nameBn: 'শীতের পোশাক', demand: 85 },
    { name: 'Electronics', nameBn: 'ইলেকট্রনিক্স', demand: 72 },
    { name: 'Home Decor', nameBn: 'গৃহসজ্জা', demand: 65 },
    { name: 'Fashion', nameBn: 'ফ্যাশন', demand: 58 },
  ],
};

export const mockPriceComparison = [
  { product: 'Winter Jacket', daraz: 2500, amazon: 3200, facebook: 2300, alibaba: 1800 },
  { product: 'Smart Watch', daraz: 4500, amazon: 5500, facebook: 4200, alibaba: 3800 },
  { product: 'LED TV 32"', daraz: 18000, amazon: 22000, facebook: 17500, alibaba: 15000 },
  { product: 'Power Bank', daraz: 1200, amazon: 1500, facebook: 1100, alibaba: 900 },
];

export const mockInventory = [
  { id: 1, name: 'Winter Jacket', stock: 15, reorderPoint: 20, status: 'low', price: 2500 },
  { id: 2, name: 'Smart Watch', stock: 0, reorderPoint: 10, status: 'out', price: 4500 },
  { id: 3, name: 'Jamdani Saree', stock: 45, reorderPoint: 25, status: 'ok', price: 8500 },
  { id: 4, name: 'LED TV 32"', stock: 28, reorderPoint: 15, status: 'ok', price: 18000 },
  { id: 5, name: 'Power Bank', stock: 120, reorderPoint: 50, status: 'overstock', price: 1200 },
];

export const mockScrapedData = [
  { 
    platform: 'Facebook', 
    product: 'Jamdani Saree', 
    price: 7500, 
    seller: 'BD Fashions', 
    date: '2024-12-20',
    image: 'https://placehold.co/100x100/1a1a2e/00d4ff?text=JS',
  },
  { 
    platform: 'Daraz', 
    product: 'Smart Watch Pro', 
    price: 4299, 
    seller: 'Tech World BD', 
    date: '2024-12-19',
    image: 'https://placehold.co/100x100/1a1a2e/ff6b9d?text=SW',
  },
  { 
    platform: 'Amazon', 
    product: 'Winter Jacket Men', 
    price: 3150, 
    seller: 'Winter Store', 
    date: '2024-12-18',
    image: 'https://placehold.co/100x100/1a1a2e/a855f7?text=WJ',
  },
];

export const mockLocalProducts = {
  tangail: ['Tangail Saree', 'Chom Chom'],
  bogura: ['Doi (Yogurt)', 'Nakshi Kantha'],
  rajshahi: ['Silk', 'Mango'],
  dinajpur: ['Lychee', 'Rice'],
  jamalpur: ['Nakshi Kantha', 'Pottery'],
  sylhet: ['Tea', 'Orange'],
  khulna: ['Shrimp', 'Golda Chingri'],
  chittagong: ['Dry Fish', 'Mezban Beef'],
};

export const mockCompetitors = [
  { 
    id: 1, 
    name: 'Fashion BD', 
    facebook: { followers: 125000, growth: 5.2 }, 
    youtube: { subscribers: 45000, views: 2500000 },
    sentiment: { positive: 78, negative: 22 },
  },
  { 
    id: 2, 
    name: 'Tech Store BD', 
    facebook: { followers: 89000, growth: 8.1 }, 
    youtube: { subscribers: 28000, views: 1200000 },
    sentiment: { positive: 82, negative: 18 },
  },
  { 
    id: 3, 
    name: 'BD Electronics', 
    facebook: { followers: 156000, growth: 3.5 }, 
    youtube: { subscribers: 62000, views: 4100000 },
    sentiment: { positive: 65, negative: 35 },
  },
];

export const mockChatMessages = [
  { role: 'assistant', content: 'Hello! I\'m your ROI Copilot. How can I help you today? Ask me anything in Bangla or English!' },
];

export const mockIntegrations = [
  { name: 'Facebook Page', status: 'connected', icon: 'facebook' },
  { name: 'Facebook Ads', status: 'connected', icon: 'facebook' },
  { name: 'YouTube Analytics', status: 'disconnected', icon: 'youtube' },
  { name: 'Google Analytics', status: 'connected', icon: 'google' },
  { name: 'Google Ads', status: 'disconnected', icon: 'google' },
];
