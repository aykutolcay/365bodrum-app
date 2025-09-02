'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function SocialPage() {
  const [user, setUser] = useState<any>(null);
  const [friends, setFriends] = useState<any[]>([]);
  const [friendRequests, setFriendRequests] = useState<any[]>([]);
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('feed');
  const router = useRouter();

  useEffect(() => {
    checkUserAndLoadData();
  }, []);

  const checkUserAndLoadData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/auth/login');
        return;
      }

      setUser(user);
      await Promise.all([
        loadFriends(user.id),
        loadFriendRequests(user.id),
        loadRecentActivities()
      ]);
    } catch (error) {
      console.error('Sosyal veriler yüklenirken hata:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadFriends = async (userId: string) => {
    // Mock data - gerçek implementasyonda Supabase'den gelecek
    const mockFriends = [
      {
        id: '1',
        name: 'Ayşe Yılmaz',
        avatar: 'AY',
        mutualFriends: 5,
        lastActivity: '2 saat önce',
        location: 'Bodrum Marina'
      },
      {
        id: '2',
        name: 'Mehmet Kaya',
        avatar: 'MK',
        mutualFriends: 8,
        lastActivity: '4 saat önce',
        location: 'Gümbet Plajı'
      },
      {
        id: '3',
        name: 'Zeynep Demir',
        avatar: 'ZD',
        mutualFriends: 3,
        lastActivity: '1 gün önce',
        location: 'Bodrum Kalesi'
      }
    ];
    setFriends(mockFriends);
  };

  const loadFriendRequests = async (userId: string) => {
    // Mock data
    const mockRequests = [
      {
        id: '1',
        name: 'Can Özkan',
        avatar: 'CO',
        mutualFriends: 2,
        requestDate: '1 gün önce'
      },
      {
        id: '2',
        name: 'Selin Arslan',
        avatar: 'SA',
        mutualFriends: 4,
        requestDate: '2 gün önce'
      }
    ];
    setFriendRequests(mockRequests);
  };

  const loadRecentActivities = async () => {
    // Mock data
    const mockActivities = [
      {
        id: '1',
        user: { name: 'Ayşe Yılmaz', avatar: 'AY' },
        type: 'review',
        content: 'Musto Bistro\'ya harika bir yorum yazdı',
        rating: 5,
        time: '2 saat önce',
        location: 'Musto Bistro'
      },
      {
        id: '2',
        user: { name: 'Mehmet Kaya', avatar: 'MK' },
        type: 'photo',
        content: 'Gümbet Plajı\'ndan muhteşem fotoğraflar paylaştı',
        photoCount: 3,
        time: '4 saat önce',
        location: 'Gümbet Plajı'
      },
      {
        id: '3',
        user: { name: 'Zeynep Demir', avatar: 'ZD' },
        type: 'checkin',
        content: 'Bodrum Kalesi\'ni ziyaret etti',
        time: '1 gün önce',
        location: 'Bodrum Kalesi'
      },
      {
        id: '4',
        user: { name: 'Ali Veli', avatar: 'AV' },
        type: 'favorite',
        content: 'Marina Restaurant\'ı favorilerine ekledi',
        time: '1 gün önce',
        location: 'Marina Restaurant'
      }
    ];
    setRecentActivities(mockActivities);
  };

  const acceptFriendRequest = async (requestId: string) => {
    setFriendRequests(prev => prev.filter(req => req.id !== requestId));
    // Gerçek implementasyonda Supabase'e istek gönderilecek
  };

  const rejectFriendRequest = async (requestId: string) => {
    setFriendRequests(prev => prev.filter(req => req.id !== requestId));
    // Gerçek implementasyonda Supabase'e istek gönderilecek
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'review': return 'ri-star-fill';
      case 'photo': return 'ri-camera-fill';
      case 'checkin': return 'ri-map-pin-fill';
      case 'favorite': return 'ri-heart-fill';
      default: return 'ri-information-fill';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'review': return 'bg-yellow-100 text-yellow-600';
      case 'photo': return 'bg-green-100 text-green-600';
      case 'checkin': return 'bg-blue-100 text-blue-600';
      case 'favorite': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Sosyal akış yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/profile" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Sosyal</h1>
          </div>
          <Link href="/social/search" className="w-8 h-8 flex items-center justify-center">
            <i className="ri-search-line text-xl text-gray-600"></i>
          </Link>
        </div>
      </nav>

      {/* Tab Navigation */}
      <div className="pt-16">
        <div className="px-4 py-3">
          <div className="bg-white rounded-2xl shadow-sm p-1 flex">
            <button
              onClick={() => setActiveTab('feed')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-xl transition-colors ${
                activeTab === 'feed' 
                  ? 'bg-blue-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <i className="ri-news-line mr-2"></i>
              Akış
            </button>
            <button
              onClick={() => setActiveTab('friends')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-xl transition-colors ${
                activeTab === 'friends' 
                  ? 'bg-blue-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <i className="ri-group-line mr-2"></i>
              Arkadaşlar
            </button>
            <button
              onClick={() => setActiveTab('requests')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-xl transition-colors relative ${
                activeTab === 'requests' 
                  ? 'bg-blue-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <i className="ri-user-add-line mr-2"></i>
              İstekler
              {friendRequests.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {friendRequests.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-20">
        {activeTab === 'feed' && (
          <div className="space-y-4">
            {/* Create Post */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {user.user_metadata?.full_name?.split(' ').map((n: string) => n[0]).join('') || 'U'}
                  </span>
                </div>
                <button className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-left text-gray-600">
                  Bodrum deneyiminizi paylaşın...
                </button>
                <button className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <i className="ri-camera-line text-white"></i>
                </button>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="bg-white rounded-2xl shadow-sm p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-semibold">
                        {activity.user.avatar}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-800">
                          {activity.user.name}
                        </span>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
                          <i className={`${getActivityIcon(activity.type)} text-xs`}></i>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 text-sm mb-2">
                        {activity.content}
                      </p>
                      
                      {activity.rating && (
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <i
                              key={i}
                              className={`ri-star-fill text-sm ${
                                i < activity.rating ? 'text-yellow-400' : 'text-gray-300'
                              }`}
                            ></i>
                          ))}
                        </div>
                      )}
                      
                      {activity.photoCount && (
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex -space-x-2">
                            {[...Array(Math.min(activity.photoCount, 3))].map((_, i) => (
                              <div
                                key={i}
                                className="w-8 h-8 bg-gray-200 rounded border-2 border-white"
                                style={{
                                  backgroundImage: `url(https://readdy.ai/api/search-image?query=Beautiful%20Bodrum%20location%20$%7Bactivity.location%7D%20scenic%20view&width=100&height=100&seq=${activity.id}-${i}&orientation=squarish)`,
                                  backgroundSize: 'cover',
                                  backgroundPosition: 'center'
                                }}
                              ></div>
                            ))}
                          </div>
                          {activity.photoCount > 3 && (
                            <span className="text-xs text-gray-600">
                              +{activity.photoCount - 3} foto
                            </span>
                          )}
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <i className="ri-map-pin-line"></i>
                            {activity.location}
                          </span>
                          <span>{activity.time}</span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <button className="flex items-center gap-1 text-gray-500 hover:text-red-500">
                            <i className="ri-heart-line"></i>
                            <span>12</span>
                          </button>
                          <button className="flex items-center gap-1 text-gray-500 hover:text-blue-500">
                            <i className="ri-message-line"></i>
                            <span>3</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'friends' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <i className="ri-group-line text-blue-600"></i>
                Arkadaşlarım ({friends.length})
              </h3>
              
              <div className="space-y-3">
                {friends.map((friend) => (
                  <div key={friend.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {friend.avatar}
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{friend.name}</h4>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <span>{friend.mutualFriends} ortak arkadaş</span>
                        <span>•</span>
                        <span>{friend.lastActivity}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-blue-600">
                        <i className="ri-map-pin-line"></i>
                        {friend.location}
                      </div>
                    </div>
                    
                    <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <i className="ri-message-line text-gray-600"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="space-y-4">
            {friendRequests.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-user-add-line text-2xl text-gray-400"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Arkadaşlık İsteği Yok
                </h3>
                <p className="text-gray-600">
                  Henüz arkadaşlık isteğiniz bulunmuyor
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm p-4">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <i className="ri-user-add-line text-blue-600"></i>
                  Arkadaşlık İstekleri ({friendRequests.length})
                </h3>
                
                <div className="space-y-4">
                  {friendRequests.map((request) => (
                    <div key={request.id} className="border border-gray-100 rounded-xl p-3">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold">
                            {request.avatar}
                          </span>
                        </div>
                        
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{request.name}</h4>
                          <div className="flex items-center gap-3 text-sm text-gray-600">
                            <span>{request.mutualFriends} ortak arkadaş</span>
                            <span>•</span>
                            <span>{request.requestDate}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => acceptFriendRequest(request.id)}
                          className="flex-1 bg-blue-500 text-white py-2 rounded-xl font-medium"
                        >
                          Kabul Et
                        </button>
                        <button
                          onClick={() => rejectFriendRequest(request.id)}
                          className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-xl font-medium"
                        >
                          Reddet
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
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