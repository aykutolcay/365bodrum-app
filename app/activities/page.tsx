
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function ActivitiesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const { t } = useTranslation();
  const router = useRouter();

  const activities = [
    {
      id: 1,
      name: 'Tekne Turu',
      category: 'water-sports',
      description: 'Günlük tekne turu, öğle yemeği ve yüzme dahil',
      rating: 4.8,
      location: 'Marina',
      price: '₺350',
      duration: '8 saat',
      phone: '+90 252 316 8901',
      image: 'Traditional wooden boat tour in Bodrum, crystal clear turquoise waters, swimming stops, Mediterranean adventure, scenic coastline, boat excursion, summer vacation activity',
      features: ['Öğle Yemeği', 'Yüzme Molası', 'Rehber', 'Güvenlik Ekipmanı']
    },
    {
      id: 2,
      name: 'Scuba Diving',
      category: 'water-sports',
      description: 'Profesyonel dalış eğitimi ve deneyimi',
      rating: 4.7,
      location: 'Gümbet',
      price: '₺450',
      duration: '4 saat',
      phone: '+90 252 319 7432',
      image: 'Scuba diving experience in Bodrum waters, underwater exploration, marine life, professional diving instruction, clear Mediterranean sea, adventure activity, diving equipment',
      features: ['Ekipman Dahil', 'Sertifika', 'Profesyonel Eğitmen', 'Sualtı Fotoğraf']
    },
    {
      id: 3,
      name: 'ATV Safari',
      category: 'adventure',
      description: 'Bodrum yarımadasında ATV macerası',
      rating: 4.6,
      location: 'İç Bölgeler',
      price: '₺280',
      duration: '3 saat',
      phone: '+90 252 348 5612',
      image: 'ATV safari adventure in Bodrum peninsula, off-road exploration, scenic mountain trails, adventure tourism, quad bike experience, natural landscapes, outdoor activity',
      features: ['ATV Kirası', 'Kask', 'Rehber', 'Sigorta']
    },
    {
      id: 4,
      name: 'Pamukkale Turu',
      category: 'cultural',
      description: 'Günübirlik Pamukkale ve Hierapolis gezisi',
      rating: 4.5,
      location: 'Pamukkale',
      price: '₺520',
      duration: '12 saat',
      phone: '+90 252 316 4578',
      image: 'Pamukkale white travertine terraces day trip from Bodrum, natural thermal pools, ancient Hierapolis ruins, UNESCO world heritage site, cultural tour, limestone formations',
      features: ['Ulaşım', 'Öğle Yemeği', 'Rehber', 'Giriş Ücreti']
    },
    {
      id: 5,
      name: 'Windsurf Kursu',
      category: 'water-sports',
      description: 'Başlangıç ve ileri seviye windsurf eğitimi',
      rating: 4.4,
      location: 'Bitez',
      price: '₺200',
      duration: '2 saat',
      phone: '+90 252 363 9201',
      image: 'Windsurfing lessons in Bitez Bay, water sports instruction, sailing techniques, beginner friendly, professional coaching, Mediterranean windsurfing, beach activity',
      features: ['Ekipman', 'Eğitmen', 'Wetsuit', 'Grup Dersi']
    },
    {
      id: 6,
      name: 'Gece Hayatı Turu',
      category: 'nightlife',
      description: "Bodrum'un en iyi barları ve kulüpleri",
      rating: 4.3,
      location: 'Bar Street',
      price: '₺150',
      duration: '5 saat',
      phone: '+90 252 313 6789',
      image: 'Bodrum nightlife tour, famous bars and clubs, Bar Street entertainment, party atmosphere, Turkish nightlife, social experience, evening entertainment',
      features: ['VIP Giriş', 'İçecek İndirimi', 'Rehber', 'Grup Aktivitesi']
    },
    {
      id: 7,
      name: 'Yoga & Wellness',
      category: 'wellness',
      description: 'Deniz kenarında yoga ve meditasyon seansı',
      rating: 4.7,
      location: 'Gümüşlük',
      price: '₺120',
      duration: '1.5 saat',
      phone: '+90 252 394 1520',
      image: 'Beachside yoga session in Gumusluk, sunset meditation, wellness activity, peaceful seaside, mindfulness practice, healthy lifestyle, spiritual experience',
      features: ['Yoga Matı', 'Profesyonel Eğitmen', 'Meditasyon', 'Deniz Manzarası']
    },
    {
      id: 8,
      name: 'Mutfak Atölyesi',
      category: 'cultural',
      description: 'Geleneksel Türk yemekleri pişirme kursu',
      rating: 4.6,
      location: 'Merkez',
      price: '₺180',
      duration: '3 saat',
      phone: '+90 252 316 3847',
      image: 'Turkish cooking workshop, traditional cuisine lessons, hands-on cooking experience, local ingredients, cultural activity, authentic recipes, culinary tourism',
      features: ['Malzemeler', 'Tarif Kitabı', 'Yemek Dahil', 'Sertifika']
    }
  ];

  const categories = [
    { id: 'all', name: t('all'), icon: 'ri-compass-line' },
    { id: 'water-sports', name: t('waterSports'), icon: 'ri-sailboat-line' },
    { id: 'adventure', name: t('adventure'), icon: 'ri-mountain-line' },
    { id: 'cultural', name: t('cultural'), icon: 'ri-ancient-pavilion-line' },
    { id: 'nightlife', name: t('nightlife'), icon: 'ri-music-2-line' },
    { id: 'wellness', name: t('wellness'), icon: 'ri-leaf-line' }
  ];

  const checkUserForContact = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      // Kullanıcı kayıtlı değilse login sayfasına yönlendir
      router.push('/auth/login?message=İşletmeyle iletişim kurmak için kayıt olmanız gerekiyor&returnUrl=' + encodeURIComponent(window.location.pathname));
      return false;
    }
    return true;
  };

  const handleCall = async (phone) => {
    const canContact = await checkUserForContact();
    if (canContact) {
      window.location.href = `tel:${phone}`;
    }
  };

  const handleWhatsApp = async (phone, name) => {
    const canContact = await checkUserForContact();
    if (canContact) {
      const message = `Merhaba ${name}, aktivite hakkında bilgi almak istiyorum.`;
      const whatsappUrl = `https://wa.me/${phone.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  const filteredActivities =
    selectedCategory === 'all'
      ? activities
      : activities.filter(activity => activity.category === selectedCategory);

  const handleActivityClick = (activity) => {
    setSelectedActivity(activity);
    setShowDetails(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">{t('activities')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-search-line text-xl text-gray-600"></i>
            <i className="ri-bookmark-line text-xl text-gray-600"></i>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Category Filter */}
        <div className="px-4 py-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-purple-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Activities List */}
        <div className="px-4 space-y-4">
          {filteredActivities.map(activity => (
            <div 
              key={activity.id} 
              className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer"
              onClick={() => handleActivityClick(activity)}
            >
              <div className="relative h-48">
                <img
                  src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28activity.image%29%7D&width=375&height=200&seq=activity-${activity.id}&orientation=landscape`}
                  alt={activity.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 right-3">
                  <button 
                    className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle bookmark toggle
                    }}
                  >
                    <i className="ri-bookmark-line text-gray-600"></i>
                  </button>
                </div>
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                  <span className="text-sm font-semibold text-gray-800">{activity.duration}</span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{activity.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      <i className="ri-map-pin-line text-gray-400 text-sm"></i>
                      <span className="text-sm text-gray-600">{activity.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <i className="ri-star-fill text-yellow-400 text-sm"></i>
                      <span className="text-sm font-medium text-gray-700">{activity.rating}</span>
                    </div>
                    <span className="text-lg font-bold text-purple-600">{activity.price}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-3">{activity.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {activity.features.map((feature, index) => (
                    <span
                      key={index}
                      className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <button 
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle info
                      }}
                    >
                      <i className="ri-question-line text-gray-600 text-sm"></i>
                    </button>
                    <button 
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle share
                      }}
                    >
                      <i className="ri-share-line text-gray-600 text-sm"></i>
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWhatsApp(activity.phone, activity.name);
                      }}
                      className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full"
                    >
                      <i className="ri-whatsapp-line text-sm"></i>
                      {t('whatsapp')}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCall(activity.phone);
                      }}
                      className="flex items-center gap-1 px-3 py-1 bg-purple-500 text-white text-sm font-medium rounded-full"
                    >
                      <i className="ri-phone-line text-sm"></i>
                      {t('call')}
                    </button>
                  </div>
                </div>

                {/* Phone Number Display */}
                <div className="flex items-center gap-1 pt-2 border-t border-gray-100">
                  <i className="ri-phone-line text-gray-400 text-sm"></i>
                  <span className="text-sm text-gray-600">{activity.phone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Details Modal */}
      {showDetails && selectedActivity && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">
            {/* Header Image */}
            <div className="relative h-64">
              <img 
                src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28selectedActivity.image%29%7D&width=375&height=260&seq=modal-activity-${selectedActivity.id}&orientation=landscape`}
                alt={selectedActivity.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setShowDetails(false)}
                  className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-700"></i>
                </button>
              </div>
              <div className="absolute top-4 left-4">
                <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <i className="ri-bookmark-line text-gray-700"></i>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Activity Info */}
              <div className="mb-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedActivity.name}</h2>
                    <div className="flex items-center gap-1 mt-1">
                      <i className="ri-map-pin-line text-gray-500"></i>
                      <span className="text-gray-600">{selectedActivity.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <i className="ri-star-fill text-yellow-400"></i>
                      <span className="font-medium text-gray-800">{selectedActivity.rating}</span>
                    </div>
                    <span className="text-2xl font-bold text-purple-600">{selectedActivity.price}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{selectedActivity.description}</p>
                
                {/* Duration */}
                <div className="flex items-center gap-2 mb-4">
                  <i className="ri-time-line text-gray-500"></i>
                  <span className="text-gray-600">Süre: {selectedActivity.duration}</span>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-800 mb-2">Dahil Olanlar</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedActivity.features.map((feature, index) => (
                      <span key={index} className="bg-purple-100 text-purple-700 text-sm px-3 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button 
                  onClick={() => handleCall(selectedActivity.phone)}
                  className="flex items-center justify-center gap-2 bg-purple-500 text-white py-3 rounded-2xl font-medium"
                >
                  <i className="ri-phone-line"></i>
                  {t('call')}
                </button>
                <button 
                  onClick={() => handleWhatsApp(selectedActivity.phone, selectedActivity.name)}
                  className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-2xl font-medium"
                >
                  <i className="ri-whatsapp-line"></i>
                  {t('whatsapp')}
                </button>
              </div>

              {/* Additional Actions */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <button className="flex flex-col items-center gap-2 p-3 bg-purple-50 rounded-xl">
                  <i className="ri-bookmark-line text-purple-600 text-xl"></i>
                  <span className="text-sm text-purple-600 font-medium">Kaydet</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <i className="ri-share-line text-gray-600 text-xl"></i>
                  <span className="text-sm text-gray-600 font-medium">{t('share')}</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 bg-blue-50 rounded-xl">
                  <i className="ri-calendar-line text-blue-600 text-xl"></i>
                  <span className="text-sm text-blue-600 font-medium">Rezervasyon</span>
                </button>
              </div>

              {/* Contact Info */}
              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-semibold text-gray-800 mb-3">İletişim Bilgileri</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <i className="ri-phone-line text-gray-500"></i>
                    <span className="text-gray-700">{selectedActivity.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="ri-map-pin-line text-gray-500"></i>
                    <span className="text-gray-700">{selectedActivity.location}, Bodrum</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100">
        <div className="grid grid-cols-5 py-2">
          <Link href="/" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-home-line text-xl"></i>
            <span className="text-xs mt-1">{t('home')}</span>
          </Link>
          <Link href="/explore" className="flex flex-col items-center py-2 text-blue-600">
            <i className="ri-compass-fill text-xl"></i>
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
