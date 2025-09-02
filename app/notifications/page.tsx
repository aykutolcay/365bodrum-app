
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    checkUserAndLoadNotifications();
  }, []);

  const checkUserAndLoadNotifications = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/auth/login?message=Bildirimleri görüntülemek için kayıt olmanız gerekiyor&returnUrl=' + encodeURIComponent(window.location.pathname));
        return;
      }

      setUser(user);
      await loadNotifications(user.id);
    } catch (error) {
      console.error('Bildirimler yüklenirken hata:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadNotifications = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_notifications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setNotifications(data || []);
    } catch (error) {
      console.error('Bildirimler yüklenemedi:', error);
    }
  };

  const markAsRead = async (notificationId: string) => {
    try {
      const { error } = await supabase
        .from('user_notifications')
        .update({ is_read: true, updated_at: new Date().toISOString() })
        .eq('id', notificationId);

      if (error) throw error;

      setNotifications(prev => 
        prev.map(notification => 
          notification.id === notificationId 
            ? { ...notification, is_read: true }
            : notification
        )
      );
    } catch (error) {
      console.error('Bildirim okundu olarak işaretlenemedi:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      const { error } = await supabase
        .from('user_notifications')
        .update({ is_read: true, updated_at: new Date().toISOString() })
        .eq('user_id', user.id)
        .eq('is_read', false);

      if (error) throw error;

      setNotifications(prev => 
        prev.map(notification => ({ ...notification, is_read: true }))
      );
    } catch (error) {
      console.error('Tüm bildirimler okundu olarak işaretlenemedi:', error);
    }
  };

  const deleteNotification = async (notificationId: string) => {
    try {
      const { error } = await supabase
        .from('user_notifications')
        .delete()
        .eq('id', notificationId);

      if (error) throw error;

      setNotifications(prev => 
        prev.filter(notification => notification.id !== notificationId)
      );
    } catch (error) {
      console.error('Bildirim silinemedi:', error);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return 'ri-check-line';
      case 'warning': return 'ri-alert-line';
      case 'error': return 'ri-error-warning-line';
      case 'promotion': return 'ri-gift-line';
      case 'info':
      default: return 'ri-information-line';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return 'bg-green-100 text-green-600';
      case 'warning': return 'bg-yellow-100 text-yellow-600';
      case 'error': return 'bg-red-100 text-red-600';
      case 'promotion': return 'bg-purple-100 text-purple-600';
      case 'info':
      default: return 'bg-blue-100 text-blue-600';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Az önce';
    if (diffInHours < 24) return `${diffInHours} saat önce`;
    if (diffInHours < 48) return 'Dün';
    return date.toLocaleDateString('tr-TR');
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.is_read;
    if (filter === 'read') return notification.is_read;
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Bildirimler yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/profile" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <div>
              <h1 className="text-lg font-semibold text-gray-800">Bildirimler</h1>
              {unreadCount > 0 && (
                <p className="text-sm text-blue-600">{unreadCount} okunmamış bildirim</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/notifications/settings" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-settings-line text-xl text-gray-600"></i>
            </Link>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="text-sm text-blue-600 font-medium"
              >
                Tümünü Okundu İşaretle
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Filter Tabs */}
      <div className="pt-16 pb-4">
        <div className="px-4">
          <div className="bg-white rounded-2xl shadow-sm p-1 flex">
            <button
              onClick={() => setFilter('all')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-xl transition-colors ${
                filter === 'all' 
                  ? 'bg-blue-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Tümü ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-xl transition-colors ${
                filter === 'unread' 
                  ? 'bg-blue-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Okunmamış ({unreadCount})
            </button>
            <button
              onClick={() => setFilter('read')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-xl transition-colors ${
                filter === 'read' 
                  ? 'bg-blue-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Okunmuş ({notifications.length - unreadCount})
            </button>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="px-4 pb-20">
        {filteredNotifications.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-notification-line text-2xl text-gray-400"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {filter === 'all' ? 'Henüz bildirim yok' : 
               filter === 'unread' ? 'Okunmamış bildirim yok' : 'Okunmuş bildirim yok'}
            </h3>
            <p className="text-gray-600 mb-4">
              {filter === 'all' 
                ? 'Yeni bildirimler burada görünecek'
                : filter === 'unread'
                ? 'Tüm bildirimlerinizi okudunuz'
                : 'Henüz okunmuş bildirim bulunmuyor'
              }
            </p>
            {filter === 'all' && (
              <Link 
                href="/notifications/settings" 
                className="inline-block px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-full"
              >
                Bildirim Ayarları
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <div 
                key={notification.id}
                className={`bg-white rounded-2xl shadow-sm p-4 ${
                  !notification.is_read ? 'border-l-4 border-blue-500' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    getNotificationColor(notification.type)
                  }`}>
                    <i className={getNotificationIcon(notification.type)}></i>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className={`font-semibold text-gray-800 ${
                        !notification.is_read ? 'text-blue-800' : ''
                      }`}>
                        {notification.title}
                      </h3>
                      <div className="flex items-center gap-2 ml-2">
                        <span className="text-xs text-gray-500 whitespace-nowrap">
                          {formatDate(notification.created_at)}
                        </span>
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-red-500"
                        >
                          <i className="ri-close-line text-sm"></i>
                        </button>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                      {notification.message}
                    </p>
                    
                    {/* Notification Data Display */}
                    {notification.data && typeof notification.data === 'object' && Object.keys(notification.data).length > 0 && (
                      <div className="bg-gray-50 rounded-xl p-3 mb-3">
                        {notification.data.discount && (
                          <div className="flex items-center gap-2 text-sm mb-2">
                            <i className="ri-percent-line text-green-600"></i>
                            <span className="text-green-700 font-medium">
                              %{notification.data.discount} İndirim
                            </span>
                            {notification.data.code && (
                              <span className="text-gray-600">
                                - Kod: <span className="font-mono bg-white px-2 py-1 rounded">
                                  {notification.data.code}
                                </span>
                              </span>
                            )}
                          </div>
                        )}
                        {notification.data.distance && (
                          <div className="flex items-center gap-2 text-sm mb-2">
                            <i className="ri-map-pin-line text-blue-600"></i>
                            <span className="text-blue-700">
                              {notification.data.distance}m uzaklıkta
                            </span>
                          </div>
                        )}
                        {notification.data.business_name && (
                          <div className="flex items-center gap-2 text-sm mb-2">
                            <i className="ri-store-line text-purple-600"></i>
                            <span className="text-purple-700 font-medium">
                              {notification.data.business_name}
                            </span>
                          </div>
                        )}
                        {notification.data.event_name && (
                          <div className="flex items-center gap-2 text-sm mb-2">
                            <i className="ri-calendar-event-line text-orange-600"></i>
                            <span className="text-orange-700 font-medium">
                              {notification.data.event_name}
                            </span>
                          </div>
                        )}
                        {notification.data.achievement_name && (
                          <div className="flex items-center gap-2 text-sm">
                            <i className="ri-trophy-line text-yellow-600"></i>
                            <span className="text-yellow-700 font-medium">
                              {notification.data.achievement_name}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <div className="flex items-center gap-3">
                      {!notification.is_read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="text-xs text-blue-600 font-medium hover:underline"
                        >
                          Okundu işaretle
                        </button>
                      )}
                      
                      {notification.type === 'promotion' && notification.data?.business_id && (
                        <button className="text-xs bg-blue-500 text-white px-3 py-1 rounded-full font-medium hover:bg-blue-600">
                          Detayları Gör
                        </button>
                      )}

                      {notification.data?.action_url && (
                        <Link 
                          href={notification.data.action_url}
                          className="text-xs bg-green-500 text-white px-3 py-1 rounded-full font-medium hover:bg-green-600"
                        >
                          Git
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100">
        <div className="grid grid-cols-5 py-2">
          <Link href="/" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-home-line text-xl"></i>
            <span className="text-xs mt-1">Ana Sayfa</span>
          </Link>
          <Link href="/explore" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-compass-line text-xl"></i>
            <span className="text-xs mt-1">Keşfet</span>
          </Link>
          <Link href="/map" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-map-line text-xl"></i>
            <span className="text-xs mt-1">Harita</span>
          </Link>
          <Link href="/favorites" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-heart-line text-xl"></i>
            <span className="text-xs mt-1">Favoriler</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-user-line text-xl"></i>
            <span className="text-xs mt-1">Profil</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
