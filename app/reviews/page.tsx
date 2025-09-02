'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ReviewsPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const userReviews = [
    {
      id: 1,
      placeName: 'Musto Bistro',
      placeType: 'restaurant',
      rating: 5,
      date: '15 Aralık 2024',
      review: 'Harika bir deneyim! Deniz manzarası eşliğinde mükemmel yemekler. Personel çok ilgili ve atmosfer muhteşem. Kesinlikle tekrar geleceğim.',
      images: ['Fine dining restaurant interior Bodrum, elegant atmosphere, sea view, delicious Mediterranean cuisine, professional service'],
      likes: 12,
      helpful: 8,
      verified: true
    },
    {
      id: 2,
      placeName: 'Bodrum Kalesi',
      placeType: 'attraction',
      rating: 4,
      date: '10 Aralık 2024',
      review: 'Tarihi dokusu muhteşem! Müze çok bilgilendirici ama biraz kalabalıktı. Fotoğraf çekmek için harika yerler var. Sualtı arkeoloji bölümü favorim oldu.',
      images: ['Ancient Bodrum Castle Saint Peter, medieval stone fortress, historical architecture, museum exhibits, cultural heritage'],
      likes: 25,
      helpful: 18,
      verified: true
    },
    {
      id: 3,
      placeName: 'Tekne Turu',
      placeType: 'activity',
      rating: 5,
      date: '5 Aralık 2024',
      review: 'Unutulmaz bir gün! Koylar harikaydı, yemek lezzetliydi ve ekip çok eğlenceliydi. Su çok berraktı, yüzmek için mükemmel yerler. Herkese tavsiye ederim!',
      images: ['Traditional wooden boat tour in Bodrum, crystal clear turquoise waters, swimming stops, Mediterranean adventure, scenic coastline'],
      likes: 31,
      helpful: 24,
      verified: true
    },
    {
      id: 4,
      placeName: 'Bitez Plajı',
      placeType: 'attraction',
      rating: 4,
      date: '28 Kasım 2024',
      review: 'Sakin ve temiz bir plaj. Ailece gitmek için ideal. Su çok sığ değil ama yüzmeye uygun. Beach club\'lar biraz pahalı ama hizmet kalitesi iyi.',
      images: ['Peaceful Bitez Beach Bodrum, calm turquoise waters, family-friendly beach, Mediterranean coast, relaxing atmosphere'],
      likes: 8,
      helpful: 5,
      verified: true
    }
  ];

  const filters = [
    { id: 'all', name: 'Tümü', icon: 'ri-list-check' },
    { id: 'restaurant', name: 'Restoranlar', icon: 'ri-restaurant-line' },
    { id: 'attraction', name: 'Yerler', icon: 'ri-map-pin-line' },
    { id: 'activity', name: 'Aktiviteler', icon: 'ri-sailboat-line' },
    { id: 'hotel', name: 'Oteller', icon: 'ri-hotel-line' }
  ];

  const filteredReviews = selectedFilter === 'all' 
    ? userReviews 
    : userReviews.filter(review => review.placeType === selectedFilter);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'restaurant': return 'bg-orange-100 text-orange-600';
      case 'attraction': return 'bg-blue-100 text-blue-600';
      case 'activity': return 'bg-purple-100 text-purple-600';
      case 'hotel': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case 'restaurant': return 'Restoran';
      case 'attraction': return 'Yer';
      case 'activity': return 'Aktivite';
      case 'hotel': return 'Otel';
      default: return type;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/profile" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Değerlendirmelerim</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-edit-line text-xl text-gray-600"></i>
            <i className="ri-more-line text-xl text-gray-600"></i>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Stats */}
        <div className="px-4 py-4">
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">15</p>
                <p className="text-sm text-gray-600">Toplam Yorum</p>
              </div>
              <div className="text-center border-l border-r border-gray-100">
                <p className="text-2xl font-bold text-yellow-600">4.6</p>
                <p className="text-sm text-gray-600">Ortalama Puan</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">89</p>
                <p className="text-sm text-gray-600">Faydalı</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="px-4 py-2">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={filter.icon}></i>
                <span className="text-sm font-medium">{filter.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Reviews List */}
        <div className="px-4 space-y-4">
          {filteredReviews.map(review => (
            <div key={review.id} className="bg-white rounded-2xl shadow-sm p-4">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-800">{review.placeName}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${getTypeColor(review.placeType)}`}>
                      {getTypeName(review.placeType)}
                    </span>
                    {review.verified && (
                      <i className="ri-verified-badge-fill text-blue-500 text-sm"></i>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={`ri-star-${i < review.rating ? 'fill' : 'line'} text-yellow-400 text-sm`}
                        ></i>
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                </div>
                <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <i className="ri-more-line text-gray-600 text-sm"></i>
                </button>
              </div>

              {/* Review Text */}
              <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                {review.review}
              </p>

              {/* Images */}
              {review.images.length > 0 && (
                <div className="mb-3">
                  <div className="grid grid-cols-3 gap-2">
                    {review.images.map((image, index) => (
                      <div key={index} className="relative h-20 rounded-lg overflow-hidden">
                        <img
                          src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28image%29%7D&width=120&height=80&seq=review-${review.id}-${index}&orientation=landscape`}
                          alt={`Review ${index + 1}`}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <i className="ri-thumb-up-line text-gray-400 text-sm"></i>
                    <span className="text-sm text-gray-600">{review.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <i className="ri-question-answer-line text-gray-400 text-sm"></i>
                    <span className="text-sm text-gray-600">{review.helpful} faydalı</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <i className="ri-edit-line text-gray-600 text-sm"></i>
                  </button>
                  <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <i className="ri-share-line text-gray-600 text-sm"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Review Button */}
        <div className="px-4 mt-6">
          <Link href="/add-review" className="w-full bg-blue-600 text-white font-medium py-3 rounded-2xl flex items-center justify-center gap-2">
            <i className="ri-add-line"></i>
            <span>Yeni Değerlendirme Ekle</span>
          </Link>
        </div>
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
          <Link href="/profile" className="flex flex-col items-center py-2 text-blue-600">
            <i className="ri-user-fill text-xl"></i>
            <span className="text-xs mt-1">Profil</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}