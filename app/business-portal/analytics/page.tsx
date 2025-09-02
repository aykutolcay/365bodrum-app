
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function BusinessAnalyticsPage() {
  const [timeRange, setTimeRange] = useState('7d');
  const [activeTab, setActiveTab] = useState('overview');

  // Mock analytics data
  const monthlyData = [
    { month: 'Oca', views: 1200, reservations: 45, revenue: 18900 },
    { month: 'Şub', views: 1350, reservations: 52, revenue: 21800 },
    { month: 'Mar', views: 1180, reservations: 48, revenue: 19600 },
    { month: 'Nis', views: 1420, reservations: 58, revenue: 24200 },
    { month: 'May', views: 1650, reservations: 67, revenue: 28400 },
    { month: 'Haz', views: 1850, reservations: 78, revenue: 32100 },
    { month: 'Tem', views: 2100, reservations: 89, revenue: 37800 }
  ];

  const weeklyData = [
    { day: 'Pzt', views: 240, qrScans: 18 },
    { day: 'Sal', views: 320, qrScans: 24 },
    { day: 'Çar', views: 280, qrScans: 21 },
    { day: 'Per', views: 450, qrScans: 35 },
    { day: 'Cum', views: 520, qrScans: 42 },
    { day: 'Cmt', views: 680, qrScans: 58 },
    { day: 'Paz', views: 590, qrScans: 48 }
  ];

  const categoryData = [
    { name: 'Organik Arama', value: 45, color: '#3B82F6' },
    { name: 'QR Kod', value: 30, color: '#10B981' },
    { name: 'Sosyal Medya', value: 15, color: '#F59E0B' },
    { name: 'Direk Link', value: 10, color: '#EF4444' }
  ];

  const topPages = [
    { page: 'Ana Sayfa', views: 1850, percentage: 42 },
    { page: 'Menü', views: 1240, percentage: 28 },
    { page: 'Rezervasyon', views: 680, percentage: 15 },
    { page: 'Galeri', views: 430, percentage: 10 },
    { page: 'İletişim', views: 220, percentage: 5 }
  ];

  const customerMetrics = [
    { metric: 'Yeni Müşteriler', value: 156, change: '+12%', color: 'text-green-600' },
    { metric: 'Tekrar Gelen', value: 89, change: '+8%', color: 'text-green-600' },
    { metric: 'Ortalama Ziyaret', value: '3.4 dk', change: '+15%', color: 'text-green-600' },
    { metric: 'Dönüşüm Oranı', value: '%4.2', change: '-2%', color: 'text-red-600' }
  ];

  const recentActivity = [
    { type: 'reservation', customer: 'Ahmet Y.', action: 'Rezervasyon yaptı', time: '2 sa önce', icon: 'ri-calendar-check-line', color: 'bg-green-100 text-green-600' },
    { type: 'review', customer: 'Elif K.', action: '5 yıldız verdi', time: '4 sa önce', icon: 'ri-star-fill', color: 'bg-yellow-100 text-yellow-600' },
    { type: 'qr', customer: 'Mehmet T.', action: 'QR kod taradı', time: '6 sa önce', icon: 'ri-qr-code-line', color: 'bg-blue-100 text-blue-600' },
    { type: 'view', customer: 'Zeynep A.', action: 'Profili görüntüledi', time: '1 gün önce', icon: 'ri-eye-line', color: 'bg-purple-100 text-purple-600' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <i className="ri-eye-line text-blue-600"></i>
                  </div>
                  <span className="text-xs text-green-600 font-medium">+12%</span>
                </div>
                <p className="text-2xl font-bold text-gray-800">2,189</p>
                <p className="text-sm text-gray-600">Toplam Görüntülenme</p>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <i className="ri-calendar-check-line text-green-600"></i>
                  </div>
                  <span className="text-xs text-green-600 font-medium">+8%</span>
                </div>
                <p className="text-2xl font-bold text-gray-800">94</p>
                <p className="text-sm text-gray-600">Bu Ay Rezervasyon</p>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                    <i className="ri-star-fill text-yellow-600"></i>
                  </div>
                  <span className="text-xs text-green-600 font-medium">+0.2</span>
                </div>
                <p className="text-2xl font-bold text-gray-800">4.7</p>
                <p className="text-sm text-gray-600">Ortalama Puan</p>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <i className="ri-money-dollar-circle-line text-purple-600"></i>
                  </div>
                  <span className="text-xs text-green-600 font-medium">+15%</span>
                </div>
                <p className="text-2xl font-bold text-gray-800">₺37.8K</p>
                <p className="text-sm text-gray-600">Bu Ay Gelir</p>
              </div>
            </div>

            {/* Weekly Trend Chart */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Haftalık Trend</h3>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                  <YAxis hide />
                  <Tooltip />
                  <Area type="monotone" dataKey="views" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} strokeWidth={2} />
                  <Area type="monotone" dataKey="qrScans" stroke="#10B981" fill="#10B981" fillOpacity={0.1} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Traffic Sources */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Trafik Kaynakları</h3>
              <div className="flex items-center justify-center mb-4">
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {categoryData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm text-gray-700">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-800">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'customers':
        return (
          <div className="space-y-6">
            {/* Customer Metrics */}
            <div className="grid grid-cols-2 gap-4">
              {customerMetrics.map((metric, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-sm p-4">
                  <p className="text-lg font-bold text-gray-800">{metric.value}</p>
                  <p className="text-sm text-gray-600 mb-1">{metric.metric}</p>
                  <span className={`text-xs font-medium ${metric.color}`}>
                    {metric.change}
                  </span>
                </div>
              ))}
            </div>

            {/* Customer Activity */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Müşteri Aktiviteleri</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity.color}`}>
                      <i className={activity.icon}></i>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{activity.customer}</p>
                      <p className="text-xs text-gray-600">{activity.action}</p>
                    </div>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Most Viewed Pages */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">En Çok Görüntülenen Sayfalar</h3>
              <div className="space-y-3">
                {topPages.map((page, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-800">{page.page}</span>
                        <span className="text-sm text-gray-600">{page.views}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${page.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'revenue':
        return (
          <div className="space-y-6">
            {/* Revenue Chart */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Gelir Trendi</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                  <YAxis hide />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Revenue Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <i className="ri-arrow-up-line text-green-600"></i>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-800">₺37,800</p>
                    <p className="text-sm text-gray-600">Bu Ay Gelir</p>
                  </div>
                </div>
                <span className="text-xs text-green-600 font-medium">+15% artış</span>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <i className="ri-wallet-line text-blue-600"></i>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-800">₺425</p>
                    <p className="text-sm text-gray-600">Ortalama Fatura</p>
                  </div>
                </div>
                <span className="text-xs text-green-600 font-medium">+8% artış</span>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <i className="ri-calendar-line text-purple-600"></i>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-800">89</p>
                    <p className="text-sm text-gray-600">Toplam Rezervasyon</p>
                  </div>
                </div>
                <span className="text-xs text-green-600 font-medium">+12% artış</span>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                    <i className="ri-percent-line text-yellow-600"></i>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-800">%78</p>
                    <p className="text-sm text-gray-600">Doluluk Oranı</p>
                  </div>
                </div>
                <span className="text-xs text-green-600 font-medium">+5% artış</span>
              </div>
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
            <h1 className="text-lg font-semibold text-gray-800">Analitik</h1>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="7d">Son 7 Gün</option>
              <option value="30d">Son 30 Gün</option>
              <option value="90d">Son 3 Ay</option>
            </select>
          </div>
        </div>
      </nav>

      {/* Tab Navigation */}
      <div className="fixed top-16 w-full bg-white border-b border-gray-100 z-40">
        <div className="flex">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'overview' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600'
            }`}
          >
            Genel
          </button>
          <button
            onClick={() => setActiveTab('customers')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'customers' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600'
            }`}
          >
            Müşteriler
          </button>
          <button
            onClick={() => setActiveTab('revenue')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'revenue' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600'
            }`}
          >
            Gelir
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-32 pb-20">
        <div className="px-4 py-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
