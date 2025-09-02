'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface NotificationBadgeProps {
  className?: string;
}

export default function NotificationBadge({ className = "" }: NotificationBadgeProps) {
  const [unreadCount, setUnreadCount] = useState(0);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkUserAndLoadCount();
    
    // Real-time subscription için
    const channel = supabase
      .channel('notification-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'user_notifications',
          filter: user ? `user_id=eq.${user.id}` : undefined
        },
        () => {
          if (user) {
            loadUnreadCount(user.id);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const checkUserAndLoadCount = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        setUser(user);
        await loadUnreadCount(user.id);
      }
    } catch (error) {
      console.error('Kullanıcı kontrol hatası:', error);
    }
  };

  const loadUnreadCount = async (userId: string) => {
    try {
      const { count, error } = await supabase
        .from('user_notifications')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('is_read', false);

      if (error) throw error;

      setUnreadCount(count || 0);
    } catch (error) {
      console.error('Okunmamış bildirim sayısı yüklenemedi:', error);
    }
  };

  if (!user || unreadCount === 0) {
    return null;
  }

  return (
    <div className={`absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center ${className}`}>
      <span className="text-white text-xs font-bold">
        {unreadCount > 99 ? '99+' : unreadCount}
      </span>
    </div>
  );
}