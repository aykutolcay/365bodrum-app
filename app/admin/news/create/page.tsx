'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function CreateNewsPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    category: 'announcement',
    priority: 'medium',
    readTime: '3 dk',
    tags: '',
    isPublished: true,
    isFeatured: false,
    imagePrompt: ''
  });

  useEffect(() => {
    checkAdmin();
  }, []);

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const generateImageUrl = (prompt: string) => {
    if (!prompt.trim()) return '';
    const cleanPrompt = prompt.replace(/[^a-zA-Z0-9\s,.-]/g, '').trim();
    return `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28cleanPrompt%29%7D%2C%20news%20article%20illustration%2C%20professional%20journalism%2C%20modern%20design&width=400&height=250&seq=news${Date.now()}&orientation=landscape`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.summary.trim() || !formData.content.trim()) {
      alert('Lütfen tüm zorunlu alanları doldurun');
      return;
    }

    setSaving(true);
    try {
      const imageUrl = formData.imagePrompt ? generateImageUrl(formData.imagePrompt) : '';
      const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);

      const response = await fetch('/api/functions/manage-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'create_news',
          newsData: {
            title: formData.title.trim(),
            summary: formData.summary.trim(),
            content: formData.content.trim(),
            category: formData.category,
            priority: formData.priority,
            read_time: formData.readTime,
            tags: tagsArray,
            is_published: formData.isPublished,
            is_featured: formData.isFeatured,
            image_url: imageUrl,
            author: 'Bodrum QR Editör'
          }
        })
      });

      const result = await response.json();
      if (result.success) {
        alert('Haber başarıyla oluşturuldu!');
        window.location.href = '/admin/news';
      } else {
        alert(result.error || 'Haber oluşturulurken hata oluştu');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Haber oluşturulurken hata oluştu');
    } finally {
      setSaving(false);
    }
  };

  const categories = [
    { id: 'announcement', name: 'Duyuru' },
    { id: 'tourism', name: 'Turizm' },
    { id: 'culture', name: 'Kültür' },
    { id: 'business', name: 'İşletme' },
    { id: 'events', name: 'Etkinlik' }
  ];

  const priorities = [
    { id: 'high', name: 'Yüksek (Acil)' },
    { id: 'medium', name: 'Orta' },
    { id: 'low', name: 'Düşük' }
  ];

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
            <Link href="/admin/news" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Yeni Haber Ekle</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4">
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Başlık *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Haber başlığı..."
                className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Özet *
              </label>
              <textarea
                name="summary"
                value={formData.summary}
                onChange={handleInputChange}
                placeholder="Haber özeti (ana sayfada görünecek)..."
                className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none"
                required
              />
            </div>

            {/* Content */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                İçerik *
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                placeholder="Haber detay içeriği..."
                className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                required
              />
            </div>

            {/* Image Prompt */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Görsel Açıklaması
              </label>
              <input
                type="text"
                name="imagePrompt"
                value={formData.imagePrompt}
                onChange={handleInputChange}
                placeholder="Habere uygun görsel açıklaması (örn: Marina konser sahne)"
                className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                AI ile otomatik görsel oluşturulacak. Boş bırakabilirsiniz.
              </p>
            </div>

            {/* Category & Priority */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kategori
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Öncelik
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                  className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {priorities.map(pri => (
                    <option key={pri.id} value={pri.id}>{pri.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Read Time & Tags */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Okuma Süresi
                </label>
                <input
                  type="text"
                  name="readTime"
                  value={formData.readTime}
                  onChange={handleInputChange}
                  placeholder="3 dk"
                  className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Etiketler
                </label>
                <input
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleInputChange}
                  placeholder="etiket1, etiket2, etiket3"
                  className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Settings */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Yayın Ayarları</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="isPublished"
                    checked={formData.isPublished}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Hemen yayınla</span>
                </label>
                
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="isFeatured"
                    checked={formData.isFeatured}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Öne çıkarılsın</span>
                </label>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-3">
              <Link
                href="/admin/news"
                className="flex-1 bg-gray-100 text-gray-700 font-semibold py-4 rounded-xl text-center"
              >
                İptal
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-blue-500 text-white font-semibold py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Kaydediliyor...
                  </div>
                ) : (
                  'Haberi Kaydet'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}