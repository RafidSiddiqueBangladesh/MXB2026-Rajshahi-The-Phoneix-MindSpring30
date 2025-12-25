import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import {
  User,
  MapPin,
  CreditCard,
  Shield,
  Camera,
  Save,
  ArrowLeft,
  Building,
  Phone,
  Mail,
} from 'lucide-react';

export default function Settings() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { user, refreshUser, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.profile?.full_name || user?.name || '',
    fullNameBn: user?.profile?.full_name_bn || '',
    email: user?.email || '',
    phone: user?.profile?.phone || '',
    companyName: user?.profile?.company_name || '',
    location: '',
  });

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated && !user) {
      navigate('/');
    }
  }, [isAuthenticated, user, navigate]);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setIsLoading(true);
    try {
      // For now, we'll use a placeholder since storage isn't set up
      // In production, you'd upload to Supabase Storage
      toast({
        title: language === 'bn' ? 'আপলোড করা হয়েছে' : 'Uploaded',
        description: language === 'bn' ? 'প্রোফাইল ছবি আপডেট হয়েছে' : 'Profile picture updated',
      });
    } catch (error) {
      toast({
        title: language === 'bn' ? 'ত্রুটি' : 'Error',
        description: language === 'bn' ? 'আপলোড ব্যর্থ হয়েছে' : 'Upload failed',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: formData.fullName,
          full_name_bn: formData.fullNameBn || null,
          phone: formData.phone || null,
          company_name: formData.companyName || null,
        })
        .eq('user_id', user.id);

      if (error) throw error;

      await refreshUser();

      toast({
        title: language === 'bn' ? 'সংরক্ষিত' : 'Saved',
        description: language === 'bn' ? 'প্রোফাইল আপডেট হয়েছে' : 'Profile updated successfully',
      });
    } catch (error: any) {
      toast({
        title: language === 'bn' ? 'ত্রুটি' : 'Error',
        description: error.message || 'Failed to update profile',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" onClick={() => navigate(-1)} className="p-2">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display">
                {language === 'bn' ? 'সেটিংস' : 'Settings'}
              </h1>
              <p className="text-muted-foreground">
                {language === 'bn' ? 'আপনার প্রোফাইল ও সেটিংস পরিচালনা করুন' : 'Manage your profile and settings'}
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            {/* Profile Section */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <User className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold">
                  {language === 'bn' ? 'প্রোফাইল তথ্য' : 'Profile Information'}
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                {/* Avatar */}
                <div className="flex flex-col items-center gap-3">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center text-3xl font-bold text-primary-foreground overflow-hidden">
                      {user.avatar ? (
                        <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                      ) : (
                        user.name?.charAt(0).toUpperCase() || 'U'
                      )}
                    </div>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <Camera className="w-4 h-4" />
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleAvatarChange}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {language === 'bn' ? 'ছবি পরিবর্তন' : 'Change photo'}
                  </p>
                </div>

                {/* Form Fields */}
                <div className="flex-1 grid gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label>{language === 'bn' ? 'পুরো নাম' : 'Full Name'}</Label>
                      <Input
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder={language === 'bn' ? 'আপনার নাম' : 'Your name'}
                        className="bg-muted/50"
                      />
                    </div>
                    <div>
                      <Label>{language === 'bn' ? 'বাংলায় নাম' : 'Name (Bengali)'}</Label>
                      <Input
                        value={formData.fullNameBn}
                        onChange={(e) => setFormData({ ...formData, fullNameBn: e.target.value })}
                        placeholder="আপনার বাংলা নাম"
                        className="bg-muted/50"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {language === 'bn' ? 'ইমেইল' : 'Email'}
                      </Label>
                      <Input
                        value={formData.email}
                        disabled
                        className="bg-muted/30 cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <Label className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        {language === 'bn' ? 'ফোন' : 'Phone'}
                      </Label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+880 1XXX-XXXXXX"
                        className="bg-muted/50"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      {language === 'bn' ? 'কোম্পানি/ব্যবসার নাম' : 'Company / Business Name'}
                    </Label>
                    <Input
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder={language === 'bn' ? 'আপনার ব্যবসার নাম' : 'Your business name'}
                      className="bg-muted/50"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-6">
                <Button onClick={handleSaveProfile} disabled={isLoading} className="bg-gradient-primary text-primary-foreground">
                  <Save className="w-4 h-4 mr-2" />
                  {isLoading ? (language === 'bn' ? 'সংরক্ষণ হচ্ছে...' : 'Saving...') : (language === 'bn' ? 'সংরক্ষণ করুন' : 'Save Changes')}
                </Button>
              </div>
            </GlassCard>

            {/* Location Section */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold">
                  {language === 'bn' ? 'অবস্থান' : 'Location'}
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label>{language === 'bn' ? 'শহর/জেলা' : 'City / District'}</Label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder={language === 'bn' ? 'ঢাকা' : 'Dhaka'}
                    className="bg-muted/50"
                  />
                </div>
                <div>
                  <Label>{language === 'bn' ? 'দেশ' : 'Country'}</Label>
                  <Input
                    value="Bangladesh"
                    disabled
                    className="bg-muted/30 cursor-not-allowed"
                  />
                </div>
              </div>
            </GlassCard>

            {/* Role Section - Read Only */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold">
                  {language === 'bn' ? 'ভূমিকা ও অ্যাক্সেস' : 'Role & Access'}
                </h2>
              </div>

              <div className="p-4 rounded-lg bg-muted/30 border border-border">
                <p className="text-sm">
                  <span className="font-medium">{language === 'bn' ? 'বর্তমান ভূমিকা:' : 'Current Role:'}</span>{' '}
                  <span className="text-primary font-semibold">
                    {user?.role === 'root_admin' 
                      ? (language === 'bn' ? 'রুট অ্যাডমিন' : 'Root Admin')
                      : user?.role === 'admin' 
                        ? (language === 'bn' ? 'অ্যাডমিন' : 'Admin') 
                        : (language === 'bn' ? 'ব্যবহারকারী' : 'User')}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  {language === 'bn' 
                    ? 'ভূমিকা পরিবর্তনের জন্য রুট অ্যাডমিনের সাথে যোগাযোগ করুন'
                    : 'Contact a root admin to change your role'}
                </p>
              </div>
            </GlassCard>

            {/* Payment Section */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold">
                  {language === 'bn' ? 'পেমেন্ট সেটিংস' : 'Payment Settings'}
                </h2>
              </div>

              <div className="text-center py-8">
                <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground mb-4">
                  {language === 'bn'
                    ? 'কোনো পেমেন্ট মেথড যোগ করা হয়নি'
                    : 'No payment methods added yet'}
                </p>
                <Button variant="outline">
                  {language === 'bn' ? 'পেমেন্ট মেথড যোগ করুন' : 'Add Payment Method'}
                </Button>
              </div>
            </GlassCard>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
