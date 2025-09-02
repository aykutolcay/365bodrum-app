'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ReservationsPage() {
  const [selectedTab, setSelectedTab] = useState('active');

  const activeReservations = [
    {
      id: 1,
      type: 'restaurant',
      name: 'Musto Bistro',
      date: '25 Aralık 2024',
      time: '19:30',
      guests: 4,
      status: 'confirmed',
      image: 'Elegant restaurant interior Bodrum, fine dining atmosphere, Mediterranean cuisine, beautiful table setting, warm lighting, luxury dining experience',
      location: 'Marina'
    },
    {
      id: 2,
      type: 'activity',
      name: 'Tekne Turu',
      date: '28 Aralık 2024',
      time: '09:00',
      guests: 2,
      status: 'pending',
      image: 'Traditional wooden boat tour in Bodrum, crystal clear turquoise waters, swimming stops, Mediterranean adventure, scenic coastline',
      location: 'Marina'
    },
    {
      id: 3,
      type: 'hotel',
      name: 'The Bodrum EDITION',
      date: '30 Aralık - 2 Ocak',
      time: 'Check-in 15:00',
      guests: 2,
      status: 'confirmed',
      image: 'Luxury hotel room in Bodrum, modern design, sea view, premium accommodation, elegant interior, 5-star hospitality',
      location: 'Yalıkavak'
    }
  ];

  const pastReservations = [
    {
      id: 4,
      type: 'restaurant',
      name: 'Kocadon Restaurant',
      date: '15 Aralık 2024',
      time: '20:00',
      guests: 3,
      status: 'completed',
      image: 'Traditional Turkish restaurant in Bodrum, authentic cuisine, cozy atmosphere, local dining experience',
      location: 'Merkez',
      rating: 5
    },
    {
      id: 5,
      type: 'activity',
      name: 'Scuba Diving',
      date: '10 Aralık 2024',
      time: '14:00',
      guests: 1,
      status: 'completed',
      image: 'Scuba diving experience in Bodrum waters, underwater exploration, marine life, professional diving instruction',
      location: 'Gümbet',
      rating: 4
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'completed': return 'bg-blue-100 text-blue-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed': return 'Onaylandı';
      case 'pending': return 'Bekliyor';
      case 'completed': return 'Tamamlandı';
      case 'cancelled': return 'İptal Edildi';
      default: return status;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'restaurant': return 'ri-restaurant-line';
      case 'activity': return 'ri-sailboat-line';
      case 'hotel': return 'ri-hotel-line';
      default: return 'ri-calendar-line';
    }
  };

  const reservations = selectedTab === 'active' ? activeReservations : pastReservations;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/profile" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Rezervasyonlarım</h1>
          </div>
          <i className="ri-calendar-check-line text-xl text-gray-600"></i>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Tab Switcher */}
        <div className="px-4 py-4">
          <div className="flex bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setSelectedTab('active')}
              className={`flex-1 py-2 text-sm font-medium rounded-full transition-colors ${
                selectedTab === 'active'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Aktif Rezervasyonlar
            </button>
            <button
              onClick={() => setSelectedTab('past')}
              className={`flex-1 py-2 text-sm font-medium rounded-full transition-colors ${
                selectedTab === 'past'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Geçmiş Rezervasyonlar
            </button>
          </div>
        </div>

        {/* Reservations List */}
        <div className="px-4 space-y-4">
          {reservations.map((reservation) => (
            <div key={reservation.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="flex">
                <div className="w-24 h-24 flex-shrink-0">
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28reservation.image%29%7D&width=96&height=96&seq=reservation-${reservation.id}&orientation=squarish`}
                    alt={reservation.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <i className={`${getTypeIcon(reservation.type)} text-blue-600`}></i>
                      <h3 className="font-semibold text-gray-800">{reservation.name}</h3>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(reservation.status)}`}>
                      {getStatusText(reservation.status)}
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <i className="ri-calendar-line text-xs"></i>
                      <span>{reservation.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <i className="ri-time-line text-xs"></i>
                      <span>{reservation.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <i className="ri-group-line text-xs"></i>
                      <span>{reservation.guests} kişi</span>
                    </div>
                  </div>

                  {selectedTab === 'past' && reservation.rating && (
                    <div className="flex items-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={`ri-star-${i < reservation.rating ? 'fill' : 'line'} text-yellow-400 text-xs`}
                        ></i>
                      ))}
                      <span className="text-xs text-gray-600 ml-1">Değerlendirdiniz</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="px-4 pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <i className="ri-map-pin-line text-gray-400 text-sm"></i>
                    <span className="text-sm text-gray-600">{reservation.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedTab === 'active' && (
                      <>
                        <button className="px-3 py-1 bg-red-50 text-red-600 text-sm rounded-full">
                          İptal Et
                        </button>
                        <button className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full">
                          Düzenle
                        </button>
                      </>
                    )}
                    {selectedTab === 'past' && !reservation.rating && (
                      <button className="px-3 py-1 bg-yellow-50 text-yellow-600 text-sm rounded-full">
                        Değerlendir
                      </button>
                    )}
                    <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <i className="ri-more-line text-gray-600 text-sm"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="px-4 mt-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Hızlı Rezervasyon</h3>
          <div className="grid grid-cols-3 gap-3">
            <Link href="/restaurants" className="bg-white rounded-xl p-4 text-center shadow-sm">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <i className="ri-restaurant-line text-orange-600"></i>
              </div>
              <span className="text-sm font-medium text-gray-800">Restoran</span>
            </Link>
            <Link href="/activities" className="bg-white rounded-xl p-4 text-center shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <i className="ri-sailboat-line text-blue-600"></i>
              </div>
              <span className="text-sm font-medium text-gray-800">Aktivite</span>
            </Link>
            <Link href="/hotels" className="bg-white rounded-xl p-4 text-center shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <i className="ri-hotel-line text-green-600"></i>
              </div>
              <span className="text-sm font-medium text-gray-800">Konaklama</span>
            </Link>
          </div>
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