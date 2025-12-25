# MindSpring30 - AI-Powered Business Intelligence Platform for Bangladesh

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-blue" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.0-blue" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-5.0-purple" alt="Vite">
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-cyan" alt="TailwindCSS">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License">
</p>

## 📋 Project Summary

**MindSpring30** is a comprehensive AI-powered business intelligence and market analytics platform specifically designed for entrepreneurs and businesses operating in Bangladesh. The platform leverages **Retrieval-Augmented Generation (RAG)** AI models to provide real-time market insights, demand forecasting, price optimization, and competitor analysis.

### Key Highlights

- 🤖 **RAG-Powered AI Copilot**: Our AI system uses Retrieval-Augmented Generation to combine real-time data retrieval with advanced language models, providing accurate insights about Bangladesh markets, global economic trends, and entrepreneur-specific business intelligence.
- 📊 **64 District Coverage**: Complete database of all Bangladesh districts with economic indicators, famous products, and market opportunities.
- 🌐 **Multi-Platform Integration**: Connects with Daraz, Amazon, Facebook, Instagram, and local e-commerce platforms.
- 📈 **Real-Time Analytics**: Live data scraping, sentiment analysis, and trend detection.

---

## 🚀 Setup and Run Instructions

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/mindspring30.git

# Navigate to project directory
cd mindspring30

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack and Dependencies

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI Framework |
| TypeScript | 5.0+ | Type Safety |
| Vite | 5.0+ | Build Tool |
| TailwindCSS | 3.4+ | Styling |
| Framer Motion | 12.x | Animations |
| Recharts | 2.15+ | Data Visualization |
| React Router | 6.30+ | Navigation |
| React Query | 5.83+ | Data Fetching |
| i18next | 25.x | Internationalization (EN/BN) |

### Backend & Database

| Technology | Purpose |
|------------|---------|
| Supabase | PostgreSQL Database, Authentication, Edge Functions |
| Deno | Edge Function Runtime |

### AI & Machine Learning

| Component | Technology | Description |
|-----------|------------|-------------|
| AI Copilot | Google Gemini 2.5 Flash | RAG-based conversational AI |
| OCR | Gemini Vision API | Inventory image recognition |
| Web Scraping | Firecrawl API | Product data extraction |

### Automation

| Tool | Purpose |
|------|---------|
| n8n | Facebook Page automation, workflow orchestration |

### Data Sources

| Source | Data Type |
|--------|-----------|
| Bangladesh Government Portals | GDP, Population, Infrastructure Projects |
| World Bank API | Global Economic Indicators |
| Asian Development Bank (ADB) | Regional Development Data |
| Kaggle Datasets | Historical Sales, Market Trends |
| Bangladesh Bureau of Statistics | Census, Economic Surveys |
| Open Data Platforms | Product Pricing, Consumer Behavior |

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React + Vite)                  │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────────┐ │
│  │Dashboard │  │ Market   │  │ Demand   │  │ Price Optimizer  │ │
│  │   Tab    │  │ Analysis │  │ Forecast │  │                  │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────────────┘ │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────────┐ │
│  │Inventory │  │ Social   │  │   AI     │  │   Integrations   │ │
│  │Management│  │  Buzz    │  │ Copilot  │  │      Hub         │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────────────┘ │
│  ┌──────────┐  ┌──────────────────────────────────────────────┐ │
│  │Local BD  │  │          Competitor Analysis                 │ │
│  │ Insights │  │                                              │ │
│  └──────────┘  └──────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Supabase Edge Functions)            │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐ │
│  │  AI Copilot  │  │  Inventory   │  │   Firecrawl Scraper    │ │
│  │   (RAG AI)   │  │     OCR      │  │                        │ │
│  └──────────────┘  └──────────────┘  └────────────────────────┘ │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐ │
│  │   Platform   │  │   API Key    │  │    n8n Automation      │ │
│  │ Data Fetcher │  │  Verifier    │  │    (FB Integration)    │ │
│  └──────────────┘  └──────────────┘  └────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE (PostgreSQL)                       │
├─────────────────────────────────────────────────────────────────┤
│  products │ sales_data │ market_data │ scraped_data │ profiles  │
│  clients  │ competitors │ local_markets │ trend_sources │ ...   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📱 10 Core Features

### 1. 📊 Dashboard
**Overview & KPIs at a Glance**

- Real-time metrics: Revenue, Profit, Products Sold, Active Customers
- Trending products with ROI analysis
- Smart alerts for stock levels, price changes, and market opportunities
- Quick navigation to detailed analytics pages

### 2. 🌍 Market Analysis
**Bangladesh & Global Economic Intelligence**

