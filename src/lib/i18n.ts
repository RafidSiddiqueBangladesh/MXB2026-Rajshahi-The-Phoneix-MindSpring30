import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      nav: {
        home: "Home",
        features: "Features",
        pricing: "Pricing",
        about: "About",
        contact: "Contact",
        signIn: "Sign In",
        signUp: "Sign Up",
        dashboard: "Dashboard",
        logout: "Logout",
      },
      // Hero Section
      hero: {
        badge: "AI-Powered Business Intelligence",
        title: "Intelligent Business",
        titleHighlight: "Analytics",
        titleEnd: "for Bangladesh",
        subtitle: "Transform your business with AI-driven insights, market analysis, and competitor tracking. Built specifically for the Bangladeshi market with full Bengali language support.",
        cta: "Get Started",
        secondary: "View Demo",
        stats: {
          users: "Active Users",
          districts: "Districts Covered",
          insights: "AI Insights Daily",
          uptime: "Uptime",
        },
      },
      // Features
      features: {
        title: "Powerful Features",
        subtitle: "Everything you need to grow your business",
        dashboard: {
          title: "Smart Dashboard",
          description: "Real-time metrics, revenue tracking, and growth indicators at a glance",
        },
        market: {
          title: "Market Analysis",
          description: "64 district insights, GDP projections, and government project tracking",
        },
        demand: {
          title: "Demand Forecast",
          description: "AI-powered seasonal predictions and social media trend analysis",
        },
        price: {
          title: "Price Optimizer",
          description: "Multi-platform price comparison with Daraz, Amazon, and local markets",
        },
        inventory: {
          title: "Inventory Management",
          description: "Stock tracking, alerts, and multi-warehouse support",
        },
        social: {
          title: "Social Buzz",
          description: "Instagram & Facebook scraping with real-time product insights",
        },
        copilot: {
          title: "AI Copilot",
          description: "Bengali & English AI assistant for business decisions",
        },
        integrations: {
          title: "Integrations Hub",
          description: "Connect Facebook, YouTube, Google Analytics in one place",
        },
        localInsights: {
          title: "Local BD Insights",
          description: "Famous products by district, haat/bazaar patterns",
        },
        competitor: {
          title: "Competitor Analysis",
          description: "Track competitors across Facebook, YouTube, and websites",
        },
      },
      // Pricing
      pricing: {
        title: "Simple Pricing",
        subtitle: "Choose the plan that fits your business",
        monthly: "Monthly",
        yearly: "Yearly",
        basic: {
          name: "Basic",
          price: "৳999",
          description: "Perfect for small businesses",
          features: [
            "5 Products tracking",
            "Basic analytics",
            "Email support",
            "1 User",
          ],
        },
        pro: {
          name: "Pro",
          price: "৳2,999",
          description: "For growing businesses",
          features: [
            "Unlimited products",
            "Advanced analytics",
            "Priority support",
            "5 Users",
            "AI Copilot",
            "Social scraping",
          ],
        },
        enterprise: {
          name: "Enterprise",
          price: "Custom",
          description: "For large organizations",
          features: [
            "Everything in Pro",
            "Custom integrations",
            "Dedicated support",
            "Unlimited users",
            "API access",
            "White-label option",
          ],
        },
        cta: "Get Started",
        popular: "Most Popular",
      },
      // Footer
      footer: {
        tagline: "AI-Powered Business Intelligence for Bangladesh",
        product: "Product",
        company: "Company",
        legal: "Legal",
        about: "About Us",
        careers: "Careers",
        blog: "Blog",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        rights: "All rights reserved.",
      },
      // Auth
      auth: {
        signIn: "Sign In",
        signUp: "Sign Up",
        email: "Email",
        password: "Password",
        confirmPassword: "Confirm Password",
        name: "Full Name",
        forgotPassword: "Forgot password?",
        noAccount: "Don't have an account?",
        hasAccount: "Already have an account?",
        or: "or continue with",
        google: "Continue with Google",
        remember: "Remember me",
      },
      // Dashboard
      dashboard: {
        welcome: "Welcome back",
        overview: "Overview",
        tabs: {
          dashboard: "Dashboard",
          market: "Market Analysis",
          demand: "Demand Forecast",
          price: "Price Optimizer",
          inventory: "Inventory",
          social: "Social Buzz",
          copilot: "AI Copilot",
          integrations: "Integrations",
          local: "Local Insights",
          competitor: "Competitors",
        },
        metrics: {
          revenue: "Monthly Revenue",
          profit: "Total Profit",
          products: "Products Sold",
          customers: "Active Customers",
        },
        trending: "Trending Products",
        alerts: "Critical Alerts",
        recentActivity: "Recent Activity",
      },
      // Common
      common: {
        loading: "Loading...",
        search: "Search...",
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
        view: "View",
        export: "Export",
        import: "Import",
        filter: "Filter",
        sort: "Sort",
        all: "All",
        language: "Language",
        theme: "Theme",
        voiceControl: "Voice Control",
        voiceEnabled: "Voice Enabled",
        voiceDisabled: "Voice Disabled",
      },
    },
  },
  bn: {
    translation: {
      // Navigation
      nav: {
        home: "হোম",
        features: "বৈশিষ্ট্য",
        pricing: "মূল্য",
        about: "সম্পর্কে",
        contact: "যোগাযোগ",
        signIn: "সাইন ইন",
        signUp: "সাইন আপ",
        dashboard: "ড্যাশবোর্ড",
        logout: "লগ আউট",
      },
      // Hero Section
      hero: {
        badge: "এআই-চালিত বিজনেস ইন্টেলিজেন্স",
        title: "বুদ্ধিমান ব্যবসায়িক",
        titleHighlight: "বিশ্লেষণ",
        titleEnd: "বাংলাদেশের জন্য",
        subtitle: "এআই-চালিত অন্তর্দৃষ্টি, বাজার বিশ্লেষণ এবং প্রতিযোগী ট্র্যাকিং দিয়ে আপনার ব্যবসাকে রূপান্তর করুন। সম্পূর্ণ বাংলা ভাষা সমর্থন সহ বাংলাদেশের বাজারের জন্য বিশেষভাবে তৈরি।",
        cta: "শুরু করুন",
        secondary: "ডেমো দেখুন",
        stats: {
          users: "সক্রিয় ব্যবহারকারী",
          districts: "জেলা কভারেজ",
          insights: "দৈনিক এআই অন্তর্দৃষ্টি",
          uptime: "আপটাইম",
        },
      },
      // Features
      features: {
        title: "শক্তিশালী বৈশিষ্ট্য",
        subtitle: "আপনার ব্যবসা বৃদ্ধির জন্য প্রয়োজনীয় সবকিছু",
        dashboard: {
          title: "স্মার্ট ড্যাশবোর্ড",
          description: "রিয়েল-টাইম মেট্রিক্স, রাজস্ব ট্র্যাকিং এবং বৃদ্ধির সূচক এক নজরে",
        },
        market: {
          title: "বাজার বিশ্লেষণ",
          description: "৬৪ জেলার অন্তর্দৃষ্টি, জিডিপি প্রক্ষেপণ এবং সরকারি প্রকল্প ট্র্যাকিং",
        },
        demand: {
          title: "চাহিদার পূর্বাভাস",
          description: "এআই-চালিত মৌসুমী পূর্বাভাস এবং সোশ্যাল মিডিয়া ট্রেন্ড বিশ্লেষণ",
        },
        price: {
          title: "মূল্য অপটিমাইজার",
          description: "দারাজ, অ্যামাজন এবং স্থানীয় বাজারে মাল্টি-প্ল্যাটফর্ম মূল্য তুলনা",
        },
        inventory: {
          title: "ইনভেন্টরি ম্যানেজমেন্ট",
          description: "স্টক ট্র্যাকিং, অ্যালার্ট এবং মাল্টি-ওয়্যারহাউস সাপোর্ট",
        },
        social: {
          title: "সোশ্যাল বাজ",
          description: "রিয়েল-টাইম পণ্য অন্তর্দৃষ্টি সহ ইনস্টাগ্রাম ও ফেসবুক স্ক্র্যাপিং",
        },
        copilot: {
          title: "এআই কোপাইলট",
          description: "ব্যবসায়িক সিদ্ধান্তের জন্য বাংলা ও ইংরেজি এআই সহকারী",
        },
        integrations: {
          title: "ইন্টিগ্রেশন হাব",
          description: "ফেসবুক, ইউটিউব, গুগল অ্যানালিটিক্স এক জায়গায় সংযুক্ত করুন",
        },
        localInsights: {
          title: "স্থানীয় বিডি অন্তর্দৃষ্টি",
          description: "জেলা অনুযায়ী বিখ্যাত পণ্য, হাট/বাজার প্যাটার্ন",
        },
        competitor: {
          title: "প্রতিযোগী বিশ্লেষণ",
          description: "ফেসবুক, ইউটিউব এবং ওয়েবসাইট জুড়ে প্রতিযোগীদের ট্র্যাক করুন",
        },
      },
      // Pricing
      pricing: {
        title: "সহজ মূল্য নির্ধারণ",
        subtitle: "আপনার ব্যবসার জন্য উপযুক্ত প্ল্যান বেছে নিন",
        monthly: "মাসিক",
        yearly: "বার্ষিক",
        basic: {
          name: "বেসিক",
          price: "৳৯৯৯",
          description: "ছোট ব্যবসার জন্য উপযুক্ত",
          features: [
            "৫টি পণ্য ট্র্যাকিং",
            "বেসিক অ্যানালিটিক্স",
            "ইমেইল সাপোর্ট",
            "১ জন ব্যবহারকারী",
          ],
        },
        pro: {
          name: "প্রো",
          price: "৳২,৯৯৯",
          description: "বর্ধমান ব্যবসার জন্য",
          features: [
            "আনলিমিটেড পণ্য",
            "অ্যাডভান্সড অ্যানালিটিক্স",
            "প্রায়োরিটি সাপোর্ট",
            "৫ জন ব্যবহারকারী",
            "এআই কোপাইলট",
            "সোশ্যাল স্ক্র্যাপিং",
          ],
        },
        enterprise: {
          name: "এন্টারপ্রাইজ",
          price: "কাস্টম",
          description: "বড় প্রতিষ্ঠানের জন্য",
          features: [
            "প্রো-এর সবকিছু",
            "কাস্টম ইন্টিগ্রেশন",
            "ডেডিকেটেড সাপোর্ট",
            "আনলিমিটেড ব্যবহারকারী",
            "এপিআই অ্যাক্সেস",
            "হোয়াইট-লেবেল অপশন",
          ],
        },
        cta: "শুরু করুন",
        popular: "সবচেয়ে জনপ্রিয়",
      },
      // Footer
      footer: {
        tagline: "বাংলাদেশের জন্য এআই-চালিত বিজনেস ইন্টেলিজেন্স",
        product: "পণ্য",
        company: "কোম্পানি",
        legal: "আইনি",
        about: "আমাদের সম্পর্কে",
        careers: "ক্যারিয়ার",
        blog: "ব্লগ",
        privacy: "গোপনীয়তা নীতি",
        terms: "সেবার শর্তাবলী",
        rights: "সর্বস্বত্ব সংরক্ষিত।",
      },
      // Auth
      auth: {
        signIn: "সাইন ইন",
        signUp: "সাইন আপ",
        email: "ইমেইল",
        password: "পাসওয়ার্ড",
        confirmPassword: "পাসওয়ার্ড নিশ্চিত করুন",
        name: "পুরো নাম",
        forgotPassword: "পাসওয়ার্ড ভুলে গেছেন?",
        noAccount: "অ্যাকাউন্ট নেই?",
        hasAccount: "ইতিমধ্যে অ্যাকাউন্ট আছে?",
        or: "অথবা এর সাথে চালিয়ে যান",
        google: "গুগল দিয়ে চালিয়ে যান",
        remember: "আমাকে মনে রাখুন",
      },
      // Dashboard
      dashboard: {
        welcome: "স্বাগতম",
        overview: "সংক্ষিপ্ত বিবরণ",
        tabs: {
          dashboard: "ড্যাশবোর্ড",
          market: "বাজার বিশ্লেষণ",
          demand: "চাহিদার পূর্বাভাস",
          price: "মূল্য অপটিমাইজার",
          inventory: "ইনভেন্টরি",
          social: "সোশ্যাল বাজ",
          copilot: "এআই কোপাইলট",
          integrations: "ইন্টিগ্রেশন",
          local: "স্থানীয় অন্তর্দৃষ্টি",
          competitor: "প্রতিযোগী",
        },
        metrics: {
          revenue: "মাসিক রাজস্ব",
          profit: "মোট মুনাফা",
          products: "বিক্রিত পণ্য",
          customers: "সক্রিয় গ্রাহক",
        },
        trending: "ট্রেন্ডিং পণ্য",
        alerts: "জরুরি সতর্কতা",
        recentActivity: "সাম্প্রতিক কার্যকলাপ",
      },
      // Common
      common: {
        loading: "লোড হচ্ছে...",
        search: "অনুসন্ধান করুন...",
        save: "সংরক্ষণ করুন",
        cancel: "বাতিল করুন",
        delete: "মুছে ফেলুন",
        edit: "সম্পাদনা করুন",
        view: "দেখুন",
        export: "এক্সপোর্ট",
        import: "ইম্পোর্ট",
        filter: "ফিল্টার",
        sort: "সাজান",
        all: "সব",
        language: "ভাষা",
        theme: "থিম",
        voiceControl: "ভয়েস কন্ট্রোল",
        voiceEnabled: "ভয়েস সক্রিয়",
        voiceDisabled: "ভয়েস নিষ্ক্রিয়",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
