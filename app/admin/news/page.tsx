'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface NewsItem {
  id: number;
  title: string;
  summary: string;
  content: string;
  image_url: string;
  category: string;
  author: string;
  publish_date: string;
  read_time: string;
  priority: 'high' | 'medium' | 'low';
  tags: string[];
  views: number;
  is_published: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export default function AdminNewsPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [stats, setStats] = useState<any>({});
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    checkAdmin();
  }, []);

  useEffect(() => {
    if (user) {
      loadNews();
      loadStats();
    }
  }, [user, selectedCategory]);

  const checkAdmin = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || user.email !== 'welcometobodruminfo@gmail.com') {
        window.location.href = '/auth/login';
        return;
      }
      setUser(user);
    } catch (error) {
      console.error('Error:', error);
      window.location.href = '/auth/login';
    } finally {
      setLoading(false);
    }
  };

  const loadNews = async () => {
    try {
      const response = await fetch('/api/functions/manage-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'get_all_news',
          category: selectedCategory
        })
      });

      const result = await response.json();
      if (result.success) {
        setNews(result.news);
      }
    } catch (error) {
      console.error('Error loading news:', error);
    }
  };

  const loadStats = async () => {
    try {
      const response = await fetch('/api/functions/manage-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'get_news_stats'
        })
      });

      const result = await response.json();
      if (result.success) {
        setStats(result.stats);
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleTogglePublish = async (newsId: number, isPublished: boolean) => {
    try {
      const response = await fetch('/api/functions/manage-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'toggle_publish',
          newsId: newsId,
          isPublished: !isPublished
        })
      });

      const result = await response.json();
      if (result.success) {
        await loadNews();
        await loadStats();
      } else {
        alert(result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('İşlem sırasında hata oluştu');
    }
  };

  const handleToggleFeatured = async (newsId: number, isFeatured: boolean) => {
    try {
      const response = await fetch('/api/functions/manage-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'toggle_featured',
          newsId: newsId,
          isFeatured: !isFeatured
        })
      });

      const result = await response.json();
      if (result.success) {
        await loadNews();
      } else {
        alert(result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('İşlem sırasında hata oluştu');
    }
  };

  const handleDeleteNews = async () => {
    if (!selectedNews) return;

    try {
      const response = await fetch('/api/functions/manage-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'delete_news',
          newsId: selectedNews.id
        })
      });

      const result = await response.json();
      if (result.success) {
        setShowDeleteModal(false);
        setSelectedNews(null);
        await loadNews();
        await loadStats();
      } else {
        alert(result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('İşlem sırasında hata oluştu');
    }
  };

  const categories = [
    { id: 'all', name: 'Tümü', icon: 'ri-news-line' },
    { id: 'announcement', name: 'Duyuru', icon: 'ri-megaphone-line' },
    { id: 'tourism', name: 'Turizm', icon: 'ri-map-2-line' },
    { id: 'culture', name: 'Kültür', icon: 'ri-palette-line' },
    { id: 'business', name: 'İşletme', icon: 'ri-building-line' },
    { id: 'events', name: 'Etkinlik', icon: 'ri-calendar-event-line' }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return 'Yüksek';
      case 'medium': return 'Orta';
      case 'low': return 'Düşük';
      default: return priority;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Haber Yönetimi</h1>
          </div>
          <Link href="/admin/news/create" className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg">
            <i className="ri-add-line mr-1"></i>
            Yeni Haber
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm">
            <div className="text-xl font-bold text-blue-600">{stats.total || 0}</div>
            <div className="text-xs text-gray-600">Toplam</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm">
            <div className="text-xl font-bold text-green-600">{stats.published || 0}</div>
            <div className="text-xs text-gray-600">Yayında</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm">
            <div className="text-xl font-bold text-orange-600">{stats.draft || 0}</div>
            <div className="text-xs text-gray-600">Taslak</div>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center shadow-sm">
            <div className="text-xl font-bold text-purple-600">{stats.totalViews || 0}</div>
            <div className="text-xs text-gray-600">Görüntüleme</div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-full whitespace-nowrap text-sm transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* News List */}
        <div className="space-y-4">
          {news.length === 0 ? (
            <div className="text-center py-8">
              <i className="ri-news-line text-4xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">Bu kategoride haber yok</p>
              <Link href="/admin/news/create" className="mt-4 inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg">
                <i className="ri-add-line mr-2"></i>
                İlk Haberi Ekle
              </Link>
            </div>
          ) : (
            news.map(item => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    {item.image_url && (
                      <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(item.priority)}`}>
                          {getPriorityText(item.priority)}
                        </span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          {categories.find(c => c.id === item.category)?.name}
                        </span>
                        {item.is_featured && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">
                            Öne Çıkan
                          </span>
                        )}
                        {!item.is_published && (
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-600 text-xs rounded-full">
                            Taslak
                          </span>
                        )}
                      </div>
                      
                      <h3 className="font-bold text-gray-800 mb-1 line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.summary}</p>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-3">
                          <span>{item.author}</span>
                          <span>{item.views} görüntülenme</span>
                          <span>{item.read_time}</span>
                        </div>
                        <span>{new Date(item.publish_date).toLocaleDateString('tr-TR')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleTogglePublish(item.id, item.is_published)}
                        className={`px-3 py-1 text-xs font-medium rounded-lg ${
                          item.is_published 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {item.is_published ? 'Yayından Kaldır' : 'Yayınla'}
                      </button>
                      
                      <button
                        onClick={() => handleToggleFeatured(item.id, item.is_featured)}
                        className={`px-3 py-1 text-xs font-medium rounded-lg ${
                          item.is_featured 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {item.is_featured ? 'Öne Çıkarma' : 'Öne Çıkar'}
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link 
                        href={`/admin/news/edit/${item.id}`}
                        className="w-8 h-8 flex items-center justify-center text-blue-600"
                      >
                        <i className="ri-edit-line"></i>
                      </Link>
                      <button
                        onClick={() => {
                          setSelectedNews(item);
                          setShowDeleteModal(true);
                        }}
                        className="w-8 h-8 flex items-center justify-center text-red-600"
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedNews && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-delete-bin-line text-2xl text-red-600"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Haberi Sil</h3>
              <p className="text-gray-600 text-sm">
                "{selectedNews.title}" başlıklı haber kalıcı olarak silinecek. Bu işlem geri alınamaz.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedNews(null);
                }}
                className="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl"
              >
                İptal
              </button>
              <button
                onClick={handleDeleteNews}
                className="flex-1 bg-red-500 text-white font-semibold py-3 rounded-xl"
              >
                Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}