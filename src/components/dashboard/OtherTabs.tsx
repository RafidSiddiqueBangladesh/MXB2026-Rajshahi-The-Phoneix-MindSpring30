import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { GlassCard } from '@/components/ui/GlassCard';
import { Bot, Send, Upload, FileText, Wifi, Plus, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useScrapedData } from '@/hooks/useScrapedData';
import { useDataUpload } from '@/hooks/useDataUpload';
import { useMarketData } from '@/hooks/useMarketData';
import { useAuth } from '@/contexts/AuthContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function SocialTab() {
  const { language } = useLanguage();
  const { scrapedData, isScraping, scrape } = useScrapedData();
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('daraz');
  const { user } = useAuth();

  const handleScrape = async () => {
    if (!query.trim() || !user) return;
    await scrape(query, platform);
  };

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold font-display mb-4">
        {language === 'bn' ? 'সোশ্যাল স্ক্র্যাপার' : 'Social Scraper'}
      </h3>
      
      <Tabs value={platform} onValueChange={setPlatform} className="mb-4">
        <TabsList className="bg-muted/30">
          <TabsTrigger value="daraz">Daraz</TabsTrigger>
          <TabsTrigger value="facebook">Facebook</TabsTrigger>
          <TabsTrigger value="amazon">Amazon</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex gap-2 mb-4">
        <Input 
          placeholder={language === 'bn' ? 'কী স্ক্র্যাপ করব? (যেমন: জামদানি শাড়ি)' : 'What to scrape? (e.g., Jamdani Saree)'} 
          className="bg-muted/50"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleScrape()}
        />
        <Button 
          className="bg-gradient-primary text-primary-foreground"
          onClick={handleScrape}
          disabled={isScraping || !user}
        >
          {isScraping ? 'Running...' : 'RUN'}
        </Button>
      </div>

      <div className="p-4 rounded-lg bg-muted/30 font-mono text-sm text-muted-foreground min-h-[200px] max-h-[400px] overflow-y-auto">
        {!user ? (
          <p className="text-warning">⚠️ {language === 'bn' ? 'স্ক্র্যাপ করতে লগইন করুন' : 'Please login to scrape'}</p>
        ) : isScraping ? (
          <div className="flex items-center gap-2">
            <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full" />
            <span>{language === 'bn' ? 'স্ক্র্যাপিং চলছে...' : 'Scraping in progress...'}</span>
          </div>
        ) : scrapedData.length > 0 ? (
          <div className="space-y-3">
            {scrapedData.slice(0, 10).map((item) => (
              <div key={item.id} className="p-3 bg-background/50 rounded-lg flex gap-3">
                {item.image_url && (
                  <img src={item.image_url} alt="" className="w-16 h-16 rounded object-cover" />
                )}
                <div className="flex-1">
                  <p className="font-medium text-foreground">{item.product_name}</p>
                  <p className="text-success font-bold">৳{item.price?.toLocaleString()}</p>
                  <p className="text-xs">{item.seller_name} • ⭐ {item.rating?.toFixed(1)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>$ {language === 'bn' ? 'স্ক্র্যাপিং শুরু করতে RUN বাটনে ক্লিক করুন...' : 'Click RUN to start scraping...'}</p>
        )}
      </div>
    </GlassCard>
  );
}

export function CopilotTab() {
  const { language } = useLanguage();
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'bot'; text: string }>>([
    { role: 'bot', text: language === 'bn' ? 'হ্যালো! আমি আপনার ROI কোপাইলট। বাংলাদেশের বাজার সম্পর্কে যেকোনো প্রশ্ন করুন - যেমন "কী বিক্রি করব?" বা "কোন পণ্য ট্রেন্ডিং?"' : "Hello! I'm your ROI Copilot. Ask me anything about Bangladesh market - like 'What should I sell?' or 'What products are trending?'" }
  ]);

  const handleSend = async () => {
    if (!message.trim() || isLoading) return;
    
    const userMessage = message;
    setMessage('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-copilot`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ message: userMessage, language }),
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();
      let assistantText = '';
      
      // Add empty bot message to stream into
      setMessages(prev => [...prev, { role: 'bot', text: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ') && line !== 'data: [DONE]') {
            try {
              const data = JSON.parse(line.slice(6));
              const content = data.choices?.[0]?.delta?.content;
              if (content) {
                assistantText += content;
                setMessages(prev => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = { role: 'bot', text: assistantText };
                  return newMessages;
                });
              }
            } catch {
              // Skip invalid JSON
            }
          }
        }
      }
    } catch (error) {
      console.error('AI Copilot error:', error);
      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: language === 'bn' 
          ? 'দুঃখিত, একটি ত্রুটি হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।' 
          : 'Sorry, an error occurred. Please try again.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GlassCard className="p-6 h-[500px] flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <Bot className="w-6 h-6 text-primary" />
        <h3 className="text-lg font-semibold font-display">ROI Copilot</h3>
        {isLoading && <span className="text-xs text-muted-foreground animate-pulse">Thinking...</span>}
      </div>
      <p className="text-sm text-muted-foreground mb-4">{language === 'bn' ? 'বাংলা বা ইংরেজিতে যেকোনো প্রশ্ন করুন' : 'Ask anything in Bangla or English'}</p>
      <div className="flex-1 overflow-y-auto p-4 rounded-lg bg-muted/30 mb-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'bot' && (
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary" />
              </div>
            )}
            <div className={`p-3 rounded-lg max-w-[80%] ${msg.role === 'user' ? 'bg-primary/20' : 'bg-muted/50'}`}>
              <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <Input 
          placeholder={language === 'bn' ? 'আপনার প্রশ্ন লিখুন...' : 'Type your question...'} 
          className="bg-muted/50"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          disabled={isLoading}
        />
        <Button className="bg-gradient-primary text-primary-foreground" onClick={handleSend} disabled={isLoading}>
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </GlassCard>
  );
}

