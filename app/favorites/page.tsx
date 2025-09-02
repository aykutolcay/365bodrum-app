
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useTranslation } from '../../hooks/useTranslation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Business {
  id: string;
  business_name: string;
  business_type: string;
  address: string;
  phone: string;
  rating: number;
  review_count: number;
  image_url?: string;
}

interface Favorite {
  id: string;
  created_at: string;
  businesses: Business;
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const { t } = useTranslation();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setUser(user);
      loadFavorites();
    } else {
      setLoading(false);
    }
  };

  const loadFavorites = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/manage-favorites`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ action: 'list' })
      });

      const result = await response.json();
      if (result.success) {
        setFavorites(result.favorites);
      }
    } catch (error) {
      console.error('Favoriler yüklenirken hata:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (businessId: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/manage-favorites`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ 
          action: 'toggle',
          businessId: businessId
        })
      });

      const result = await response.json();
      if (result.success) {
        setFavorites(favorites.filter(fav => fav.businesses.id !== businessId));
      }
    } catch (error) {
      console.error('Favori çıkarılırken hata:', error);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex flex-col">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100 p-4 flex items-center justify-between fixed w-full top-0 z-10">
          <Link href="/" className="w-8 h-8 flex items-center justify-center">
            <i className="ri-arrow-left-line text-2xl text-gray-700"></i>
          </Link>
          <h1 className="text-lg font-semibold text-gray-800">{t('favorites')}</h1>
          <div className="w-8"></div>
        </div>

        {/* Login Required */}
        <div className="flex-1 flex flex-col justify-center items-center px-6 pt-20">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <i className="ri-heart-line text-3xl text-red-500"></i>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Giriş Yapın</h2>
          <p className="text-gray-600 text-center mb-6">
            Favorilerinizi görmek için önce giriş yapmanız gerekiyor
          </p>
          <Link 
            href="/auth/login"
            className="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium"
          >
            Giriş Yap
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100 p-4 flex items-center justify-between fixed w-full top-0 z-10">
        <Link href="/" className="w-8 h-8 flex items-center justify-center">
          <i className="ri-arrow-left-line text-2xl text-gray-700"></i>
        </Link>
        <h1 className="text-lg font-semibold text-gray-800">{t('favorites')}</h1>
        <div className="w-8"></div>
      </div>

      {/* Content */}
      <div className="pt-20 pb-24 px-4">
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-heart-line text-3xl text-gray-400"></i>
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Henüz Favori Yok</h2>
            <p className="text-gray-600 mb-6">
              Beğendiğiniz yerleri favorilere ekleyerek buradan kolayca ulaşabilirsiniz
            </p>
            <Link 
              href="/explore"
              className="inline-block bg-blue-500 text-white px-6 py-3 rounded-xl font-medium"
            >
              {t('explore')}
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                {favorites.length} Favori Mekan
              </h2>
              <p className="text-gray-600 text-sm">
                Beğendiğiniz yerler burada listeleniyor
              </p>
            </div>

            {favorites.map((favorite) => (
              <div key={favorite.id} className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden">
                    {favorite.businesses.image_url ? (
                      <img 
                        src={favorite.businesses.image_url} 
                        alt={favorite.businesses.business_name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <i className="ri-store-line text-2xl text-gray-400"></i>
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">
                          {favorite.businesses.business_name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-1">
                          {favorite.businesses.business_type}
                        </p>
                        <p className="text-xs text-gray-500">
                          {favorite.businesses.address}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFavorite(favorite.businesses.id)}
                        className="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-full"
                      >
                        <i className="ri-heart-fill text-lg"></i>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <i className="ri-star-fill text-yellow-400 text-sm"></i>
                          <span className="text-sm font-medium text-gray-700">
                            {favorite.businesses.rating.toFixed(1)}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          ({favorite.businesses.review_count} yorum)
                        </span>
                      </div>

                      <div className="flex gap-2">
                        {favorite.businesses.phone && (
                          <a
                            href={`tel:${favorite.businesses.phone}`}
                            className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-600 rounded-full"
                          >
                            <i className="ri-phone-line text-sm"></i>
                          </a>
                        )}
                        <Link
                          href={`/business/${favorite.businesses.id}`}
                          className="w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full"
                        >
                          <i className="ri-arrow-right-line text-sm"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="grid grid-cols-5 py-2">
          <Link href="/" className="flex flex-col items-center py-2">
            <i className="ri-home-line text-xl text-gray-400"></i>
            <span className="text-xs text-gray-400 mt-1">{t('home')}</span>
          </Link>
          <Link href="/explore" className="flex flex-col items-center py-2">
            <i className="ri-compass-line text-xl text-gray-400"></i>
            <span className="text-xs text-gray-400 mt-1">{t('explore')}</span>
          </Link>
          <Link href="/scan-qr" className="flex flex-col items-center py-2">
            <i className="ri-qr-scan-line text-xl text-gray-400"></i>
            <span className="text-xs text-gray-400 mt-1">QR Tara</span>
          </Link>
          <Link href="/favorites" className="flex flex-col items-center py-2">
            <i className="ri-heart-fill text-xl text-red-500"></i>
            <span className="text-xs text-red-500 mt-1">{t('favorites')}</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center py-2">
            <i className="ri-user-line text-xl text-gray-400"></i>
            <span className="text-xs text-gray-400 mt-1">{t('profile')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
