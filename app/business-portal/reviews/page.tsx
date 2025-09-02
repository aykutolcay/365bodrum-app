
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function BusinessReviewsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [replyText, setReplyText] = useState('');

  // Mock reviews data
  const reviews = [
    {
      id: 1,
      customerName: 'Ayşe Şen',
      customerAvatar: null,
      rating: 5,
      comment: 'Harika bir akşam geçirdik! Yemekler çok lezzetliydi, personel son derece güler yüzlü ve ilgiliydi. Bodrum\'da en sevdiğimiz restaurantlardan biri haline geldi. Kesinlikle tekrar geleceğiz.',
      date: '2024-01-13T20:45:00Z',
      reservationDate: '2024-01-13',
      photos: [],
      reply: null,
      helpful: 12,
      verified: true
    },
    {
      id: 2,
      customerName: 'Murat Güven',
      customerAvatar: null,
      rating: 4,
      comment: 'Romantik bir akşam yemeği için gitmiştik. Ambiyans çok güzeldi, deniz manzarası muhteşem. Yemekler lezzetliydi ama servis biraz yavaştı. Genel olarak memnun kaldık.',
      date: '2024-01-12T19:30:00Z',
      reservationDate: '2024-01-12',
      photos: [],
      reply: {
        text: 'Değerli görüşleriniz için teşekkür ederiz. Servis konusundaki geri bildiriminizi dikkate alacağız.',
        date: '2024-01-13T10:15:00Z'
      },
      helpful: 8,
      verified: true
    },
    {
      id: 3,
      customerName: 'Elif Kaya',
      customerAvatar: null,
      rating: 5,
      comment: 'Bodrum\'daki en iyi deniz ürünleri restoranı! Balıklar taze, mezeleri harika. Çalışanlar çok ilgili ve profesyonel. Fiyatlar da makul seviyede. Herkese tavsiye ederim.',
      date: '2024-01-11T21:20:00Z',
      reservationDate: '2024-01-11',
      photos: ['photo1.jpg', 'photo2.jpg'],
      reply: {
        text: 'Çok teşekkür ederiz! Böyle güzel sözleriniz bizim için büyük bir motivasyon kaynağı.',
        date: '2024-01-12T09:30:00Z'
      },
      helpful: 15,
      verified: true
    },
    {
      id: 4,
      customerName: 'Can Demir',
      customerAvatar: null,
      rating: 3,
      comment: 'Yemekler idare eder seviyede. Fiyatlar biraz yüksek geldi bana göre. Hizmet orta seviyede. Tekrar gelir miyim emin değilim.',
      date: '2024-01-10T20:15:00Z',
      reservationDate: '2024-01-10',
      photos: [],
      reply: null,
      helpful: 3,
      verified: true
    },
    {
      id: 5,
      customerName: 'Zeynep Arslan',
      customerAvatar: null,
      rating: 5,
      comment: 'Çocuklarla gittiğimiz en güzel yer! Çocuk dostu menüleri var, oyun alanı harika. Personel çocuklarla çok ilgili. Aile olarak çok memnun kaldık.',
      date: '2024-01-09T19:45:00Z',
      reservationDate: '2024-01-09',
      photos: ['photo3.jpg'],
      reply: {
        text: 'Ailenizle birlikte güzel zaman geçirdiğinizi duymak bizi çok mutlu etti. Tekrar bekleriz!',
        date: '2024-01-10T11:20:00Z'
      },
      helpful: 18,
      verified: true
    },
    {
      id: 6,
      customerName: 'Anonymous User',
      customerAvatar: null,
      rating: 2,
      comment: 'Çok beklentim vardı ama hayal kırıklığına uğradım. Yemekler soğuktu, serviste problem yaşadık.',
      date: '2024-01-08T21:00:00Z',
      reservationDate: null,
      photos: [],
      reply: null,
      helpful: 1,
      verified: false
    }
  ];

  const filteredReviews = reviews.filter(review => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'positive') return review.rating >= 4;
    if (activeFilter === 'negative') return review.rating <= 3;
    if (activeFilter === 'no-reply') return !review.reply;
    return true;
  });

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const totalReviews = reviews.length;

  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    percentage: (reviews.filter(r => r.rating === star).length / totalReviews) * 100
  }));

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const timeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Az önce';
    if (diffInHours < 24) return `${diffInHours} saat önce`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} gün önce`;
    return formatDate(dateString);
  };

  const handleReply = async () => {
    if (!replyText.trim()) return;
    
    // Mock reply submission
    console.log('Replying to review:', selectedReview.id, 'with:', replyText);
    alert('Yanıtınız gönderildi!');
    setReplyText('');
    setShowReplyModal(false);
    setSelectedReview(null);
  };

  const openReplyModal = (review) => {
    setSelectedReview(review);
    setReplyText('');
    setShowReplyModal(true);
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
            <h1 className="text-lg font-semibold text-gray-800">Değerlendirmeler</h1>
          </div>
          <div className="text-sm text-gray-600">
            {totalReviews} değerlendirme
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Rating Summary */}
        <div className="px-4 py-6">
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-3xl font-bold text-gray-800">{averageRating.toFixed(1)}</span>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <i 
                      key={i}
                      className={`ri-star-${i < Math.round(averageRating) ? 'fill' : 'line'} text-yellow-500 text-xl`}
                    ></i>
                  ))}
                </div>
              </div>
              <p className="text-gray-600">{totalReviews} müşteri değerlendirmesi</p>
            </div>

            <div className="space-y-2">
              {ratingDistribution.map((item) => (
                <div key={item.star} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-12">
                    <span className="text-sm text-gray-600">{item.star}</span>
                    <i className="ri-star-fill text-yellow-500 text-sm"></i>
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-8 text-right">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="px-4 mb-6">
          <div className="bg-white rounded-2xl shadow-sm p-2">
            <div className="grid grid-cols-4 gap-1">
              {[
                { key: 'all', label: 'Tümü', count: reviews.length },
                { key: 'positive', label: 'Olumlu', count: reviews.filter(r => r.rating >= 4).length },
                { key: 'negative', label: 'Olumsuz', count: reviews.filter(r => r.rating <= 3).length },
                { key: 'no-reply', label: 'Yanıtsız', count: reviews.filter(r => !r.reply).length }
              ].map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`py-2 px-3 rounded-xl text-sm font-medium transition-colors ${
                    activeFilter === filter.key 
                      ? 'bg-blue-100 text-blue-600' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-center">
                    <div>{filter.label}</div>
                    <div className="text-xs opacity-75">({filter.count})</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="px-4">
          {filteredReviews.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
              <i className="ri-star-line text-4xl text-gray-400 mb-4"></i>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                {activeFilter === 'all' && 'Henüz değerlendirme yok'}
                {activeFilter === 'positive' && 'Olumlu değerlendirme yok'}
                {activeFilter === 'negative' && 'Olumsuz değerlendirme yok'}
                {activeFilter === 'no-reply' && 'Yanıtsız değerlendirme yok'}
              </h3>
              <p className="text-gray-600">
                Müşteri değerlendirmeleri burada görünecek
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReviews.map((review) => (
                <div key={review.id} className="bg-white rounded-2xl shadow-sm p-6">
                  {/* Review Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <i className="ri-user-line text-gray-600"></i>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-800">{review.customerName}</span>
                          {review.verified && (
                            <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
                              <i className="ri-check-line text-green-600 text-xs"></i>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <i 
                                key={i}
                                className={`ri-star-${i < review.rating ? 'fill' : 'line'} text-yellow-500 text-sm`}
                              ></i>
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">{timeAgo(review.date)}</span>
                        </div>
                      </div>
                    </div>
                    {!review.reply && (
                      <button
                        onClick={() => openReplyModal(review)}
                        className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-lg"
                      >
                        Yanıtla
                      </button>
                    )}
                  </div>

                  {/* Review Content */}
                  <div className="mb-4">
                    <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                    
                    {review.photos.length > 0 && (
                      <div className="flex gap-2 mt-3">
                        {review.photos.map((photo, index) => (
                          <div key={index} className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                            <i className="ri-image-line text-gray-400"></i>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Business Reply */}
                  {review.reply && (
                    <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4 mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <i className="ri-store-line text-white text-xs"></i>
                        </div>
                        <span className="text-sm font-medium text-blue-800">İşletme Yanıtı</span>
                        <span className="text-xs text-blue-600">{timeAgo(review.reply.date)}</span>
                      </div>
                      <p className="text-blue-800 text-sm leading-relaxed">{review.reply.text}</p>
                    </div>
                  )}

                  {/* Review Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <i className="ri-thumb-up-line"></i>
                      <span>{review.helpful} kişi faydalı buldu</span>
                    </div>
                    
                    {review.reservationDate && (
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <i className="ri-calendar-line"></i>
                        <span>Rezervasyon: {formatDate(review.reservationDate)}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reply Modal */}
      {showReplyModal && selectedReview && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Değerlendirmeyi Yanıtla</h2>
                <button 
                  onClick={() => setShowReplyModal(false)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-600"></i>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              {/* Original Review */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <i className="ri-user-line text-gray-600 text-sm"></i>
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">{selectedReview.customerName}</span>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <i 
                          key={i}
                          className={`ri-star-${i < selectedReview.rating ? 'fill' : 'line'} text-yellow-500 text-xs`}
                        ></i>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 text-sm">{selectedReview.comment}</p>
              </div>

              {/* Reply Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Yanıtınız
                  </label>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                    placeholder="Müşterinize nazik ve profesyonel bir yanıt yazın..."
                    maxLength={500}
                  ></textarea>
                  <div className="flex justify-between mt-1">
                    <p className="text-xs text-gray-500">
                      Yanıtınız herkese açık olarak görünecektir
                    </p>
                    <span className="text-xs text-gray-500">
                      {replyText.length}/500
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowReplyModal(false)}
                    className="flex-1 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl"
                  >
                    İptal
                  </button>
                  <button
                    onClick={handleReply}
                    disabled={!replyText.trim()}
                    className="flex-1 py-3 bg-blue-600 text-white font-medium rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Yanıtı Gönder
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
