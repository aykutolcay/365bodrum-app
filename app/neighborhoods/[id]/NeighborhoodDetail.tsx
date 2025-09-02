'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useTranslation } from '../../../hooks/useTranslation';

interface NeighborhoodDetailProps {
  neighborhoodId: string;
}

export default function NeighborhoodDetail({ neighborhoodId }: NeighborhoodDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [neighborhood, setNeighborhood] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  const neighborhoodsData = {
    '1': {
      id: 1,
      name: 'Bodrum Merkez',
      description: 'Kale ve marina çevresindeki tarihi merkez',
      type: 'Merkez',
      population: '~15,000',
      features: ['Tarihi Alan', 'Marina', 'Alışveriş'],
      attractions: ['Bodrum Kalesi', 'Marina', 'Çarşı'],
      coordinates: '37.0344, 27.4305',
      area: '15.2 km²',
      foundedYear: 'Antik Çağ',
      images: [
        'Bodrum city center panoramic view, historic castle prominently featured, marina with boats, white traditional houses, Mediterranean architecture, busy town center atmosphere, crystal clear turquoise sea, ancient fortress walls, vibrant market area',
        'Bodrum Marina luxury yachts, expensive boats docked, waterfront restaurants, palm trees, sunset lighting, exclusive marina lifestyle, Mediterranean elegance, high-end tourism, sophisticated harbor atmosphere',
        'Bodrum Castle Saint Peter interior courtyard, medieval stone architecture, historical museum displays, ancient artifacts, fortress walls, archaeological significance, cultural heritage site, tourist destination',
        'Bodrum old town streets, traditional white houses, narrow cobblestone paths, bougainvillea flowers, authentic Mediterranean village atmosphere, local shops, charming architecture, peaceful residential area'
      ],
      detailedInfo: {
        history: 'Bodrum Merkez, antik çağda Halikarnassos adıyla bilinen tarihi bir yerleşim yeridir. Dünyanın Yedi Harikasından biri olan Mausoleum burada yer almaktaydı. Ortaçağda Rodos Şövalyeleri tarafından inşa edilen Bodrum Kalesi, günümüzde şehrin simgesi haline gelmiştir.',
        culture: 'Bodrum Merkez, Türkiyenin en önemli turizm merkezlerinden biridir. Yazarlar, sanatçılar ve entelektüeller tarafından uzun yıllardır tercih edilen bu bölge, zengin kültürel yaşamıyla dikkat çeker. Cevat Şakir Kabaağaçlı (Halikarnas Balıkçısı) burada yaşamış ve eserlerini vermiştir.',
        economy: 'Turizm, denizcilik ve balıkçılık bölgenin ana ekonomik faaliyetleridir. Marina, lüks yat turizmi için önemli bir merkez konumundadır. Ayrıca el sanatları, takı tasarımı ve yerel ürünler de ekonomiye katkı sağlamaktadır.',
        lifestyle: 'Bodrum Merkez, dinamik ve kozmopolit bir yaşam tarzı sunar. Gece hayatı, kültürel etkinlikler ve festival organizasyonları yıl boyunca devam eder. Yerel halk misafirperverliği ile ünlüdür ve geleneksel Ege yaşam tarzını modern turizm anlayışıyla harmanlayarak sürdürür.'
      },
      restaurants: [
        { name: 'Musto Bistro', rating: 4.8, cuisine: 'Modern Türk' },
        { name: 'Limon Gümüşlük', rating: 4.7, cuisine: 'Deniz Ürünleri' },
        { name: 'Marina Yacht Club', rating: 4.6, cuisine: 'İtalyan' }
      ],
      hotels: [
        { name: 'The Marmara Bodrum', rating: 4.9, category: 'Lüks' },
        { name: 'Kempinski Hotel Barbaros Bay', rating: 4.8, category: 'Resort' },
        { name: 'Caresse Resort', rating: 4.7, category: 'Spa & Wellness' }
      ],
      activities: [
        'Bodrum Kalesi ziyareti',
        'Marina yürüyüşü',
        'Sualtı Arkeoloji Müzesi',
        'Çarşı alışverişi',
        'Tekne turları',
        'Gece hayatı'
      ]
    },
    '2': {
      id: 2,
      name: 'Gümbet',
      description: 'Popüler plaj ve gece hayatı merkezi',
      type: 'Sahil',
      population: '~8,000',
      features: ['Plaj', 'Gece Hayatı', 'Su Sporları'],
      attractions: ['Gümbet Plajı', 'Beach Barlar', 'Su Sporları'],
      coordinates: '37.0256, 27.4089',
      area: '8.5 km²',
      foundedYear: '1960lar',
      images: [
        'Gumbet beach panoramic view, golden sandy shoreline, crystal clear turquoise water, beach umbrellas and sunbeds, mountain backdrop, popular resort atmosphere, Mediterranean coastline, vibrant beach life',
        'Gumbet nightlife scene, beach bars with colorful lights, young people dancing, DJ booth, cocktail service, party atmosphere, summer evening entertainment, energetic beach club environment',
        'Gumbet water sports activities, jet skiing, parasailing, banana boat rides, water skiing, active beach recreation, adventure tourism, clear blue sea, exciting water adventures',
        'Gumbet beachfront hotels, modern resort buildings, palm trees, swimming pools, luxury accommodation, tourist facilities, comfortable beach vacation, Mediterranean hospitality'
      ],
      detailedInfo: {
        history: 'Gümbet, 1960lı yıllarda turizmin gelişmesiyle birlikte küçük bir balıkçı köyünden modern bir tatil beldesine dönüşmüştür. İsmi, körfezin şeklinden dolayı kubbeyi andırmasından gelmektedir.',
        culture: 'Gümbet, genç turistlerin ve parti severlerin merkezi haline gelmiştir. Uluslararası bir atmosfere sahip olan bölge, farklı kültürlerden insanları bir araya getirir. Müzik festivalleri ve beach party organizasyonları düzenli olarak yapılır.',
        economy: 'Turizm sektörü tamamen bölgenin ekonomisine hakimdir. Oteller, restoranlar, barlar ve su sporları işletmeleri ana gelir kaynaklarıdır. Mevsimlik istihdam yoğundur ve yerli halk büyük oranda turizm sektöründe çalışır.',
        lifestyle: 'Gümbet, aktif ve eğlenceli bir yaşam tarzı sunar. Gündüzleri plaj aktiviteleri, akşamları ise canlı gece hayatı ile geçer. Bölge, özgür ve rahat bir tatil anlayışını benimser. Spor ve eğlence aktiviteleri 24 saat devam eder.'
      },
      restaurants: [
        { name: 'Kosem Restaurant', rating: 4.5, cuisine: 'Türk Mutfağı' },
        { name: 'Neyzen Tevfik', rating: 4.6, cuisine: 'Balık & Et' },
        { name: 'Mandarin Oriental', rating: 4.4, cuisine: 'Uluslararası' }
      ],
      hotels: [
        { name: 'Greenpark Gümbet', rating: 4.3, category: 'Aile Oteli' },
        { name: 'Golden Age Hotel', rating: 4.2, category: 'Butik' },
        { name: 'Club Shark Hotel', rating: 4.1, category: 'Parti Oteli' }
      ],
      activities: [
        'Plaj keyfi',
        'Su sporları',
        'Beach party',
        'Jet-ski turu',
        'Parasailing',
        'Gece kulüpleri'
      ]
    },
    '3': {
      id: 3,
      name: 'Bitez',
      description: 'Sakin plaj kasabası ve rüzgar sörfü merkezi',
      type: 'Sahil',
      population: '~5,000',
      features: ['Sakin Plaj', 'Windsurf', 'Aile Dostu'],
      attractions: ['Bitez Plajı', 'Windsurf Merkezi', 'Balık Restoranları'],
      coordinates: '37.0156, 27.3856',
      area: '12.3 km²',
      foundedYear: '1950ler',
      images: [
        'Bitez peaceful bay with calm turquoise waters, windsurfing boards and sails, gentle waves, family-friendly beach atmosphere, natural surroundings, tranquil Mediterranean coastline, serene vacation spot',
        'Bitez windsurfing center, colorful sails on water, professional instruction, wind sports equipment, active water recreation, sailing lessons, beautiful bay backdrop, adventure sports facility',
        'Bitez traditional fish restaurants, waterfront dining, fresh seafood displays, authentic Turkish cuisine, local fishing boats, seaside tavernas, Mediterranean dining experience, sunset views',
        'Bitez residential area, traditional white houses, local neighborhood life, peaceful streets, family homes, authentic Turkish village atmosphere, community living, quiet lifestyle'
      ],
      detailedInfo: {
        history: 'Bitez, geleneksel bir Bodrum köyü olarak başlamış, 1980lerden itibaren sakin bir tatil destinasyonu haline gelmiştir. Rüzgar sörfü sporunda Türkiyenin önemli merkezlerinden biri olmuştur.',
        culture: 'Bitez, sakin ve otantik Ege kültürünü yaşatan bir bölgedir. Yerel balıkçılık gelenekleri hala devam etmektedir. Su sporları kültürü gelişmiş olup, uluslararası rüzgar sörfü yarışmaları düzenlenir.',
        economy: 'Turizm yanında balıkçılık da önemli bir geçim kaynağıdır. Küçük aile işletmeleri, pansiyon ve restoranlar ekonominin temelini oluşturur. Rüzgar sörfü okulu ve ekipman kiralama işletmeleri de gelir sağlar.',
        lifestyle: 'Bitez, huzurlu ve doğayla iç içe bir yaşam tarzı sunar. Aileler için ideal olan bölge, stresiz tatil imkanı sağlar. Yerel halk sıcakkanlı ve misafirperverdir. Slow-life felsefesini benimseyen bir topluluk yaşar.'
      },
      restaurants: [
        { name: 'Bitez Han', rating: 4.7, cuisine: 'Ev Yemekleri' },
        { name: 'Orfoz Restaurant', rating: 4.6, cuisine: 'Deniz Ürünleri' },
        { name: 'Doyum Balık', rating: 4.5, cuisine: 'Balık Spesiyalleri' }
      ],
      hotels: [
        { name: 'Hapimag Resort', rating: 4.4, category: 'Aile Resort' },
        { name: 'Bitez Garden Life', rating: 4.3, category: 'Butik Otel' },
        { name: 'Club Marvy', rating: 4.2, category: 'Su Sporları Oteli' }
      ],
      activities: [
        'Rüzgar sörfü',
        'Aile plaj keyfi',
        'Balık yeme turu',
        'Köy gezisi',
        'Doğa yürüyüşü',
        'Fotoğrafçılık'
      ]
    }
  };

  useEffect(() => {
    const data = neighborhoodsData[neighborhoodId];
    if (data) {
      setNeighborhood(data);
    }
    setLoading(false);
  }, [neighborhoodId]);

  const nextImage = () => {
    if (neighborhood?.images) {
      setCurrentImageIndex((prev) => 
        prev === neighborhood.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (neighborhood?.images) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? neighborhood.images.length - 1 : prev - 1
      );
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

  if (!neighborhood) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-map-line text-4xl text-gray-300 mb-4"></i>
          <h3 className="text-lg font-medium text-gray-600 mb-2">Mahalle Bulunamadı</h3>
          <Link href="/neighborhoods" className="text-blue-600 font-medium">
            Mahallelere Dön
          </Link>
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
            <Link href="/neighborhoods" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">{neighborhood.name}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
              <i className="ri-bookmark-line text-gray-600 text-sm"></i>
            </button>
            <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
              <i className="ri-share-line text-gray-600 text-sm"></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-8">
        {/* Image Slider */}
        <div className="relative h-64 mb-4">
          <div className="w-full h-full overflow-hidden">
            <img
              src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28neighborhood.images%5BcurrentImageIndex%5D%29%7D&width=375&height=256&seq=neighborhood-detail-${neighborhood.id}-${currentImageIndex}&orientation=landscape`}
              alt={neighborhood.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
          
          {/* Navigation Arrows */}
          <button 
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center"
          >
            <i className="ri-arrow-left-line"></i>
          </button>
          <button 
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center"
          >
            <i className="ri-arrow-right-line"></i>
          </button>

          {/* Image Indicators */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {neighborhood.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  currentImageIndex === index ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>

          {/* Type Badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 backdrop-blur-sm text-xs font-medium px-3 py-1 rounded-full text-gray-700">
              {neighborhood.type}
            </span>
          </div>
        </div>

        <div className="px-4">
          {/* Basic Info */}
          <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">{neighborhood.name}</h2>
                <p className="text-gray-600">{neighborhood.description}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">{neighborhood.population}</div>
                <div className="text-xs text-gray-500">Nüfus</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-green-600">{neighborhood.area}</div>
                <div className="text-xs text-gray-500">Alan</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-orange-600">{neighborhood.foundedYear}</div>
                <div className="text-xs text-gray-500">Kuruluş</div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-4">
              <h4 className="font-medium text-gray-800 mb-2">Özellikler</h4>
              <div className="flex flex-wrap gap-2">
                {neighborhood.features.map((feature, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <i className="ri-map-pin-line text-blue-600"></i>
              <span>{neighborhood.coordinates}</span>
              <Link 
                href={`/map?location=${encodeURIComponent(neighborhood.name)}`}
                className="text-blue-600 font-medium ml-auto"
              >
                Haritada Gör
              </Link>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Mahalle Hakkında</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <i className="ri-time-line text-blue-600"></i>
                  Tarihçe
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">{neighborhood.detailedInfo.history}</p>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <i className="ri-palette-line text-green-600"></i>
                  Kültür
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">{neighborhood.detailedInfo.culture}</p>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <i className="ri-money-dollar-circle-line text-orange-600"></i>
                  Ekonomi
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">{neighborhood.detailedInfo.economy}</p>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                  <i className="ri-heart-line text-red-600"></i>
                  Yaşam Tarzı
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">{neighborhood.detailedInfo.lifestyle}</p>
              </div>
            </div>
          </div>

          {/* Popular Attractions */}
          <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Popüler Yerler</h3>
            <div className="space-y-3">
              {neighborhood.activities.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-star-line text-blue-600 text-sm"></i>
                  </div>
                  <span className="text-sm text-gray-700">{activity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Restaurants */}
          <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <i className="ri-restaurant-line text-orange-600"></i>
              Önerilen Restoranlar
            </h3>
            <div className="space-y-3">
              {neighborhood.restaurants.map((restaurant, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <h4 className="font-medium text-gray-800">{restaurant.name}</h4>
                    <p className="text-xs text-gray-600">{restaurant.cuisine}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <i className="ri-star-fill text-yellow-400 text-sm"></i>
                    <span className="text-sm font-medium text-gray-700">{restaurant.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hotels */}
          <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <i className="ri-hotel-line text-purple-600"></i>
              Konaklama Seçenekleri
            </h3>
            <div className="space-y-3">
              {neighborhood.hotels.map((hotel, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <h4 className="font-medium text-gray-800">{hotel.name}</h4>
                    <p className="text-xs text-gray-600">{hotel.category}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <i className="ri-star-fill text-yellow-400 text-sm"></i>
                    <span className="text-sm font-medium text-gray-700">{hotel.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Link 
              href={`/map?location=${encodeURIComponent(neighborhood.name)}`}
              className="bg-blue-600 text-white py-3 px-4 rounded-xl font-medium text-center flex items-center justify-center gap-2"
            >
              <i className="ri-map-pin-line"></i>
              Haritada Gör
            </Link>
            <button className="bg-green-600 text-white py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2">
              <i className="ri-share-line"></i>
              Paylaş
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100">
        <div className="grid grid-cols-5 py-2">
          <Link href="/" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-home-line text-xl"></i>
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