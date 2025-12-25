import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { useAdminUsers, AdminUser } from '@/hooks/useAdminUsers';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  Users, 
  UserCog, 
  Shield, 
  UserPlus, 
  Search, 
  Edit, 
  Loader2,
  ArrowLeft,
  TrendingUp,
  Calendar,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { format } from 'date-fns';

export default function AdminUsers() {
  const { language } = useLanguage();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { users, stats, isLoading, isSaving, isAdmin, updateUserProfile, updateUserRole } = useAdminUsers();

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [editForm, setEditForm] = useState({
    full_name: '',
    company_name: '',
    phone: '',
  });

  // Redirect if not authenticated or not admin
  React.useEffect(() => {
    if (!authLoading && (!isAuthenticated || !isAdmin)) {
      navigate('/dashboard');
    }
  }, [authLoading, isAuthenticated, isAdmin, navigate]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  const filteredUsers = users.filter(u => {
    const matchesSearch = 
      u.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.company_name?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  // Data for pie chart
  const roleDistribution = [
    { name: language === 'bn' ? 'ব্যবহারকারী' : 'Users', value: stats.totalUsers, color: 'hsl(var(--primary))' },
    { name: language === 'bn' ? 'অ্যাডমিন' : 'Admins', value: stats.totalAdmins, color: 'hsl(var(--warning))' },
    { name: language === 'bn' ? 'রুট অ্যাডমিন' : 'Root Admins', value: stats.totalRootAdmins, color: 'hsl(var(--destructive))' },
  ].filter(d => d.value > 0);

  // Monthly registration data (mock - you can enhance this with real data)
  const monthlyData = [
    { month: 'Jul', users: Math.floor(stats.activeUsers * 0.6) },
    { month: 'Aug', users: Math.floor(stats.activeUsers * 0.7) },
    { month: 'Sep', users: Math.floor(stats.activeUsers * 0.8) },
    { month: 'Oct', users: Math.floor(stats.activeUsers * 0.85) },
    { month: 'Nov', users: Math.floor(stats.activeUsers * 0.95) },
    { month: 'Dec', users: stats.activeUsers },
  ];

  const handleEditUser = (userToEdit: AdminUser) => {
    setEditingUser(userToEdit);
    setEditForm({
      full_name: userToEdit.full_name || '',
      company_name: userToEdit.company_name || '',
      phone: userToEdit.phone || '',
    });
  };

  const handleSaveUser = async () => {
    if (!editingUser) return;

    const success = await updateUserProfile(editingUser.user_id, editForm);
    if (success) {
      setEditingUser(null);
    }
  };

  const handleRoleChange = async (userId: string, newRole: UserRole) => {
    await updateUserRole(userId, newRole);
  };

  const getRoleBadgeVariant = (role: UserRole) => {
    switch (role) {
      case 'root_admin':
        return 'destructive';
      case 'admin':
        return 'default';
      default:
        return 'secondary';
    }
  };

  const getRoleLabel = (role: UserRole) => {
    if (language === 'bn') {
      switch (role) {
        case 'root_admin': return 'রুট অ্যাডমিন';
        case 'admin': return 'অ্যাডমিন';
        default: return 'ব্যবহারকারী';
      }
    }
    return role.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 pt-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              {language === 'bn' ? 'ড্যাশবোর্ড' : 'Dashboard'}
            </Button>
            <div>
              <h1 className="text-3xl font-bold font-display gradient-text">
                {language === 'bn' ? 'ব্যবহারকারী ব্যবস্থাপনা' : 'User Management'}
              </h1>
              <p className="text-muted-foreground">
                {language === 'bn' ? 'সকল ব্যবহারকারী দেখুন এবং পরিচালনা করুন' : 'View and manage all users'}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <GlassCard hover className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === 'bn' ? 'মোট ব্যবহারকারী' : 'Total Users'}
                </p>
                <p className="text-2xl font-bold">{stats.activeUsers}</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard hover className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-warning/10">
                <UserCog className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === 'bn' ? 'অ্যাডমিন' : 'Admins'}
                </p>
                <p className="text-2xl font-bold">{stats.totalAdmins}</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard hover className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-destructive/10">
                <Shield className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === 'bn' ? 'রুট অ্যাডমিন' : 'Root Admins'}
                </p>
                <p className="text-2xl font-bold">{stats.totalRootAdmins}</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard hover className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-success/10">
                <UserPlus className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === 'bn' ? 'এই মাসে নতুন' : 'New This Month'}
                </p>
                <p className="text-2xl font-bold">{stats.newUsersThisMonth}</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">
              {language === 'bn' ? 'ভূমিকা বিতরণ' : 'Role Distribution'}
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={roleDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {roleDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">
              {language === 'bn' ? 'ব্যবহারকারী বৃদ্ধি' : 'User Growth'}
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))' 
                    }} 
                  />
                  <Bar dataKey="users" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Users Table */}
        <GlassCard className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h3 className="text-lg font-semibold">
              {language === 'bn' ? 'সকল ব্যবহারকারী' : 'All Users'}
            </h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder={language === 'bn' ? 'খুঁজুন...' : 'Search...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-full sm:w-64"
                />
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder={language === 'bn' ? 'ভূমিকা' : 'Role'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{language === 'bn' ? 'সকল' : 'All Roles'}</SelectItem>
                  <SelectItem value="user">{language === 'bn' ? 'ব্যবহারকারী' : 'User'}</SelectItem>
                  <SelectItem value="admin">{language === 'bn' ? 'অ্যাডমিন' : 'Admin'}</SelectItem>
                  <SelectItem value="root_admin">{language === 'bn' ? 'রুট অ্যাডমিন' : 'Root Admin'}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{language === 'bn' ? 'ব্যবহারকারী' : 'User'}</TableHead>
                  <TableHead>{language === 'bn' ? 'ইমেইল' : 'Email'}</TableHead>
                  <TableHead>{language === 'bn' ? 'কোম্পানি' : 'Company'}</TableHead>
                  <TableHead>{language === 'bn' ? 'ভূমিকা' : 'Role'}</TableHead>
                  <TableHead>{language === 'bn' ? 'যোগদান' : 'Joined'}</TableHead>
                  <TableHead className="text-right">{language === 'bn' ? 'অ্যাকশন' : 'Actions'}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      {language === 'bn' ? 'কোন ব্যবহারকারী পাওয়া যায়নি' : 'No users found'}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsers.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={u.avatar_url || undefined} />
                            <AvatarFallback>
                              {(u.full_name || u.email || 'U')[0].toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{u.full_name || 'Unnamed'}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{u.email}</TableCell>
                      <TableCell>{u.company_name || '-'}</TableCell>
                      <TableCell>
                        {user?.role === 'root_admin' ? (
                          <Select 
                            value={u.role} 
                            onValueChange={(value: UserRole) => handleRoleChange(u.user_id, value)}
                          >
                            <SelectTrigger className="w-32 h-8">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="user">User</SelectItem>
                              <SelectItem value="admin">Admin</SelectItem>
                              <SelectItem value="root_admin">Root Admin</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <Badge variant={getRoleBadgeVariant(u.role)}>
                            {getRoleLabel(u.role)}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {format(new Date(u.created_at), 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditUser(u)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </GlassCard>
      </main>

      {/* Edit User Dialog */}
      <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {language === 'bn' ? 'ব্যবহারকারী সম্পাদনা' : 'Edit User'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>{language === 'bn' ? 'পুরো নাম' : 'Full Name'}</Label>
              <Input
                value={editForm.full_name}
                onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })}
                placeholder={language === 'bn' ? 'নাম লিখুন' : 'Enter name'}
              />
            </div>
            <div className="space-y-2">
              <Label>{language === 'bn' ? 'কোম্পানি' : 'Company'}</Label>
              <Input
                value={editForm.company_name}
                onChange={(e) => setEditForm({ ...editForm, company_name: e.target.value })}
                placeholder={language === 'bn' ? 'কোম্পানির নাম' : 'Company name'}
              />
            </div>
            <div className="space-y-2">
              <Label>{language === 'bn' ? 'ফোন' : 'Phone'}</Label>
              <Input
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                placeholder={language === 'bn' ? 'ফোন নম্বর' : 'Phone number'}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingUser(null)}>
              {language === 'bn' ? 'বাতিল' : 'Cancel'}
            </Button>
            <Button onClick={handleSaveUser} disabled={isSaving}>
              {isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {language === 'bn' ? 'সংরক্ষণ' : 'Save'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