export function IntegrationsTab() {
  const { language } = useLanguage();
  const integrations = [
    { name: 'Facebook Page', status: 'connected', icon: '📘' },
    { name: 'YouTube Analytics', status: 'disconnected', icon: '📺' },
    { name: 'Google Analytics', status: 'connected', icon: '📊' },
    { name: 'Daraz API', status: 'connected', icon: '🛒' },
    { name: 'bKash Payment', status: 'pending', icon: '💳' },
    { name: 'SSL Wireless', status: 'disconnected', icon: '📱' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {integrations.map((item, i) => (
        <GlassCard key={i} hover className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">{item.icon}</span>
            <p className="font-semibold">{item.name}</p>
          </div>
          <div className="flex items-center justify-between">
            <span className={`px-3 py-1 rounded-full text-xs ${
              item.status === 'connected' ? 'bg-success/20 text-success' : 
              item.status === 'pending' ? 'bg-warning/20 text-warning' :
              'bg-muted text-muted-foreground'
            }`}>
              {item.status === 'connected' ? (language === 'bn' ? 'সংযুক্ত' : 'Connected') : 
               item.status === 'pending' ? (language === 'bn' ? 'অপেক্ষমাণ' : 'Pending') :
               (language === 'bn' ? 'বিচ্ছিন্ন' : 'Disconnected')}
            </span>
            <Button variant="outline" size="sm">
              {item.status === 'connected' ? (language === 'bn' ? 'সেটিংস' : 'Settings') : (language === 'bn' ? 'সংযুক্ত করুন' : 'Connect')}
            </Button>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

export function LocalTab() {
  const { language } = useLanguage();
  const { marketData, isLoading } = useMarketData();

  if (isLoading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {marketData.map((d) => (
        <GlassCard key={d.id} hover className="p-6">
          <h4 className="font-semibold gradient-text mb-2 text-lg">
            {language === 'bn' ? d.district_bn : d.district}
          </h4>
          <div className="space-y-2 text-sm">
            <p><span className="text-muted-foreground">{language === 'bn' ? 'জনসংখ্যা:' : 'Population:'}</span> {d.population?.toLocaleString()}</p>
            <p><span className="text-muted-foreground">{language === 'bn' ? 'বাজার আকার:' : 'Market Size:'}</span> ৳{(d.market_size! / 1000000000).toFixed(1)}B</p>
            <p className="text-muted-foreground">{language === 'bn' ? 'বিখ্যাত পণ্য:' : 'Famous Products:'}</p>
            <div className="flex flex-wrap gap-1">
              {d.famous_products?.map((p, j) => (
                <span key={j} className="px-2 py-0.5 bg-primary/10 rounded text-xs">{p}</span>
              ))}
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

export function CompetitorTab() {
  const { language } = useLanguage();
  const competitors = [
    { name: 'Fashion BD', followers: '125K', sentiment: 78, growth: '+12%', platform: 'Facebook' },
    { name: 'Tech Store BD', followers: '89K', sentiment: 82, growth: '+8%', platform: 'YouTube' },
    { name: 'Aarong Online', followers: '450K', sentiment: 91, growth: '+15%', platform: 'Facebook' },
    { name: 'Daraz BD', followers: '2.1M', sentiment: 76, growth: '+22%', platform: 'Multi' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {competitors.map((c, i) => (
          <GlassCard key={i} hover className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-semibold text-lg">{c.name}</h4>
                <span className="text-xs text-muted-foreground">{c.platform}</span>
              </div>
              <span className="text-success text-sm font-medium">{c.growth}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold gradient-text">{c.followers}</p>
                <p className="text-sm text-muted-foreground">{language === 'bn' ? 'ফলোয়ার' : 'Followers'}</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-success">{c.sentiment}%</p>
                <p className="text-sm text-muted-foreground">{language === 'bn' ? 'পজিটিভ' : 'Positive'}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function DataUploadTab() {
  const { language } = useLanguage();
  const { uploads, isUploading, uploadCSV, addManualEntry, simulateIoTUpload } = useDataUpload();
  const [manualName, setManualName] = useState('');
  const [manualPrice, setManualPrice] = useState('');
  const [manualStock, setManualStock] = useState('');
  const [deviceId, setDeviceId] = useState('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) await uploadCSV(file);
  };

  const handleManualAdd = async () => {
    if (!manualName || !manualPrice) return;
    await addManualEntry({
      name: manualName,
      price: parseFloat(manualPrice),
      stock: parseInt(manualStock) || 0,
    });
    setManualName('');
    setManualPrice('');
    setManualStock('');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* CSV Upload */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-primary" />
            <h4 className="font-semibold">{language === 'bn' ? 'CSV আপলোড' : 'CSV Upload'}</h4>
          </div>
          <label className="block">
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors">
              <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">{language === 'bn' ? 'ফাইল নির্বাচন করুন' : 'Select file'}</p>
            </div>
            <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
          </label>
        </GlassCard>

        {/* Manual Entry */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Plus className="w-5 h-5 text-primary" />
            <h4 className="font-semibold">{language === 'bn' ? 'ম্যানুয়াল এন্ট্রি' : 'Manual Entry'}</h4>
          </div>
          <div className="space-y-2">
            <Input placeholder={language === 'bn' ? 'পণ্যের নাম' : 'Product name'} value={manualName} onChange={(e) => setManualName(e.target.value)} className="bg-muted/50" />
            <Input placeholder={language === 'bn' ? 'দাম' : 'Price'} type="number" value={manualPrice} onChange={(e) => setManualPrice(e.target.value)} className="bg-muted/50" />
            <Input placeholder={language === 'bn' ? 'স্টক' : 'Stock'} type="number" value={manualStock} onChange={(e) => setManualStock(e.target.value)} className="bg-muted/50" />
            <Button className="w-full bg-gradient-primary" onClick={handleManualAdd} disabled={isUploading}>
              {language === 'bn' ? 'যোগ করুন' : 'Add Product'}
            </Button>
          </div>
        </GlassCard>

        {/* IoT Sync */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Wifi className="w-5 h-5 text-primary" />
            <h4 className="font-semibold">{language === 'bn' ? 'IoT ডিভাইস' : 'IoT Device'}</h4>
          </div>
          <div className="space-y-2">
            <Input placeholder={language === 'bn' ? 'ডিভাইস ID' : 'Device ID'} value={deviceId} onChange={(e) => setDeviceId(e.target.value)} className="bg-muted/50" />
            <Button className="w-full" variant="outline" onClick={() => deviceId && simulateIoTUpload(deviceId)} disabled={isUploading || !deviceId}>
              {language === 'bn' ? 'সিঙ্ক করুন' : 'Sync Data'}
            </Button>
          </div>
        </GlassCard>
      </div>

      {/* Upload History */}
      <GlassCard className="p-6">
        <h4 className="font-semibold mb-4">{language === 'bn' ? 'আপলোড ইতিহাস' : 'Upload History'}</h4>
        <div className="space-y-2">
          {uploads.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">{language === 'bn' ? 'কোনো আপলোড নেই' : 'No uploads yet'}</p>
          ) : (
            uploads.slice(0, 5).map((u) => (
              <div key={u.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium">{u.file_name || u.upload_type.toUpperCase()}</p>
                  <p className="text-xs text-muted-foreground">{u.records_count} records • {new Date(u.created_at).toLocaleDateString()}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${u.status === 'completed' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}`}>
                  {u.status}
                </span>
              </div>
            ))
          )}
        </div>
      </GlassCard>
    </div>
  );
}
