
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface SubscriptionPlan {
  id: string;
  plan_name: string;
  plan_type: string;
  monthly_price: number;
  features: any;
  max_reservations: number;
  is_featured: boolean;
}

export default function SubscriptionPage() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [currentPlan, setCurrentPlan] = useState('none');
  const [showTrialModal, setShowTrialModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await fetch('/api/supabase/functions/get-subscription-plans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      const data = await response.json();
      if (data.success) {
        setPlans(data.plans);
      }
    } catch (error) {
      console.error('Plans fetch error:', error);
      // Fallback to mock data
      setPlans([
        {
          id: '1',
          plan_name: 'Temel Plan',
          plan_type: 'basic',
          monthly_price: 299,
          features: {
            listing: true,
            basic_analytics: true,
            customer_support: false,
            social_media: false,
            priority_placement: false
          },
          max_reservations: 50,
          is_featured: false
        },
        {
          id: '2',
          plan_name: 'Premium Plan',
          plan_type: 'premium',  
          monthly_price: 599,
          features: {
            listing: true,
            basic_analytics: true,
            customer_support: true,
            social_media: false,
            priority_placement: true,
            advanced_analytics: true
          },
          max_reservations: -1,
          is_featured: true
        },
        {
          id: '3',
          plan_name: 'Pro Plan',
          plan_type: 'pro',
          monthly_price: 999,
          features: {
            listing: true,
            basic_analytics: true,
            customer_support: true,
            social_media: true,
            priority_placement: true,
            advanced_analytics: true,
            custom_branding: true
          },
          max_reservations: -1,
          is_featured: false
        }
      ]);
    }
  };

  const getFeatureList = (features: any) => {
    const featureMap = {
      listing: 'Temel Listeleme',
      basic_analytics: 'Temel Analitik',
      customer_support: 'Müşteri Desteği',
      social_media: 'Sosyal Medya Entegrasyonu',
      priority_placement: 'Öne Çıkan Yerleşim',
      advanced_analytics: 'Gelişmiş Analitik',
      custom_branding: 'Özel Markalaşma'
    };

    return Object.entries(features)
      .filter(([key, value]) => value === true)
      .map(([key]) => featureMap[key as keyof typeof featureMap]);
  };

  const handleStartTrial = async () => {
    if (!selectedPlan) return;
    
    setLoading(true);
    try {
      const response = await fetch('/api/supabase/functions/start-trial-subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          businessId: 'mock-business-id', // Gerçek uygulamada auth'dan gelecek
          planId: selectedPlan
        })
      });
      
      const data = await response.json();
      if (data.success) {
        setShowTrialModal(false);
        // Success feedback
        alert('✅ 45 günlük ücretsiz denemeniz başlatıldı!');
        // Redirect to business portal
        window.location.href = '/business-portal';
      } else {
        alert('❌ Hata: ' + data.error);
      }
    } catch (error) {
      console.error('Trial start error:', error);
      alert('❌ Bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = (planId: string) => {
    setSelectedPlan(planId);
    setShowTrialModal(true);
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
            <h1 className="text-lg font-semibold text-gray-800">Abonelik Planları</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Current Plan Status */}
        <div className="px-4 py-6">
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="ri-vip-crown-line text-blue-600 text-xl"></i>
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-bold text-gray-800">Mevcut Planınız</h2>
                <p className="text-gray-600">
                  {currentPlan === 'none' ? 'Henüz abonelik yok' : 'Premium Plan'}
                </p>
              </div>
              {currentPlan !== 'none' && (
                <div className="text-right">
                  <p className="text-sm text-gray-600">Sonraki ödeme</p>
                  <p className="font-semibold text-gray-800">15 Ocak 2025</p>
                </div>
              )}
            </div>
            
            {currentPlan === 'none' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <i className="ri-information-line text-yellow-600"></i>
                  <div>
                    <p className="text-sm font-medium text-yellow-800">
                      İşletmenizi listelemek için bir plan seçmelisiniz
                    </p>
                    <p className="text-xs text-yellow-700 mt-1">
                      45 günlük ücretsiz deneme ile başlayın
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Subscription Plans */}
        <div className="px-4">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Planları Karşılaştır</h3>
          
          <div className="space-y-4">
            {plans.map((plan) => (
              <div 
                key={plan.id}
                className={`bg-white rounded-2xl shadow-sm border-2 transition-colors ${
                  plan.is_featured 
                    ? 'border-blue-500 relative' 
                    : 'border-gray-100'
                }`}
              >
                {plan.is_featured && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-xs font-medium">
                      En Popüler
                    </span>
                  </div>
                )}
                
                <div className="p-6">
                  <div className="text-center mb-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">
                      {plan.plan_name}
                    </h4>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-3xl font-bold text-gray-800">
                        ₺{plan.monthly_price}
                      </span>
                      <span className="text-gray-600">/ay</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      {plan.max_reservations === -1 
                        ? 'Sınırsız rezervasyon' 
                        : `${plan.max_reservations} rezervasyon/ay`
                      }
                    </p>
                  </div>

                  <div className="space-y-3 mb-6">
                    {getFeatureList(plan.features).map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <i className="ri-check-line text-green-500"></i>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleSubscribe(plan.id)}
                    className={`w-full py-3 rounded-xl font-medium transition-colors ${
                      plan.is_featured
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {currentPlan === plan.plan_type 
                      ? 'Mevcut Plan' 
                      : '45 Gün Ücretsiz Dene'
                    }
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="px-4 mt-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Sık Sorulan Sorular</h3>
          
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-800 mb-2">
                  Ücretsiz deneme nasıl çalışır?
                </h4>
                <p className="text-sm text-gray-600">
                  45 gün boyunca tüm özellikleri ücretsiz kullanabilirsiniz. Şu an için ödeme almıyoruz, sistemi test edebilirsiniz.
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-800 mb-2">
                  Planımı ne zaman değiştirebilirim?
                </h4>
                <p className="text-sm text-gray-600">
                  İstediğiniz zaman planınızı yükseltebilir veya düşürebilirsiniz. Değişiklikler hemen etkili olur.
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-800 mb-2">
                  İptal etmek istersem ne olur?
                </h4>
                <p className="text-sm text-gray-600">
                  İstediğiniz zaman iptal edebilirsiniz. İptal sonrası hemen hizmet durdurulur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trial Confirmation Modal */}
      {showTrialModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Ücretsiz Deneme</h2>
              <button 
                onClick={() => setShowTrialModal(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <i className="ri-close-line text-gray-600"></i>
              </button>
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3">
                <i className="ri-gift-line text-green-600"></i>
                <div>
                  <p className="text-sm font-medium text-green-800">
                    45 Günlük Ücretsiz Deneme
                  </p>
                  <p className="text-xs text-green-700">
                    Şu an için ödeme almıyoruz. Tüm özellikleri test edebilirsiniz!
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {plans.find(p => p.id === selectedPlan)?.plan_name}
                </h3>
                <p className="text-gray-600">
                  ₺{plans.find(p => p.id === selectedPlan)?.monthly_price}/ay
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-4">
                <h4 className="font-medium text-gray-800 mb-2">Plan Özellikleri:</h4>
                <div className="space-y-2">
                  {plans.find(p => p.id === selectedPlan) && 
                    getFeatureList(plans.find(p => p.id === selectedPlan)!.features).map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <i className="ri-check-line text-green-500 text-sm"></i>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
            
            <button 
              onClick={handleStartTrial}
              disabled={loading}
              className="w-full bg-blue-600 text-white font-medium py-4 rounded-xl disabled:opacity-50"
            >
              {loading ? 'Başlatılıyor...' : 'Ücretsiz Denemeyi Başlat'}
            </button>
            
            <p className="text-xs text-gray-500 text-center mt-4">
              45 gün sonra plan otomatik olarak aktif hale gelir
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
