'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface NewsDetailProps {
  newsId: string;
}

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

export default function NewsDetail({ newsId }: NewsDetailProps) {
  const [news, setNews] = useState<NewsItem | null>(null);
  const [relatedNews, setRelatedNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (newsId) {
      loadNewsDetail();
    }
  }, [newsId]);

  const loadNewsDetail = async () => {
    try {
      // Get specific news item
      const response = await fetch('/api/functions/manage-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'get_news_by_id',
          newsId: parseInt(newsId)
        })
      });

      const result = await response.json();
      if (result.success) {
        setNews(result.news);
        
        // Load related news
        loadRelatedNews(result.news.category);
      }
    } catch (error) {
      console.error('Error loading news detail:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadRelatedNews = async (category: string) => {
    try {
      const response = await fetch('/api/functions/manage-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'get_published_news',
          category: category
        })
      });

      const result = await response.json();
      if (result.success) {
        // Filter out current news and take first 3
        const filtered = result.news.filter((item: NewsItem) => item.id !== newsId).slice(0, 3);
        setRelatedNews(filtered);
      }
    } catch (error) {
      console.error('Error loading related news:', error);
    }
  };

  const getCategoryName = (category: string) => {
    const categories = {
      'announcement': 'Duyuru',
      'tourism': 'Turizm',
      'culture': 'Kültür',
      'business': 'İşletme',
      'events': 'Etkinlik'
    };
    return categories[category] || category;
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return 'Yüksek Öncelik';
      case 'medium': return 'Orta Öncelik';
      case 'low': return 'Düşük Öncelik';
      default: return '';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Haber yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!news) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-error-warning-line text-4xl text-gray-300 mb-4"></i>
          <p className="text-gray-500">Haber bulunamadı</p>
          <Link href="/news" className="mt-4 text-blue-600">Haberlere dön</Link>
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
            <Link href="/news" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">Haber Detayı</h1>
            <button className="w-8 h-8 flex items-center justify-center">
              <i className="ri-share-line text-xl text-gray-700"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* News Article */}
          <article className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
            {/* Image */}
            {news.image_url && (
              <div className="relative h-64">
                <img
                  src={news.image_url}
                  alt={news.title}
                  className="w-full h-full object-cover"
                />
                {news.priority === 'high' && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-red-600 text-white text-xs font-medium rounded-full">
                      Acil Duyuru
                    </span>
                  </div>
                )}
                {news.is_featured && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                      Öne Çıkan
                    </span>
                  </div>
                )}
              </div>
            )}

            <div className="p-6">
              {/* Meta Information */}
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                  {getCategoryName(news.category)}
                </span>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getPriorityColor(news.priority)}`}>
                  {getPriorityText(news.priority)}
                </span>
                <span className="text-sm text-gray-500">{news.read_time}</span>
              </div>

              {/* Title */}
              <h1 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
                {news.title}
              </h1>

              {/* Author & Date Info */}
              <div className="flex items-center justify-between py-3 mb-6 border-y border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-user-line text-blue-600"></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{news.author}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(news.publish_date).toLocaleDateString('tr-TR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{news.views} görüntülenme</p>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <p className="text-gray-700 font-medium leading-relaxed">
                  {news.summary}
                </p>
              </div>

              {/* Content */}
              <div className="prose prose-gray max-w-none">
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {news.content}
                </div>
              </div>

              {/* Tags */}
              {news.tags && news.tags.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-sm text-gray-600 mb-3">Etiketler:</p>
                  <div className="flex flex-wrap gap-2">
                    {news.tags.map((tag, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>

          {/* Related News */}
          {relatedNews.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">İlgili Haberler</h2>
              <div className="space-y-4">
                {relatedNews.map((item) => (
                  <Link key={item.id} href={`/news/${item.id}`} className="block">
                    <div className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="flex gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                              {getCategoryName(item.category)}
                            </span>
                            <span className="text-xs text-gray-500">{item.read_time}</span>
                          </div>
                          <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2">
                            {item.title}
                          </h3>
                          <p className="text-gray-600 text-sm line-clamp-2">
                            {item.summary}
                          </p>
                          <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                            <span>{item.author}</span>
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
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}