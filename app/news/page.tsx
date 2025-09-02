'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface NewsItem {
  id: string;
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
  is_featured: boolean;
}

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, [selectedCategory]);

  const loadNews = async () => {
    try {
      const response = await fetch('/api/functions/manage-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'get_published_news',
          category: selectedCategory
        })
      });

      const result = await response.json();
      if (result.success) {
        setNewsItems(result.news);
      }
    } catch (error) {
      console.error('Error loading news:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', name: 'Tümü', count: newsItems.length },
    { id: 'announcement', name: 'Duyuru', count: newsItems.filter(n => n.category === 'announcement').length },
    { id: 'tourism', name: 'Turizm', count: newsItems.filter(n => n.category === 'tourism').length },
    { id: 'culture', name: 'Kültür', count: newsItems.filter(n => n.category === 'culture').length },
    { id: 'business', name: 'İşletme', count: newsItems.filter(n => n.category === 'business').length },
    { id: 'events', name: 'Etkinlik', count: newsItems.filter(n => n.category === 'events').length }
  ];

  const filteredNews = newsItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const urgentNews = filteredNews.filter(item => item.priority === 'high');
  const featuredNews = filteredNews.find(item => item.is_featured) || filteredNews[0];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Haberler yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow-sm z-40">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">Haberler</h1>
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-notification-line text-xl text-blue-600"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-16 px-4">
        <div className="max-w-md mx-auto">
          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Haberlerde ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Urgent News */}
          {urgentNews.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <h2 className="text-lg font-semibold text-gray-900">Önemli Duyurular</h2>
              </div>
              <div className="space-y-3">
                {urgentNews.slice(0, 2).map((item) => (
                  <Link key={item.id} href={`/news/${item.id}`} className="block">
                    <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-red-500">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-red-100 text-red-600 text-xs font-medium rounded-full">
                          Acil
                        </span>
                        <span className="text-xs text-gray-500">{item.read_time}</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-500">{item.views} görüntülenme</span>
                      </div>
                      <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {item.summary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Categories */}
          <div className="mb-6">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 border border-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* Featured News */}
          {featuredNews && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Öne Çıkan Haber</h2>
              <Link href={`/news/${featuredNews.id}`} className="block">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                  {featuredNews.image_url && (
                    <div className="relative h-48">
                      <img
                        src={featuredNews.image_url}
                        alt={featuredNews.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                          Öne Çıkan
                        </span>
                      </div>
                      <div className="absolute bottom-3 right-3 bg-black/50 text-white px-2 py-1 rounded text-xs">
                        {featuredNews.views} görüntülenme
                      </div>
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        {categories.find(c => c.id === featuredNews.category)?.name}
                      </span>
                      <span className="text-xs text-gray-500">{featuredNews.read_time}</span>
                    </div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {featuredNews.title}
                    </h2>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {featuredNews.summary}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{featuredNews.author}</span>
                      <span>{new Date(featuredNews.publish_date).toLocaleDateString('tr-TR')}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* News List */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">
              {filteredNews.length === 0 ? 'Haber Bulunamadı' : 'Tüm Haberler'}
            </h2>
            {filteredNews.length === 0 ? (
              <div className="text-center py-8">
                <i className="ri-news-line text-4xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">Bu kategoride haber bulunmuyor</p>
              </div>
            ) : (
              filteredNews.slice(1).map((item) => (
                <Link key={item.id} href={`/news/${item.id}`} className="block">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                            {categories.find(c => c.id === item.category)?.name}
                          </span>
                          {item.priority === 'high' && (
                            <span className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full">
                              Önemli
                            </span>
                          )}
                          <span className="text-xs text-gray-500">{item.read_time}</span>
                        </div>
                        <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {item.summary}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center gap-2">
                            <span>{item.author}</span>
                            <span>•</span>
                            <span>{item.views} görüntülenme</span>
                          </div>
                          <span>{new Date(item.publish_date).toLocaleDateString('tr-TR')}</span>
                        </div>
                      </div>
                      {item.image_url && (
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={item.image_url}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}