
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useTranslation } from '../hooks/useTranslation';
import LanguageSelector from '../components/LanguageSelector';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    checkAdminStatus();
  }, []);

  const checkAdminStatus = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user && user.email === 'welcometobodruminfo@gmail.com') {
        setIsAdmin(true);
      }
    } catch (error) {
      console.error('Admin kontrol hatası:', error);
    }
  };

  const categories = [
    {
      id: 'restaurants',
      name: t('restaurants'),
      icon: 'ri-restaurant-line',
      color: 'bg-orange-100',
      iconColor: 'text-orange-600',
      href: '/restaurants',
      image: 'Elegant Mediterranean restaurant interior, Turkish cuisine, fine dining atmosphere, warm lighting, seaside terrace, luxury dining experience in Bodrum'
    },
    {
      id: 'hotels',
      name: t('hotels'),
      icon: 'ri-hotel-line',
      color: 'bg-purple-100',
      iconColor: 'text-purple-600',
      href: '/hotels',
      image: 'Luxury hotel in Bodrum, beautiful sea view, elegant architecture, white buildings, Mediterranean style, resort accommodation, hospitality'
    },
    {
      id: 'activities',
      name: t('activities'),
      icon: 'ri-sailboat-line',
      color: 'bg-blue-100',
      iconColor: 'text-blue-600',
      href: '/activities',
      image: 'Water sports activities in Bodrum, sailing boat, adventure tourism, Mediterranean sea, summer activities, boat tours, recreation'
    },
    {
      id: 'attractions',
      name: t('attractions'),
      icon: 'ri-map-pin-line',
      color: 'bg-green-100',
      iconColor: 'text-green-600',
      href: '/attractions',
      image: 'Bodrum Castle Saint Peter, historical landmarks, ancient ruins, cultural tourism, archaeological sites, Mediterranean heritage'
    },
    {
      id: 'neighborhoods',
      name: t('neighborhoods'),
      icon: 'ri-community-line',
      color: 'bg-teal-100',
      iconColor: 'text-teal-600',
      href: '/neighborhoods',
      image: 'Beautiful Bodrum neighborhoods, traditional white houses, coastal districts, residential areas, local communities, Mediterranean architecture'
    },
    {
      id: 'associations',
      name: t('associations'),
      icon: 'ri-group-line',
      color: 'bg-cyan-100',
      iconColor: 'text-cyan-600',
      href: '/associations',
      image: 'Community associations, non-profit organizations, social groups, cultural societies, local communities, volunteer groups, civic engagement'
    },
    {
      id: 'government',
      name: t('government'),
      icon: 'ri-government-line',
      color: 'bg-red-100',
      iconColor: 'text-red-600',
      href: '/government',
      image: 'Government buildings, public institutions, official services, administrative offices, civic centers, municipal buildings'
    },
    {
      id: 'real-estate',
      name: t('realEstate'),
      icon: 'ri-home-4-line',
      color: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      href: '/real-estate',
      image: 'Real estate properties in Bodrum, luxury villas, apartments with sea view, property investment, housing market, residential buildings'
    },
    {
      id: 'services',
      name: t('services'),
      icon: 'ri-tools-line',
      color: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
      href: '/services',
      image: 'Professional services, maintenance work, repair technicians, home improvement, skilled workers, service providers'
    },
    {
      id: 'healthcare',
      name: t('healthcare'),
      icon: 'ri-hospital-line',
      color: 'bg-pink-100',
      iconColor: 'text-pink-600',
      href: '/healthcare',
      image: 'Healthcare facilities, medical centers, hospitals, clinics, doctors, medical services, health and wellness'
    }
  ];

  // Daily News and Announcements Data
  const [dailyNews, setDailyNews] = useState([]);

  const loadDailyNews = async () => {
    try {
      const response = await fetch('/api/functions/manage-news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'get_published_news',
          category: 'all'
        })
      });

      const result = await response.json();
      if (result.success) {
        // Get latest 6 news, prioritize high priority news
        const sortedNews = result.news
          .sort((a: any, b: any) => {
            if (a.priority === 'high' && b.priority !== 'high') return -1;
            if (b.priority === 'high' && a.priority !== 'high') return 1;
            return new Date(b.publish_date).getTime() - new Date(a.publish_date).getTime();
          })
          .slice(0, 6);
        setDailyNews(sortedNews);
      }
    } catch (error) {
      console.error('Error loading daily news:', error);
    }
  };

  const discountOffers = [
    {
      id: 1,
      title: 'Sunset Restaurant',
      discount: '30%',
      description: 'Deniz ürünlerinde indirim',
      category: 'Restoran',
      expiry: '2024-02-15',
      image: 'Beautiful sunset restaurant, seafood dining, Mediterranean cuisine, terrace with sea view, golden hour lighting, romantic atmosphere, discount offer banner',
      originalPrice: '250₺',
      discountedPrice: '175₺',
      href: '/restaurants'
    },
    {
      id: 2,
      title: 'Bodrum Marina Hotel',
      discount: '25%',
      description: 'Hafta sonu konaklama',
      category: 'Otel',
      expiry: '2024-02-20',
      image: 'Luxury marina hotel, elegant lobby, sea view rooms, hospitality service, weekend special offer, discount promotion banner',
      originalPrice: '800₺',
      discountedPrice: '600₺',
      href: '/hotels'
    },
    {
      id: 3,
      title: 'Gümbet Spa Center',
      discount: '40%',
      description: 'Masaj ve wellness',
      category: 'Wellness',
      expiry: '2024-02-18',
      image: 'Relaxing spa center, massage therapy, wellness treatment, peaceful atmosphere, luxury spa interior, discount promotion',
      originalPrice: '300₺',
      discountedPrice: '180₺',
      href: '/services'
    },
    {
      id: 4,
      title: 'Adventure Tours',
      discount: '20%',
      description: 'Tekne turu paketi',
      category: 'Aktivite',
      expiry: '2024-02-25',
      image: 'Exciting boat tour, adventure activities, Mediterranean sea, sailing experience, group tours, discount offer',
      originalPrice: '150₺',
      discountedPrice: '120₺',
      href: '/attractions'
    }
  ];

  const featuredHighlights = [
    {
      id: 1,
      title: 'Bodrum Antik Tiyatro',
      type: 'featured',
      rating: 4.9,
      image: 'Ancient Bodrum amphitheater, historical ruins, archaeological site, stone seating, Mediterranean landscape, cultural heritage',
      badge: 'En Popüler',
      description: '2000 yıllık tarihi amfi tiyatro',
      href: '/attractions'
    },
    {
      id: 2,
      title: 'Ortakent Windsurfing',
      type: 'trending',
      rating: 4.7,
      image: 'Windsurfing in Ortakent, water sports, Mediterranean wind, adventure activity, colorful sails, beach sports',
      badge: 'Trend',
      description: 'Rüzgar sörfü deneyimi',
      href: '/activities'
    },
    {
      id: 3,
      title: 'Yalikavak Marina',
      type: 'premium',
      rating: 4.8,
      image: 'Luxury Yalikavak Marina, premium yachts, upscale shopping, fine dining, Mediterranean lifestyle, elegant harbor',
      badge: 'Premium',
      description: 'Lüks yacht marina ve alışveriş',
      href: '/attractions'
    },
    {
      id: 4,
      title: 'Bodrum Müze',
      type: 'cultural',
      rating: 4.6,
      image: 'Bodrum Museum of Underwater Archaeology, historical artifacts, cultural exhibits, educational experience, museum interior',
      badge: 'Kültürel',
      description: 'Sualtı arkeoloji müzesi',
      href: '/attractions'
    }
  ];

  const featuredPlaces = [
    {
      id: 1,
      name: 'Bodrum Kalesi',
      category: 'Tarihi Yer',
      rating: 4.8,
      image: 'Ancient Bodrum Castle Saint Peter, medieval stone fortress, turquoise sea background, historical architecture, sunny Mediterranean day, travel destination photography',
      description: 'Bodrum\'un en önemli tarihi yapısı',
      href: '/attractions'
    },
    {
      id: 2,
      name: 'Marina Yacht Club',
      category: 'Restoran',
      rating: 4.7,
      image: 'Elegant marina restaurant, yacht club dining, seaside terrace, fine dining with sea view, luxury atmosphere, Mediterranean cuisine',
      description: 'Deniz manzaralı lüks restoran',
      href: '/restaurants'
    },
    {
      id: 3,
      name: 'Gümbet Plajı',
      category: 'Plaj',
      rating: 4.6,
      image: 'Beautiful Gumbet Beach, crystal clear turquoise water, sandy beach, beach umbrellas, summer vacation, Mediterranean coastline',
      description: 'Bodrum\'un en popüler plajı',
      href: '/attractions'
    }
  ];

  const allSearchableItems = [
    ...categories.map(cat => ({ ...cat, type: 'category', searchText: `${cat.name}` })),
    ...discountOffers.map(offer => ({ ...offer, type: 'offer', searchText: `${offer.title} ${offer.description} ${offer.category}` })),
    ...featuredHighlights.map(highlight => ({ ...highlight, type: 'highlight', searchText: `${highlight.title} ${highlight.description} ${highlight.badge}` })),
    ...featuredPlaces.map(place => ({ ...place, type: 'place', searchText: `${place.name} ${place.category} ${place.description}` })),
    ...dailyNews.map(news => ({ ...news, type: 'news', searchText: `${news.title} ${news.summary} ${news.category}` }))
  ];

  const filteredSearchResults = searchQuery.trim() 
    ? allSearchableItems.filter(item =>
        item.searchText.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const getNewsIcon = (type) => {
    switch (type) {
      case 'announcement': return 'ri-megaphone-line';
      case 'traffic': return 'ri-car-line';
      case 'business': return 'ri-store-line';
      case 'environment': return 'ri-leaf-line';
      case 'culture': return 'ri-artboard-line';
      case 'utility': return 'ri-tools-line';
      default: return 'ri-information-line';
    }
  };

  const getNewsColor = (type, urgent) => {
    if (urgent) return 'bg-red-100 text-red-600';
    switch (type) {
      case 'announcement': return 'bg-blue-100 text-blue-600';
      case 'traffic': return 'bg-orange-100 text-orange-600';
      case 'business': return 'bg-green-100 text-green-600';
      case 'environment': return 'bg-emerald-100 text-emerald-600';
      case 'culture': return 'bg-purple-100 text-purple-600';
      case 'utility': return 'bg-yellow-100 text-yellow-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="font-['Pacifico'] text-2xl text-blue-600">365bodrum</div>
          </div>
          <div className="flex items-center gap-4">
            {isAdmin && (
              <Link href="/admin" className="relative">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <i className="ri-shield-check-line text-red-600"></i>
                </div>
              </Link>
            )}
            <LanguageSelector />
            <Link href="/notifications" className="relative">
              <i className="ri-notification-line text-xl text-gray-600"></i>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Link>
            <Link href="/profile">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="ri-user-line text-blue-600"></i>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="pb-20">
        {/* Welcome Section */}
        <div className="px-4 py-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{t('discoverBodrum')}</h1>
            <p className="text-gray-600">{t('bestPlaces')}</p>
          </div>

          {/* Admin Quick Access - Only visible to admin */}
          {isAdmin && (
            <div className="mb-6">
              <Link href="/admin" className="block bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl p-4 text-white shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <i className="ri-shield-check-line text-xl"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold">Admin Panel</h3>
                    <p className="text-sm opacity-90">Sistem yönetimi ve onay işlemleri</p>
                  </div>
                  <div className="ml-auto">
                    <i className="ri-arrow-right-line text-xl"></i>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <i className="ri-search-line text-gray-400"></i>
            </div>
            <input
              type="text"
              placeholder={t('searchBodrum')}
              value={searchQuery}
              onChange={handleSearch}
              className="w-full pl-10 pr-12 py-3 bg-white rounded-2xl shadow-sm border-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"
              >
                <i className="ri-close-line text-gray-500 text-sm"></i>
              </button>
            )}

            {/* Search Results Dropdown */}
            {searchQuery && filteredSearchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg border border-gray-100 z-50 max-h-80 overflow-y-auto">
                <div className="p-2">
                  <div className="text-xs text-gray-500 px-3 py-2 font-medium">
                    {filteredSearchResults.length} sonuç bulundu
                  </div>
                  {filteredSearchResults.map((item, index) => (
                    <div
                      key={`${item.type}-${item.id || index}`}
                      className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                      onClick={() => {
                        if (item.type === 'category') {
                          window.location.href = item.href;
                        } else if (item.type === 'offer') {
                          clearSearch();
                        } else {
                          clearSearch();
                        }
                      }}
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                        {item.type === 'category' && <i className={`${item.icon} text-gray-600`}></i>}
                        {item.type === 'offer' && <i className="ri-price-tag-3-line text-red-600"></i>}
                        {item.type === 'highlight' && <i className="ri-star-line text-orange-600"></i>}
                        {item.type === 'place' && <i className="ri-map-pin-line text-blue-600"></i>}
                        {item.type === 'news' && <i className="ri-news-line text-purple-600"></i>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-800 truncate">
                          {item.title || item.name}
                        </h4>
                        <p className="text-xs text-gray-500 truncate">
                          {item.description || item.category || item.summary}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.type === 'category' ? 'bg-blue-100 text-blue-600' :
                          item.type === 'offer' ? 'bg-red-100 text-red-600' :
                          item.type === 'highlight' ? 'bg-orange-100 text-orange-600' :
                          item.type === 'place' ? 'bg-green-100 text-green-600' :
                          'bg-purple-100 text-purple-600'
                        }`}>
                          {item.type === 'category' ? 'Kategori' :
                           item.type === 'offer' ? 'İndirim' :
                           item.type === 'highlight' ? 'Öne Çıkan' :
                           item.type === 'place' ? 'Mekan' :
                           'Haber'}
                        </span>
                      </div>
                    </div>
                  ))}
                  {filteredSearchResults.length === 6 && (
                    <div className="text-center py-3">
                      <Link 
                        href={`/explore?search=${encodeURIComponent(searchQuery)}`}
                        className="text-blue-600 text-sm font-medium hover:underline"
                        onClick={clearSearch}
                      >
                        Tüm sonuçları görüntüle →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* No Results */}
            {searchQuery && filteredSearchResults.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg border border-gray-100 z-50">
                <div className="p-4 text-center">
                  <i className="ri-search-line text-3xl text-gray-300 mb-2"></i>
                  <p className="text-sm text-gray-500">"{searchQuery}" için sonuç bulunamadı</p>
                  <p className="text-xs text-gray-400 mt-1">Farklı kelimeler deneyin</p>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="flex gap-3 mb-6">
            <Link href="/scan-qr" className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="ri-qr-scan-line text-xl"></i>
                </div>
                <div>
                  <h3 className="font-semibold">{t('scanQR')}</h3>
                  <p className="text-sm opacity-90">{t('earnDiscount')}</p>
                </div>
              </div>
            </Link>
            <Link href="/map" className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="ri-map-pin-line text-xl"></i>
                </div>
                <div>
                  <h3 className="font-semibold">{t('map')}</h3>
                  <p className="text-sm opacity-90">{t('nearbyDiscover')}</p>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Daily News and Announcements Section */}
        <div className="mb-6">
          <div className="px-4 mb-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">📰 Günlük Haberler</h2>
              <Link href="/news" className="text-blue-600 text-sm font-medium">
                Tümünü Gör
              </Link>
            </div>
          </div>
          <div className="flex gap-4 px-4 overflow-x-auto scrollbar-hide">
            {dailyNews.map((news) => (
              <Link key={news.id} href={news.href} className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="relative">
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28news.image%29%7D&width=320&height=140&seq=news-${news.id}&orientation=landscape`}
                    alt={news.title}
                    className="w-full h-36 object-cover object-top"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <div className={`w-8 h-8 ${getNewsColor(news.type, news.urgent)} rounded-full flex items-center justify-center`}>
                      <i className={`${getNewsIcon(news.type)} text-sm`}></i>
                    </div>
                    {news.urgent && (
                      <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <i className="ri-alarm-warning-line"></i>
                        ACİL
                      </div>
                    )}
                  </div>
                  <div className="absolute top-3 right-3 bg-black/50 text-white px-2 py-1 rounded text-xs">
                    {news.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                    <i className="ri-time-line"></i>
                    {new Date(news.date).toLocaleDateString('tr-TR')}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 text-sm mb-2 line-clamp-2">{news.title}</h3>
                  <p className="text-xs text-gray-600 mb-3 line-clamp-2">{news.summary}</p>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-1 rounded-full ${getNewsColor(news.type, false)}`}>
                      {news.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <i className="ri-eye-line"></i>
                      <span>Detay</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Discount Offers Section */}
        <div className="mb-6">
          <div className="px-4 mb-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">🎯 Özel İndirimler</h2>
              <Link href="/explore" className="text-red-600 text-sm font-medium">
                Tümünü Gör
              </Link>
            </div>
          </div>
          <div className="flex gap-4 px-4 overflow-x-auto scrollbar-hide">
            {discountOffers.map((offer) => (
              <Link key={offer.id} href={offer.href} className="flex-shrink-0 w-72 bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="relative">
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28offer.image%29%7D&width=280&height=160&seq=discount-${offer.id}&orientation=landscape`}
                    alt={offer.title}
                    className="w-full h-40 object-cover object-top"
                  />
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {offer.discount} İNDİRİM
                  </div>
                  <div className="absolute top-3 right-3 bg-black/50 text-white px-2 py-1 rounded text-xs">
                    {offer.category}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-1">{offer.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{offer.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-400 line-through">{offer.originalPrice}</span>
                      <span className="text-lg font-bold text-red-600">{offer.discountedPrice}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <i className="ri-time-line"></i>
                      <span>{new Date(offer.expiry).toLocaleDateString('tr-TR')}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Highlights Section */}
        <div className="mb-6">
          <div className="px-4 mb-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">⭐ Öne Çıkanlar</h2>
              <Link href="/explore" className="text-blue-600 text-sm font-medium">
                Tümünü Gör
              </Link>
            </div>
          </div>
          <div className="flex gap-4 px-4 overflow-x-auto scrollbar-hide">
            {featuredHighlights.map((highlight) => (
              <Link key={highlight.id} href={highlight.href} className="flex-shrink-0 w-64 bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="relative">
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28highlight.image%29%7D&width=250&height=140&seq=highlight-${highlight.id}&orientation=landscape`}
                    alt={highlight.title}
                    className="w-full h-36 object-cover object-top"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${
                      highlight.type === 'featured' ? 'bg-orange-500' :
                      highlight.type === 'trending' ? 'bg-pink-500' :
                      highlight.type === 'premium' ? 'bg-purple-500' :
                      'bg-blue-500'
                    }`}>
                      {highlight.badge}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 bg-black/50 text-white px-2 py-1 rounded flex items-center gap-1">
                    <i className="ri-star-fill text-yellow-400 text-xs"></i>
                    <span className="text-xs">{highlight.rating}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 text-sm mb-1">{highlight.title}</h3>
                  <p className="text-xs text-gray-600">{highlight.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="px-4 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">{t('categories')}</h2>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                <div className="relative h-32">
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28category.image%29%7D&width=180&height=130&seq=category-${category.id}&orientation=landscape`}
                    alt={category.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-3 left-3">
                    <div className={`w-8 h-8 ${category.color} rounded-full flex items-center justify-center mb-2`}>
                      <i className={`${category.icon} ${category.iconColor}`}></i>
                    </div>
                    <h3 className="text-white font-semibold text-sm">{category.name}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Business Portal */}
        <div className="px-4">
          <Link href="/business-portal" className="block bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <i className="ri-store-line text-xl"></i>
              </div>
              <div>
                <h3 className="font-semibold">{t('businessPortal')}</h3>
                <p className="text-sm opacity-90">{t('registerBusiness')}</p>
              </div>
              <div className="ml-auto">
                <i className="ri-arrow-right-line text-xl"></i>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100">
        <div className="grid grid-cols-5 py-2">
          <Link href="/" className="flex flex-col items-center py-2 text-blue-600">
            <i className="ri-home-fill text-xl"></i>
            <span className="text-xs mt-1">{t('home')}</span>
          </Link>
          <Link href="/explore" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-compass-line text-xl"></i>
            <span className="text-xs mt-1">{t('explore')}</span>
          </Link>
          <Link href="/map" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-map-line text-xl"></i>
            <span className="text-xs mt-1">{t('map')}</span>
          </Link>
          <Link href="/favorites" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-heart-line text-xl"></i>
            <span className="text-xs mt-1">{t('favorites')}</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-user-line text-xl"></i>
            <span className="text-xs mt-1">{t('profile')}</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
