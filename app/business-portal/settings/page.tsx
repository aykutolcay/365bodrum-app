
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function BusinessSettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [profileData, setProfileData] = useState({
    businessName: 'Deniz Restaurant',
    email: 'info@denizrestaurant.com',
    phone: '0252 123 45 67',
    whatsapp: '0252 123 45 67',
    address: 'Neyzen Tevfik Cad. No:15 Bodrum/Muğla',
    description: 'Bodrum\'un en güzel deniz manzaralı restoranı. Taze deniz ürünleri ve geleneksel Türk mutfağının lezzetlerini sunuyoruz.',
    website: 'https://www.denizrestaurant.com',
    workingHours: '09:00-24:00',
    capacity: '120'
  });

  const [notificationSettings, setNotificationSettings] = useState({
    newReservations: true,
    reviewAlerts: true,
    marketingEmails: false,
    qrScans: true,
    weeklyReports: true,
    promotionalOffers: false
  });

  const [privacySettings, setPrivacySettings] = useState({
    showPhone: true,
    showEmail: true,
    showAddress: true,
    allowReviews: true,
    showStats: false,
    dataSharing: false
  });

  const [operationalSettings, setOperationalSettings] = useState({
    autoConfirmReservations: false,
    maxReservationDays: 30,
    minimumGroupSize: 1,
    maximumGroupSize: 12,
    reservationDeadline: 2, // hours
    allowCancellation: true,
    cancellationDeadline: 4 // hours
  });

  const handleSaveProfile = () => {
    // Mock save functionality
    console.log('Saving profile:', profileData);
    alert('Profil bilgileri güncellendi!');
  };

  const handleToggleNotification = (setting) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleTogglePrivacy = (setting) => {
    setPrivacySettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleToggleOperational = (setting) => {
    setOperationalSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleLogout = () => {
    // Mock logout functionality
    console.log('Logging out...');
    alert('Çıkış yapılıyor...');
    // In real app, would clear auth and redirect
  };

  const handleDeleteAccount = () => {
    // Mock delete functionality
    console.log('Deleting account...');
    alert('Hesap silme işlemi başlatıldı. E-posta adresinize onay gönderildi.');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">Temel Bilgiler</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">İşletme Adı</label>
                  <input
                    type="text"
                    value={profileData.businessName}
                    onChange={(e) => setProfileData({...profileData, businessName: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp</label>
                    <input
                      type="tel"
                      value={profileData.whatsapp}
                      onChange={(e) => setProfileData({...profileData, whatsapp: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Adres</label>
                  <textarea
                    value={profileData.address}
                    onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none"
                    maxLength={500}
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Açıklama</label>
                  <textarea
                    value={profileData.description}
                    onChange={(e) => setProfileData({...profileData, description: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                    maxLength={500}
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">İşletme Detayları</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                  <input
                    type="url"
                    value={profileData.website}
                    onChange={(e) => setProfileData({...profileData, website: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://www.example.com"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Çalışma Saatleri</label>
                    <input
                      type="text"
                      value={profileData.workingHours}
                      onChange={(e) => setProfileData({...profileData, workingHours: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="09:00-24:00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Kapasite</label>
                    <input
                      type="number"
                      value={profileData.capacity}
                      onChange={(e) => setProfileData({...profileData, capacity: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="100"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleSaveProfile}
              className="w-full py-4 bg-blue-600 text-white font-medium rounded-xl"
            >
              Değişiklikleri Kaydet
            </button>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">Bildirim Tercihleri</h3>
              <div className="space-y-4">
                {[
                  { key: 'newReservations', label: 'Yeni Rezervasyonlar', description: 'Yeni rezervasyon bildirimleri alın' },
                  { key: 'reviewAlerts', label: 'Değerlendirme Bildirimleri', description: 'Yeni yorumlar için bildirim alın' },
                  { key: 'qrScans', label: 'QR Tarama Bildirimleri', description: 'QR kod tarandığında bildirim alın' },
                  { key: 'weeklyReports', label: 'Haftalık Raporlar', description: 'Haftalık performans raporları alın' },
                  { key: 'marketingEmails', label: 'Pazarlama E-postaları', description: 'Yeni özellikler ve kampanyalar' },
                  { key: 'promotionalOffers', label: 'Promosyon Teklifleri', description: 'Özel indirim ve teklifler' }
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800">{setting.label}</h4>
                      <p className="text-sm text-gray-600">{setting.description}</p>
                    </div>
                    <button
                      onClick={() => handleToggleNotification(setting.key)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        notificationSettings[setting.key] ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                        notificationSettings[setting.key] ? 'translate-x-6' : 'translate-x-0.5'
                      }`}></div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">Gizlilik Ayarları</h3>
              <div className="space-y-4">
                {[
                  { key: 'showPhone', label: 'Telefon Numarasını Göster', description: 'Telefon numaranız herkese görünür olsun' },
                  { key: 'showEmail', label: 'E-mail Adresini Göster', description: 'E-mail adresiniz herkese görünür olsun' },
                  { key: 'showAddress', label: 'Adresi Göster', description: 'Tam adresiniz herkese görünür olsun' },
                  { key: 'allowReviews', label: 'Değerlendirmelere İzin Ver', description: 'Müşteriler yorum yapabilsin' },
                  { key: 'showStats', label: 'İstatistikleri Göster', description: 'Temel istatistikler görüntülensin' },
                  { key: 'dataSharing', label: 'Veri Paylaşımı', description: 'Analitik verilerin paylaşılmasına izin ver' }
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800">{setting.label}</h4>
                      <p className="text-sm text-gray-600">{setting.description}</p>
                    </div>
                    <button
                      onClick={() => handleTogglePrivacy(setting.key)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        privacySettings[setting.key] ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                        privacySettings[setting.key] ? 'translate-x-6' : 'translate-x-0.5'
                      }`}></div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'operations':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">Rezervasyon Ayarları</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">Otomatik Onaylama</h4>
                    <p className="text-sm text-gray-600">Rezervasyonlar otomatik olarak onaylansın</p>
                  </div>
                  <button
                    onClick={() => handleToggleOperational('autoConfirmReservations')}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      operationalSettings.autoConfirmReservations ? 'bg-blue-500' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                      operationalSettings.autoConfirmReservations ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">İptal İzni</h4>
                    <p className="text-sm text-gray-600">Müşteriler rezervasyon iptal edebilsin</p>
                  </div>
                  <button
                    onClick={() => handleToggleOperational('allowCancellation')}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      operationalSettings.allowCancellation ? 'bg-blue-500' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                      operationalSettings.allowCancellation ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">Rezervasyon Limitleri</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Maksimum Rezervasyon Süresi (gün)</label>
                  <input
                    type="number"
                    value={operationalSettings.maxReservationDays}
                    onChange={(e) => setOperationalSettings({...operationalSettings, maxReservationDays: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="1"
                    max="365"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Min. Grup Boyutu</label>
                    <input
                      type="number"
                      value={operationalSettings.minimumGroupSize}
                      onChange={(e) => setOperationalSettings({...operationalSettings, minimumGroupSize: parseInt(e.target.value)})}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Max. Grup Boyutu</label>
                    <input
                      type="number"
                      value={operationalSettings.maximumGroupSize}
                      onChange={(e) => setOperationalSettings({...operationalSettings, maximumGroupSize: parseInt(e.target.value)})}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Rezervasyon Son Saati (saat önce)</label>
                    <input
                      type="number"
                      value={operationalSettings.reservationDeadline}
                      onChange={(e) => setOperationalSettings({...operationalSettings, reservationDeadline: parseInt(e.target.value)})}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="0"
                      max="48"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">İptal Son Saati (saat önce)</label>
                    <input
                      type="number"
                      value={operationalSettings.cancellationDeadline}
                      onChange={(e) => setOperationalSettings({...operationalSettings, cancellationDeadline: parseInt(e.target.value)})}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="0"
                      max="48"
                      disabled={!operationalSettings.allowCancellation}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'account':
        return (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">Hesap İşlemleri</h3>
              <div className="space-y-4">
                <Link 
                  href="/business-portal/settings/change-password"
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-lock-line text-gray-600"></i>
                    <div>
                      <h4 className="font-medium text-gray-800">Şifre Değiştir</h4>
                      <p className="text-sm text-gray-600">Hesap şifrenizi güncelleyin</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line text-gray-400"></i>
                </Link>

                <button
                  onClick={() => setShowLogoutModal(true)}
                  className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <i className="ri-logout-box-line text-gray-600"></i>
                    <div className="text-left">
                      <h4 className="font-medium text-gray-800">Çıkış Yap</h4>
                      <p className="text-sm text-gray-600">Hesabınızdan güvenli çıkış yapın</p>
                    </div>
                  </div>
                  <i className="ri-arrow-right-s-line text-gray-400"></i>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-red-600 mb-4">Tehlikeli İşlemler</h3>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="w-full flex items-center justify-between p-4 border border-red-200 rounded-xl hover:bg-red-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <i className="ri-delete-bin-line text-red-600"></i>
                  <div className="text-left">
                    <h4 className="font-medium text-red-600">Hesabı Sil</h4>
                    <p className="text-sm text-red-500">Bu işlem geri alınamaz</p>
                  </div>
                </div>
                <i className="ri-arrow-right-s-line text-red-400"></i>
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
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
            <h1 className="text-lg font-semibold text-gray-800">Ayarlar</h1>
          </div>
        </div>
      </nav>

      {/* Tab Navigation */}
      <div className="fixed top-16 w-full bg-white border-b border-gray-100 z-40">
        <div className="flex overflow-x-auto">
          {[
            { key: 'profile', label: 'Profil', icon: 'ri-user-line' },
            { key: 'notifications', label: 'Bildirimler', icon: 'ri-notification-line' },
            { key: 'privacy', label: 'Gizlilik', icon: 'ri-shield-line' },
            { key: 'operations', label: 'İşlemler', icon: 'ri-settings-line' },
            { key: 'account', label: 'Hesap', icon: 'ri-account-circle-line' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 min-w-0 py-3 px-2 text-xs font-medium flex flex-col items-center gap-1 ${
                activeTab === tab.key 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600'
              }`}
            >
              <i className={`${tab.icon} text-lg`}></i>
              <span className="truncate">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-32 pb-20">
        <div className="px-4 py-6">
          {renderTabContent()}
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-logout-box-line text-2xl text-red-600"></i>
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">Çıkış Yap</h2>
              <p className="text-gray-600">
                Hesabınızdan çıkış yapmak istediğinizden emin misiniz?
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl"
              >
                İptal
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 py-3 bg-red-600 text-white font-medium rounded-xl"
              >
                Çıkış Yap
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-delete-bin-line text-2xl text-red-600"></i>
              </div>
              <h2 className="text-xl font-bold text-red-600 mb-2">Hesabı Sil</h2>
              <p className="text-gray-600">
                Bu işlem geri alınamaz. Tüm verileriniz kalıcı olarak silinecektir.
              </p>
            </div>
            
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <h4 className="font-medium text-red-800 mb-2">Silinecek veriler:</h4>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• İşletme profili ve bilgileri</li>
                <li>• Tüm rezervasyonlar</li>
                <li>• Müşteri değerlendirmeleri</li>
                <li>• QR kodları ve istatistikler</li>
                <li>• Tüm ayarlar ve tercihler</li>
              </ul>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl"
              >
                İptal
              </button>
              <button
                onClick={handleDeleteAccount}
                className="flex-1 py-3 bg-red-600 text-white font-medium rounded-xl"
              >
                Hesabı Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
