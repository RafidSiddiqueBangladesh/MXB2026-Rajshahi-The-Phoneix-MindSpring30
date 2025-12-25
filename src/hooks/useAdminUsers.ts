import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export interface AdminUser {
  id: string;
  user_id: string;
  email: string | null;
  full_name: string | null;
  full_name_bn: string | null;
  company_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
  role: UserRole;
}

export interface UserStats {
  totalUsers: number;
  totalAdmins: number;
  totalRootAdmins: number;
  newUsersThisMonth: number;
  activeUsers: number;
}

export function useAdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [stats, setStats] = useState<UserStats>({
    totalUsers: 0,
    totalAdmins: 0,
    totalRootAdmins: 0,
    newUsersThisMonth: 0,
    activeUsers: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const isAdmin = user?.role === 'admin' || user?.role === 'root_admin';

  const fetchUsers = async () => {
    if (!isAdmin) return;

    setIsLoading(true);
    try {
      // Fetch profiles
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (profilesError) throw profilesError;

      // Fetch roles
      const { data: roles, error: rolesError } = await supabase
        .from('user_roles')
        .select('*');

      if (rolesError) throw rolesError;

      // Merge profiles with roles
      const usersWithRoles: AdminUser[] = (profiles || []).map(profile => {
        const userRole = roles?.find(r => r.user_id === profile.user_id);
        return {
          ...profile,
          role: (userRole?.role as UserRole) || 'user',
        };
      });

      setUsers(usersWithRoles);

      // Calculate stats
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      const totalUsers = usersWithRoles.filter(u => u.role === 'user').length;
      const totalAdmins = usersWithRoles.filter(u => u.role === 'admin').length;
      const totalRootAdmins = usersWithRoles.filter(u => u.role === 'root_admin').length;
      const newUsersThisMonth = usersWithRoles.filter(u => 
        new Date(u.created_at) >= startOfMonth
      ).length;

      setStats({
        totalUsers,
        totalAdmins,
        totalRootAdmins,
        newUsersThisMonth,
        activeUsers: usersWithRoles.length, // All users are considered active for now
      });

    } catch (error: any) {
      console.error('Error fetching users:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to fetch users',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserProfile = async (
    userId: string, 
    updates: Partial<Pick<AdminUser, 'full_name' | 'full_name_bn' | 'company_name' | 'phone'>>
  ): Promise<boolean> => {
    if (!isAdmin) return false;

    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('user_id', userId);

      if (error) throw error;

      await fetchUsers();
      toast({
        title: 'Success',
        description: 'User profile updated successfully',
      });
      return true;
    } catch (error: any) {
      console.error('Error updating user:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to update user',
        variant: 'destructive',
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const updateUserRole = async (userId: string, newRole: UserRole): Promise<boolean> => {
    // Only root_admin can change roles
    if (user?.role !== 'root_admin') {
      toast({
        title: 'Unauthorized',
        description: 'Only root admins can change user roles',
        variant: 'destructive',
      });
      return false;
    }

    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('user_roles')
        .update({ role: newRole })
        .eq('user_id', userId);

      if (error) throw error;

      await fetchUsers();
      toast({
        title: 'Success',
        description: 'User role updated successfully',
      });
      return true;
    } catch (error: any) {
      console.error('Error updating role:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to update role',
        variant: 'destructive',
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
    }
  }, [isAdmin]);

  return {
    users,
    stats,
    isLoading,
    isSaving,
    isAdmin,
    fetchUsers,
    updateUserProfile,
    updateUserRole,
  };
}
