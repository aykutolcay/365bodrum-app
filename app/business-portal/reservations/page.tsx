
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function BusinessReservationsPage() {
  const [activeTab, setActiveTab] = useState('pending');
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState(null);

  // Mock reservation data
  const reservations = {
    pending: [
      {
        id: 1,
        customerName: 'Ahmet Yılmaz',
        customerPhone: '0532 123 45 67',
        date: '2024-01-15',
        time: '20:00',
        guests: 4,
        table: 'Terras 5',
        specialRequest: 'Pencere kenarı masa istiyoruz',
        status: 'pending',
        createdAt: '2024-01-14T15:30:00Z'
      },
      {
        id: 2,
        customerName: 'Elif Kaya',
        customerPhone: '0541 987 65 43',
        date: '2024-01-16',
        time: '19:30',
        guests: 2,
        table: 'İç Mekan 12',
        specialRequest: '',
        status: 'pending',
        createdAt: '2024-01-14T16:45:00Z'
      },
      {
        id: 3,
        customerName: 'Mehmet Özkan',
        customerPhone: '0555 111 22 33',
        date: '2024-01-17',
        time: '21:00',
        guests: 6,
        table: 'Bahçe 3',
        specialRequest: 'Doğum günü kutlaması için özel masa süslemesi',
        status: 'pending',
        createdAt: '2024-01-14T17:20:00Z'
      }
    ],
    confirmed: [
      {
        id: 4,
        customerName: 'Zeynep Arslan',
        customerPhone: '0538 444 55 66',
        date: '2024-01-14',
        time: '18:30',
        guests: 3,
        table: 'Terras 2',
        specialRequest: 'Çocuk sandalyesi gerekli',
        status: 'confirmed',
        createdAt: '2024-01-13T14:15:00Z'
      },
      {
        id: 5,
        customerName: 'Can Demir',
        customerPhone: '0542 777 88 99',
        date: '2024-01-15',
        time: '19:00',
        guests: 2,
        table: 'İç Mekan 8',
        specialRequest: '',
        status: 'confirmed',
        createdAt: '2024-01-13T16:30:00Z'
      }
    ],
    completed: [
      {
        id: 6,
        customerName: 'Ayşe Şen',
        customerPhone: '0533 222 33 44',
        date: '2024-01-13',
        time: '20:30',
        guests: 4,
        table: 'Bahçe 1',
        specialRequest: '',
        status: 'completed',
        createdAt: '2024-01-12T13:45:00Z',
        rating: 5,
        review: 'Harika bir akşam geçirdik, teşekkürler!'
      },
      {
        id: 7,
        customerName: 'Murat Güven',
        customerPhone: '0544 666 77 88',
        date: '2024-01-12',
        time: '19:15',
        guests: 2,
        table: 'Terras 7',
        specialRequest: 'Romantik akşam yemeği',
        status: 'completed',
        createdAt: '2024-01-11T15:20:00Z',
        rating: 4,
        review: 'Yemekler lezzetliydi, servisi beğendik.'
      }
    ],
    cancelled: [
      {
        id: 8,
        customerName: 'Fatma Çelik',
        customerPhone: '0537 999 00 11',
        date: '2024-01-14',
        time: '20:00',
        guests: 5,
        table: 'Bahçe 4',
        specialRequest: '',
        status: 'cancelled',
        createdAt: '2024-01-13T11:30:00Z',
        cancelledAt: '2024-01-14T09:15:00Z',
        cancelReason: 'Müşteri iptali - Acil durum'
      }
    ]
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-green-100 text-green-800',
      completed: 'bg-blue-100 text-blue-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status) => {
    const texts = {
      pending: 'Bekliyor',
      confirmed: 'Onaylandı',
      completed: 'Tamamlandı',
      cancelled: 'İptal Edildi'
    };
    return texts[status] || 'Bilinmeyen';
  };

  const getTabCount = (tab) => {
    return reservations[tab]?.length || 0;
  };

  const handleReservationAction = (reservationId, action) => {
    // Mock action handler
    console.log(`Reservation ${reservationId} ${action}`);
    // In real app, this would call an API to update the reservation status
    alert(`Rezervasyon ${action === 'confirm' ? 'onaylandı' : action === 'cancel' ? 'iptal edildi' : 'güncellendi'}!`);
  };

  const openReservationModal = (reservation) => {
    setSelectedReservation(reservation);
    setShowReservationModal(true);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return timeString;
  };

  const timeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Az önce';
    if (diffInHours < 24) return `${diffInHours} saat önce`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} gün önce`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/business-portal" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Rezervasyonlar</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/business-portal/reservations/calendar" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-calendar-line text-xl text-blue-600"></i>
            </Link>
            <Link href="/business-portal/reservations/settings" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-settings-line text-xl text-gray-600"></i>
            </Link>
          </div>
        </div>
      </nav>

      {/* Tab Navigation */}
      <div className="fixed top-16 w-full bg-white border-b border-gray-100 z-40">
        <div className="flex overflow-x-auto">
          {[
            { key: 'pending', label: 'Bekleyen', count: getTabCount('pending') },
            { key: 'confirmed', label: 'Onaylı', count: getTabCount('confirmed') },
            { key: 'completed', label: 'Tamamlanan', count: getTabCount('completed') },
            { key: 'cancelled', label: 'İptal', count: getTabCount('cancelled') }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 min-w-0 py-3 px-4 text-sm font-medium flex items-center justify-center gap-2 ${
                activeTab === tab.key 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600'
              }`}
            >
              <span className="truncate">{tab.label}</span>
              {tab.count > 0 && (
                <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center ${
                  activeTab === tab.key 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-32 pb-20">
        <div className="px-4 py-6">
          {reservations[activeTab].length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
              <i className={`ri-calendar-line text-4xl text-gray-400 mb-4`}></i>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                {activeTab === 'pending' && 'Bekleyen rezervasyon yok'}
                {activeTab === 'confirmed' && 'Onaylı rezervasyon yok'}
                {activeTab === 'completed' && 'Tamamlanan rezervasyon yok'}
                {activeTab === 'cancelled' && 'İptal edilen rezervasyon yok'}
              </h3>
              <p className="text-gray-600">
                {activeTab === 'pending' && 'Yeni rezervasyonlar burada görünecek'}
                {activeTab === 'confirmed' && 'Onayladığınız rezervasyonlar burada görünecek'}
                {activeTab === 'completed' && 'Gerçekleşen rezervasyonlar burada görünecek'}
                {activeTab === 'cancelled' && 'İptal edilen rezervasyonlar burada görünecek'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {reservations[activeTab].map((reservation) => (
                <div 
                  key={reservation.id}
                  className="bg-white rounded-2xl shadow-sm p-4 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => openReservationModal(reservation)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 mb-1">{reservation.customerName}</h3>
                      <p className="text-sm text-gray-600 mb-2">{reservation.customerPhone}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <i className="ri-calendar-line"></i>
                          <span>{formatDate(reservation.date)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <i className="ri-time-line"></i>
                          <span>{formatTime(reservation.time)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <i className="ri-user-line"></i>
                          <span>{reservation.guests} kişi</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                        {getStatusText(reservation.status)}
                      </span>
                      <span className="text-xs text-gray-500">{timeAgo(reservation.createdAt)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <i className="ri-store-line text-gray-400"></i>
                      <span className="text-sm text-gray-600">{reservation.table}</span>
                    </div>
                    
                    {activeTab === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReservationAction(reservation.id, 'cancel');
                          }}
                          className="px-3 py-1 bg-red-100 text-red-600 text-xs font-medium rounded-lg"
                        >
                          İptal Et
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReservationAction(reservation.id, 'confirm');
                          }}
                          className="px-3 py-1 bg-green-100 text-green-600 text-xs font-medium rounded-lg"
                        >
                          Onayla
                        </button>
                      </div>
                    )}

                    {activeTab === 'completed' && reservation.rating && (
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i}
                            className={`ri-star-${i < reservation.rating ? 'fill' : 'line'} text-yellow-500 text-sm`}
                          ></i>
                        ))}
                      </div>
                    )}
                  </div>

                  {reservation.specialRequest && (
                    <div className="mt-3 p-2 bg-blue-50 rounded-lg">
                      <p className="text-xs text-blue-800">
                        <i className="ri-message-line mr-1"></i>
                        {reservation.specialRequest}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reservation Detail Modal */}
      {showReservationModal && selectedReservation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Rezervasyon Detayı</h2>
                <button 
                  onClick={() => setShowReservationModal(false)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-600"></i>
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Customer Info */}
              <div>
                <h3 className="font-bold text-gray-800 mb-3">Müşteri Bilgileri</h3>
                <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-3">
                    <i className="ri-user-line text-gray-600"></i>
                    <span className="font-medium">{selectedReservation.customerName}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="ri-phone-line text-gray-600"></i>
                    <span>{selectedReservation.customerPhone}</span>
                  </div>
                </div>
              </div>

              {/* Reservation Details */}
              <div>
                <h3 className="font-bold text-gray-800 mb-3">Rezervasyon Detayları</h3>
                <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Tarih:</span>
                    <span className="font-medium">{formatDate(selectedReservation.date)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Saat:</span>
                    <span className="font-medium">{formatTime(selectedReservation.time)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Kişi Sayısı:</span>
                    <span className="font-medium">{selectedReservation.guests} kişi</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Masa:</span>
                    <span className="font-medium">{selectedReservation.table}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Durum:</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedReservation.status)}`}>
                      {getStatusText(selectedReservation.status)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Special Request */}
              {selectedReservation.specialRequest && (
                <div>
                  <h3 className="font-bold text-gray-800 mb-3">Özel İstek</h3>
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-blue-800">{selectedReservation.specialRequest}</p>
                  </div>
                </div>
              )}

              {/* Review (for completed reservations) */}
              {selectedReservation.status === 'completed' && selectedReservation.review && (
                <div>
                  <h3 className="font-bold text-gray-800 mb-3">Müşteri Değerlendirmesi</h3>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <i 
                          key={i}
                          className={`ri-star-${i < selectedReservation.rating ? 'fill' : 'line'} text-yellow-500`}
                        ></i>
                      ))}
                      <span className="ml-2 font-medium">{selectedReservation.rating}/5</span>
                    </div>
                    <p className="text-yellow-800">{selectedReservation.review}</p>
                  </div>
                </div>
              )}

              {/* Cancel Reason (for cancelled reservations) */}
              {selectedReservation.status === 'cancelled' && selectedReservation.cancelReason && (
                <div>
                  <h3 className="font-bold text-gray-800 mb-3">İptal Nedeni</h3>
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <p className="text-red-800">{selectedReservation.cancelReason}</p>
                    <p className="text-xs text-red-600 mt-2">
                      İptal Tarihi: {formatDate(selectedReservation.cancelledAt)}
                    </p>
                  </div>
                </div>
              )}

              {/* Actions */}
              {selectedReservation.status === 'pending' && (
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      handleReservationAction(selectedReservation.id, 'cancel');
                      setShowReservationModal(false);
                    }}
                    className="flex-1 py-3 bg-red-100 text-red-600 font-medium rounded-xl"
                  >
                    İptal Et
                  </button>
                  <button
                    onClick={() => {
                      handleReservationAction(selectedReservation.id, 'confirm');
                      setShowReservationModal(false);
                    }}
                    className="flex-1 py-3 bg-green-600 text-white font-medium rounded-xl"
                  >
                    Onayla
                  </button>
                </div>
              )}

              {selectedReservation.status === 'confirmed' && (
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      handleReservationAction(selectedReservation.id, 'complete');
                      setShowReservationModal(false);
                    }}
                    className="w-full py-3 bg-blue-600 text-white font-medium rounded-xl"
                  >
                    Tamamlandı Olarak İşaretle
                  </button>
                  <button
                    onClick={() => {
                      const phone = selectedReservation.customerPhone.replace(/\s/g, '');
                      window.open(`https://wa.me/9${phone}?text=Merhaba ${selectedReservation.customerName}, rezervasyonunuzla ilgili...`);
                    }}
                    className="w-full py-3 bg-green-100 text-green-600 font-medium rounded-xl"
                  >
                    WhatsApp ile İletişim
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
