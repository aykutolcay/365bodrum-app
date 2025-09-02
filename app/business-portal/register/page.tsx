
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function BusinessRegisterPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const router = useRouter();

  // Form state
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: '',
    phone: '',
    email: '',
    address: '',
    description: '',
    website: '',
    realEstateLicense: '', // Emlak yetki belgesi
    socialMedia: {
      instagram: '',
      facebook: '',
      twitter: '',
    },
  });

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (!user) {
        // Kullanıcı girişi gerekli
        const returnUrl = encodeURIComponent('/business-portal/register');
        const message = encodeURIComponent('İşletme kaydı oluşturmak için giriş yapmanız gerekiyor');
        router.push(`/auth/login?returnUrl=${returnUrl}&message=${message}`);
        return;
      }
    } catch (error) {
      console.error('Kullanıcı kontrolü hatası:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name.startsWith('social.')) {
      const socialField = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        socialMedia: {
          ...prev.socialMedia,
          [socialField]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      const returnUrl = encodeURIComponent('/business-portal/register');
      const message = encodeURIComponent('İşletme kaydı oluşturmak için giriş yapmanız gerekiyor');
      router.push(`/auth/login?returnUrl=${returnUrl}&message=${message}`);
      return;
    }

    // Emlak işletmesi için yetki belgesi kontrolü
    if (formData.businessType === 'real-estate' && !formData.realEstateLicense) {
      alert('Emlak işletmeleri için yetki belgesi numarası zorunludur.');
      return;
    }

    setSubmitLoading(true);

    try {
      // İşletme kaydını Supabase'e gönder
      const businessData: any = {
        owner_id: user.id,
        business_name: formData.businessName,
        business_type: formData.businessType,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        description: formData.description,
        website: formData.website,
        social_instagram: formData.socialMedia.instagram,
        social_facebook: formData.socialMedia.facebook,
        social_twitter: formData.socialMedia.twitter,
        is_verified: false, // Admin onayı bekliyor - TÜM KATEGORİLER İÇİN
        is_active: false, // Admin onayından sonra aktif olacak
      };

      // Emlak işletmesi ise yetki belgesi ekle
      if (formData.businessType === 'real-estate') {
        businessData.real_estate_license = formData.realEstateLicense;
        businessData.license_verified = false; // Admin onayı bekliyor
      }

      const { data, error } = await supabase
        .from('businesses')
        .insert(businessData)
        .select()
        .single();

      if (error) throw error;

      const successMessage = 'İşletmeniz başarıyla kaydedildi! Admin onayından sonra yayına çıkacaktır. Onay süreci 24-48 saat sürebilir.';

      alert(successMessage);
      router.push('/business-portal');
    } catch (error: any) {
      alert('Kayıt sırasında bir hata oluştu: ' + error.message);
    } finally {
      setSubmitLoading(false);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/business-portal" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">İşletme Kayıt</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-building-line text-2xl text-blue-600"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">İşletmenizi Kaydedin</h2>
            <p className="text-gray-600">Bodrum'da işletmenizi tanıtın ve müşterilere ulaşın</p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">İşletme Adı *</label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Örn: Musto Bistro"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">İşletme Türü *</label>
              <select
                name="businessType"
                value={formData.businessType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Seçiniz</option>
                <option value="restaurant">Restoran</option>
                <option value="hotel">Otel</option>
                <option value="attraction">Turistik Mekan</option>
                <option value="service">Hizmet</option>
                <option value="healthcare">Sağlık</option>
                <option value="real-estate">Emlak</option>
                <option value="other">Diğer</option>
              </select>
            </div>

            {/* Emlak Yetki Belgesi - Sadece emlak işletmeleri için */}
            {formData.businessType === 'real-estate' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Emlak Yetki Belgesi Numarası *
                </label>
                <input
                  type="text"
                  name="realEstateLicense"
                  value={formData.realEstateLicense}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Örn: 12345/2024"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Emlak Müşavirleri Odası'ndan alınan yetki belgesi numaranızı girin
                </p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Telefon *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+90 (xxx) xxx xx xx"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">E-posta *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="ornek@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Adres *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none"
                placeholder="Tam adresinizi yazın"
                maxLength={500}
                required
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">İşletme Açıklaması</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                placeholder="İşletmenizi tanıtın..."
                maxLength={500}
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://www.example.com"
              />
            </div>

            {/* Social Media */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-gray-700">Sosyal Medya (İsteğe bağlı)</h3>

              <div>
                <input
                  type="text"
                  name="social.instagram"
                  value={formData.socialMedia.instagram}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Instagram kullanıcı adı"
                />
              </div>

              <div>
                <input
                  type="text"
                  name="social.facebook"
                  value={formData.socialMedia.facebook}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Facebook sayfa adı"
                />
              </div>

              <div>
                <input
                  type="text"
                  name="social.twitter"
                  value={formData.socialMedia.twitter}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Twitter kullanıcı adı"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitLoading}
              className="w-full bg-blue-600 text-white font-semibold py-3 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {submitLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Kaydediliyor...</span>
                </div>
              ) : (
                'İşletmeyi Kaydet'
              )}
            </button>
          </form>

          {/* Info */}
          <div className="mt-6 p-4 bg-blue-50 rounded-2xl">
            <div className="flex items-start gap-3">
              <i className="ri-information-line text-blue-600 mt-0.5"></i>
              <div>
                <h4 className="text-sm font-medium text-blue-800 mb-1">Admin Onay Süreci</h4>
                <p className="text-xs text-blue-700">
                  Tüm işletmeler kaydedildikten sonra admin onayından geçer. Onay süreci 24-48 saat sürebilir. 
                  Onaylandıktan sonra işletmeniz yayına çıkacak ve müşteriler tarafından görülebilecektir.
                </p>
              </div>
            </div>
          </div>

          {/* Emlak Özel Bilgi */}
          {formData.businessType === 'real-estate' && (
            <div className="mt-4 p-4 bg-orange-50 rounded-2xl">
              <div className="flex items-start gap-3">
                <i className="ri-home-4-line text-orange-600 mt-0.5"></i>
                <div>
                  <h4 className="text-sm font-medium text-orange-800 mb-1">Emlak Özel Şartları</h4>
                  <p className="text-xs text-orange-700">
                    Emlak işletmeleri için yetki belgesi doğrulaması yapılır ve ücretsiz olarak 2 adet ilan yayınlanabilir. 
                    Daha fazla ilan için bizimle iletişime geçmeniz gerekmektedir.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* General Info */}
          <div className="mt-4 p-4 bg-green-50 rounded-2xl">
            <div className="flex items-start gap-3">
              <i className="ri-shield-check-line text-green-600 mt-0.5"></i>
              <div>
                <h4 className="text-sm font-medium text-green-800 mb-1">Güvenlik ve Kalite</h4>
                <p className="text-xs text-green-700">
                  Tüm işletmeler kalite ve güvenlik açısından değerlendirilir. Sahte veya yanıltıcı bilgiler tespit edilirse kayıt reddedilir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
