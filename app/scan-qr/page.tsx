
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function ScanQRPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [showDiscount, setShowDiscount] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    checkUser().catch(err => {
      console.error('User check error:', err);
      setError('Kullanıcı kontrolü sırasında hata oluştu');
      setLoading(false);
    });
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error) {
        throw error;
      }
      
      setUser(user);
      
      if (!user) {
        const returnUrl = encodeURIComponent('/scan-qr');
        const message = encodeURIComponent('QR kod taramak için giriş yapmanız gerekiyor');
        router.push(`/auth/login?returnUrl=${returnUrl}&message=${message}`);
        return;
      }
    } catch (error) {
      console.error('Kullanıcı kontrolü hatası:', error);
      setError('Kullanıcı bilgileri alınırken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  // Mock işletme bilgisi - QR kod tarandıktan sonra gelecek
  const businessInfo = {
    id: 1,
    name: 'Musto Bistro',
    type: 'Restoran',
    logo: 'Elegant restaurant logo design, Mediterranean cuisine, fine dining, modern typography',
    discount: {
      percentage: 15,
      description: 'Tüm yemeklerde %15 indirim',
      validUntil: '31 Aralık 2024',
      code: 'BODRUM15'
    },
    rating: 4.7,
    reviewCount: 89
  };

  const handleStartScan = async () => {
    try {
      if (!user) {
        const returnUrl = encodeURIComponent('/scan-qr');
        const message = encodeURIComponent('QR kod taramak için giriş yapmanız gerekiyor');
        router.push(`/auth/login?returnUrl=${returnUrl}&message=${message}`);
        return;
      }

      setIsScanning(true);
      setError(null);
      
      // Simüle edilmiş tarama - gerçek uygulamada kamera API kullanılacak
      setTimeout(() => {
        setIsScanning(false);
        setScanResult(businessInfo);
        setShowDiscount(true);
      }, 3000);
    } catch (error) {
      console.error('Scan start error:', error);
      setError('Tarama başlatılırken hata oluştu');
      setIsScanning(false);
    }
  };

  const handleClaimDiscount = async () => {
    try {
      setShowDiscount(false);
      // İndirim kodunu güvenli bir şekilde göster
      const message = `İndirim kodunuz: ${businessInfo.discount.code}`;
      
      // Modal yerine sayfada göster
      setError(null);
      setTimeout(() => {
        alert(message);
      }, 100);
    } catch (error) {
      console.error('Claim discount error:', error);
      setError('İndirim alınırken hata oluştu');
    }
  };

  const handleLeaveReview = () => {
    try {
      setShowDiscount(false);
      setShowReview(true);
      setError(null);
    } catch (error) {
      console.error('Leave review error:', error);
      setError('Değerlendirme sayfası açılırken hata oluştu');
    }
  };

  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  const submitReview = async () => {
    try {
      if (rating === 0) {
        setError('Lütfen puan verin');
        return;
      }
      
      setError(null);
      
      // Burada review API'ye gönderilecek
      setTimeout(() => {
        alert('Değerlendirmeniz kaydedildi! Teşekkürler.');
        setShowReview(false);
        setScanResult(null);
        setRating(0);
        setReviewText('');
      }, 100);
    } catch (error) {
      console.error('Submit review error:', error);
      setError('Değerlendirme gönderilirken hata oluştu');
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

  if (error && !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center p-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-error-warning-line text-2xl text-red-600"></i>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Hata Oluştu</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link 
            href="/auth/login"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-2xl font-semibold"
          >
            Giriş Yap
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
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">QR Kod Tara</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-8 h-8 flex items-center justify-center">
              <i className="ri-flashlight-line text-xl text-gray-600"></i>
            </button>
            <button className="w-8 h-8 flex items-center justify-center">
              <i className="ri-question-line text-xl text-gray-600"></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Error Display */}
      {error && (
        <div className="fixed top-16 left-4 right-4 bg-red-50 border border-red-200 rounded-2xl p-4 z-40">
          <div className="flex items-center gap-3">
            <i className="ri-error-warning-line text-red-600"></i>
            <p className="text-red-800 text-sm">{error}</p>
            <button 
              onClick={() => setError(null)}
              className="ml-auto w-6 h-6 flex items-center justify-center"
            >
              <i className="ri-close-line text-red-600"></i>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {!isScanning && !scanResult && (
          <div className="px-4 py-8">
            {/* Instructions */}
            <div className="text-center mb-8">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-qr-scan-line text-4xl text-blue-600"></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">QR Kod Tarayın</h2>
              <p className="text-gray-600 mb-6">
                İşletmelerdeki QR kodları tarayarak indirim kazanın ve puan verin
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <i className="ri-discount-percent-line text-green-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">İndirim Kazanın</h3>
                  <p className="text-sm text-gray-600">QR kod tarayarak özel indirimler alın</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <i className="ri-star-line text-orange-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Değerlendirme Yapın</h3>
                  <p className="text-sm text-gray-600">Deneyiminizi paylaşın ve puan verin</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <i className="ri-gift-line text-purple-600"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Özel Teklifler</h3>
                  <p className="text-sm text-gray-600">Sadece size özel kampanyalardan haberdar olun</p>
                </div>
              </div>
            </div>

            {/* Scan Button */}
            <button
              onClick={handleStartScan}
              disabled={isScanning}
              className="w-full bg-blue-600 text-white font-semibold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i className="ri-qr-scan-2-line text-xl"></i>
              <span>Taramaya Başla</span>
            </button>

            {/* Recent Scans */}
            <div className="mt-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Son Taramalar</h3>
              <div className="space-y-3">
                <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Elegant%20restaurant%20logo%20design%2C%20Mediterranean%20cuisine%2C%20fine%20dining%2C%20modern%20typography&width=48&height=48&seq=recent-scan-1&orientation=squarish"
                      alt="Restaurant"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">Musto Bistro</h4>
                    <p className="text-sm text-gray-600">2 saat önce • %15 indirim alındı</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <i className="ri-star-fill text-yellow-400 text-sm"></i>
                    <span className="text-sm text-gray-600">5</span>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Luxury%20hotel%20logo%20design%2C%20elegant%20accommodation%2C%20Turkish%20hospitality%2C%20premium%20service&width=48&height=48&seq=recent-scan-2&orientation=squarish"
                      alt="Hotel"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">The Marmara Bodrum</h4>
                    <p className="text-sm text-gray-600">1 gün önce • %20 spa indirimi</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <i className="ri-star-fill text-yellow-400 text-sm"></i>
                    <span className="text-sm text-gray-600">4</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Scanning View */}
        {isScanning && (
          <div className="px-4 py-8">
            <div className="relative">
              {/* Camera Viewfinder */}
              <div className="aspect-square bg-black rounded-3xl overflow-hidden relative">
                <div className="absolute inset-4 border-2 border-white/50 rounded-2xl">
                  {/* Scanning Animation */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500 animate-pulse"></div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500 animate-pulse"></div>
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-blue-500 animate-pulse"></div>
                  <div className="absolute top-0 bottom-0 right-0 w-1 bg-blue-500 animate-pulse"></div>
                </div>
                
                {/* Scanning Line */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-pulse"></div>
                </div>
              </div>

              {/* Instructions */}
              <div className="text-center mt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">QR Kod Taranıyor...</h3>
                <p className="text-gray-600">QR kodu çerçeve içine hizalayın</p>
              </div>

              {/* Cancel Button */}
              <button
                onClick={() => setIsScanning(false)}
                className="w-full mt-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-2xl"
              >
                İptal
              </button>
            </div>
          </div>
        )}

        {/* Discount Modal */}
        {showDiscount && scanResult && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 w-full max-w-sm">
              <div className="text-center">
                {/* Success Icon */}
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-3xl text-green-600"></i>
                </div>

                {/* Business Info */}
                <h3 className="text-xl font-bold text-gray-800 mb-2">{businessInfo.name}</h3>
                <p className="text-gray-600 mb-4">{businessInfo.type}</p>

                {/* Discount */}
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-4 mb-6">
                  <p className="text-white text-2xl font-bold">%{businessInfo.discount.percentage}</p>
                  <p className="text-white/90 text-sm">{businessInfo.discount.description}</p>
                  <p className="text-white/80 text-xs mt-1">
                    Geçerlilik: {businessInfo.discount.validUntil}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={handleClaimDiscount}
                    className="w-full bg-blue-600 text-white font-semibold py-3 rounded-2xl"
                  >
                    İndirimi Al
                  </button>
                  <button
                    onClick={handleLeaveReview}
                    className="w-full border-2 border-gray-200 text-gray-700 font-medium py-3 rounded-2xl"
                  >
                    Değerlendirme Yap
                  </button>
                  <button
                    onClick={() => {
                      setShowDiscount(false);
                      setScanResult(null);
                    }}
                    className="w-full text-gray-500 py-2"
                  >
                    Daha Sonra
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Review Modal */}
        {showReview && scanResult && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
            <div className="bg-white w-full rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">Değerlendirme Yap</h3>
                <button 
                  onClick={() => setShowReview(false)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-600"></i>
                </button>
              </div>

              {/* Business Info */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-2xl">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img 
                    src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28businessInfo.logo%29%7D&width=48&height=48&seq=review-business&orientation=squarish`}
                    alt={businessInfo.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{businessInfo.name}</h4>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <i className="ri-star-fill text-yellow-400 text-sm"></i>
                      <span className="text-sm text-gray-600">{businessInfo.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">({businessInfo.reviewCount} yorum)</span>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-800 mb-3">Puanınız</h4>
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className="text-3xl transition-colors"
                    >
                      <i 
                        className={`ri-star-${star <= rating ? 'fill' : 'line'} ${ 
                          star <= rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      ></i>
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <p className="text-center text-sm text-gray-600 mt-2">
                    {rating === 1 && 'Çok Kötü'}
                    {rating === 2 && 'Kötü'}
                    {rating === 3 && 'Orta'}
                    {rating === 4 && 'İyi'}
                    {rating === 5 && 'Mükemmel'}
                  </p>
                )}
              </div>

              {/* Review Text */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-800 mb-3">Yorumunuz (İsteğe bağlı)</h4>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                  placeholder="Deneyiminizi paylaşın..."
                  maxLength={500}
                ></textarea>
                <p className="text-xs text-gray-500 mt-1">{reviewText.length}/500</p>
              </div>

              {/* Submit Button */}
              <button
                onClick={submitReview}
                disabled={rating === 0}
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Değerlendirmeyi Gönder
              </button>
            </div>
          </div>
        )}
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
          <Link href="/scan-qr" className="flex flex-col items-center py-2 text-blue-600">
            <i className="ri-qr-scan-2-fill text-xl"></i>
            <span className="text-xs mt-1">QR Tara</span>
          </Link>
          <Link href="/favorites" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-heart-line text-xl"></i>
            <span className="text-xs mt-1">Favoriler</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-user-line text-xl"></i>
            <span className="text-xs mt-1">Profil</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