- **64 District Database**: Complete coverage of Bangladesh with GDP projections, development indices, population data, and famous local products
- **Government Project Tracking**: Monitor infrastructure projects (Cox's Bazar Port, Dhaka Metro Rail, Bagura Highway)
- **Global Markets**: Economic data for USA, China, India, Japan, Middle East, and Europe
- **Interactive Maps**: Click-on-district detailed views with heatmaps
- **Data Sources**: World Bank, ADB, Bangladesh Bureau of Statistics

### 3. 📈 Demand Forecast
**AI-Powered Predictive Analytics**

- Next month demand predictions based on historical data
- Seasonal trend analysis (Eid, Pohela Boishakh, harvest seasons)
- Category-wise demand breakdown
- Real-world trend integration from:
  - Facebook trending products and hashtags
  - Instagram trending content
  - Economist predictions and forecasts
  - News articles with direct source links

### 4. 💰 Price Optimizer
**Dynamic Pricing Intelligence**

- Multi-platform price comparison (Daraz, Amazon, Facebook Marketplace, Alibaba)
- **Price Elasticity Graphs**: Visualize how demand changes with price
- Filter by: City, Product, Date range
- Recommended pricing strategies based on market conditions
- Competitor price tracking and alerts

### 5. 📦 Inventory Management
**Complete Stock Control System**

**Data Input Methods:**
- ✏️ **Manual Entry**: Add products via form with all details
- 📄 **CSV Import**: Bulk upload with automatic parsing and validation
- 📡 **IoT Device Integration**: Connect smart devices for real-time stock updates
- 📸 **OCR Photo Upload**: Use camera/upload to extract product details from images (powered by Gemini Vision AI)

**Features:**
- Stock level tracking with reorder point alerts
- Low stock, out of stock, and overstock indicators
- Full CRUD operations (Create, Read, Update, Delete)
- **Export Options**: Download data as CSV/Excel for reporting

### 6. 📱 Social Buzz (Web Scraper)
**Multi-Platform Data Collection**

- **Platforms Supported**: Facebook Marketplace, Instagram, Amazon, Daraz, Alibaba
- **Data Captured**:
  - Product prices with currency detection
  - Images and videos
  - Seller information
  - Reviews and ratings
  - Engagement metrics
- Clean card-based results display
- Filter by date, price, platform
- Bulk export to CSV/JSON

### 7. 🤖 AI Copilot
**RAG-Powered Business Assistant**

Our AI Copilot uses **Retrieval-Augmented Generation (RAG)** architecture combining:
- **Knowledge Base**: Bangladesh market data, 64-district information, local products, cultural context
- **Real-Time Data**: User's products, sales history, market conditions
- **Global Intelligence**: World economic trends, international market data

**Capabilities:**
- Natural language queries in English and Bengali
- Personalized business recommendations
- Market trend analysis
- Competitor insights
- Best pricing suggestions
- Stock management advice

**Suggested Prompts:**
- "What's the best price for my product?"
- "Which districts should I target for handloom products?"
- "Analyze my competitor's pricing strategy"
- "When is the best time to stock up for Eid?"

### 8. 🔌 Integrations Hub
**Connect Your Marketing Stack**

**Platform Connections:**
- Facebook Page (via n8n automation)
- YouTube Analytics
- Google Analytics 4
- Google Ads
- Daraz Seller Center
- Custom API integrations

**n8n Automation Features:**
- Automated Facebook post scheduling
- Sales data sync workflows
- Inventory update triggers
- Customer notification automation

### 9. 🇧🇩 Local BD Insights
**Hyperlocal Market Intelligence**

- **64 District Coverage**: Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, Rangpur, Barishal, Mymensingh divisions
- **Famous Products by District**:
  - Tangail: Tangail Saree, Chom Chom
  - Bogura: Doi (Yogurt)
  - Rajshahi: Silk, Mango
  - Dinajpur: Lychee
  - Jamalpur: Nakshi Kantha
  - And 59 more districts...
- **Village Shopping Patterns**: Haat/Bazaar schedules
- **Weekly Market Calendars**: Know when local markets operate
- **Cultural Event Impact**: Sales projections for festivals
- **Serai (Wholesale) Data**: Supply chain routes and bulk pricing

### 10. 🔍 Competitor Analysis
**Know Your Competition**

- Track competitors across multiple platforms
- Social media presence monitoring (Facebook, YouTube, Website)
- Follower count and growth tracking
- Engagement rate analysis
- Customer sentiment scoring
- Product lineup comparison
- Pricing strategy analysis

---

## 📁 Project Structure

```
mindspring30/
├── src/
│   ├── components/
│   │   ├── dashboard/          # Dashboard tab components
│   │   ├── landing/            # Landing page sections
│   │   └── ui/                 # Reusable UI components (shadcn/ui)
│   ├── contexts/               # React contexts (Auth, Theme, Language)
│   ├── hooks/                  # Custom React hooks
│   ├── pages/                  # Route pages
│   ├── lib/                    # Utilities and API clients
│   ├── data/                   # Mock data
│   └── integrations/           # Supabase client and types
├── supabase/
│   ├── functions/              # Edge functions
│   │   ├── ai-copilot/         # RAG AI endpoint
│   │   ├── inventory-ocr/      # Image recognition
│   │   ├── firecrawl-scrape/   # Web scraping
│   │   └── ...
│   └── config.toml             # Supabase configuration
├── public/                     # Static assets
└── ...config files
```

---

## 🌐 Internationalization

The platform supports:
- 🇺🇸 **English** (Default)
- 🇧🇩 **Bengali (বাংলা)**

Toggle language using the language switcher in the navbar.

---

## 🔐 Authentication

- Email/Password authentication
- Role-based access control (Root Admin, Admin, User)
- Row Level Security (RLS) on all database tables
- Secure API key management for integrations

---

## 📊 Data Sources Summary

| Category | Sources |
|----------|---------|
| Economic Data | World Bank, ADB, Bangladesh Bureau of Statistics |
| Market Prices | Daraz, Amazon, Facebook Marketplace, Alibaba |
| Trends | Facebook, Instagram, Google Trends |
| Sales Data | Kaggle datasets, user-uploaded data |
| Government Data | Bangladesh Government portals, infrastructure projects |
| Local Products | District-wise product databases, cultural heritage data |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

**MindSpring30** - Building the future of business intelligence for Bangladesh entrepreneurs.

---

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

<p align="center">Made with ❤️ for Bangladesh Entrepreneurs</p>
