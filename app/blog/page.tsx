'use client';
import { useState } from 'react';
import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'Tümü', count: 24 },
    { id: 'travel', name: 'Seyahat', count: 8 },
    { id: 'food', name: 'Yemek', count: 6 },
    { id: 'culture', name: 'Kültür', count: 5 },
    { id: 'events', name: 'Etkinlik', count: 3 },
    { id: 'tips', name: 'İpuçları', count: 2 }
  ];

  const blogPosts: BlogPost[] = [
    {
      id: '1',
      title: 'Bodrum\'da Gezilecek En Güzel 10 Yer',
      excerpt: 'Bodrum\'un en popüler turistik mekanlarını keşfedin. Tarihi yerlerden muhteşem plajlara kadar...',
      content: 'Bodrum\'un tarihi ve doğal güzellikleri...',
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20Bodrum%20castle%20and%20marina%20view%2C%20azure%20Mediterranean%20waters%2C%20white%20buildings%2C%20tourist%20destination%2C%20sunny%20day%2C%20coastal%20landscape%2C%20historic%20architecture&width=400&height=250&seq=blog1&orientation=landscape',
      category: 'travel',
      author: 'Mehmet Yılmaz',
      date: '2024-01-15',
      readTime: '5 dk',
      tags: ['Bodrum', 'Gezi', 'Turizm']
    },
    {
      id: '2',
      title: 'Bodrum\'un En Lezzetli Mekanları',
      excerpt: 'Deniz ürünlerinden geleneksel Türk mutfağına kadar Bodrum\'da tadılması gereken lezzetler...',
      content: 'Bodrum\'un mutfak kültürü...',
      image: 'https://readdy.ai/api/search-image?query=Turkish%20seafood%20restaurant%20Bodrum%2C%20fresh%20fish%20dishes%2C%20Mediterranean%20cuisine%2C%20elegant%20dining%20setup%2C%20coastal%20restaurant%20atmosphere%2C%20traditional%20Turkish%20food%20presentation&width=400&height=250&seq=blog2&orientation=landscape',
      category: 'food',
      author: 'Ayşe Demir',
      date: '2024-01-12',
      readTime: '7 dk',
      tags: ['Yemek', 'Restoran', 'Lezzet']
    },
    {
      id: '3',
      title: 'Bodrum Kalesi: Tarihin İzinde',
      excerpt: 'Şövalye Kalesi olarak da bilinen Bodrum Kalesi\'nin büyüleyici hikayesi ve görülmesi gerekenler...',
      content: 'Bodrum Kalesi\'nin tarihi önemi...',
      image: 'https://readdy.ai/api/search-image?query=Bodrum%20Castle%20historic%20fortress%2C%20medieval%20stone%20architecture%2C%20Knights%20of%20Rhodes%2C%20museum%20exhibits%2C%20ancient%20artifacts%2C%20Mediterranean%20backdrop%2C%20cultural%20heritage%20site&width=400&height=250&seq=blog3&orientation=landscape',
      category: 'culture',
      author: 'Prof. Dr. Ahmet Kaya',
      date: '2024-01-10',
      readTime: '8 dk',
      tags: ['Tarih', 'Kale', 'Müze']
    },
    {
      id: '4',
      title: 'Bodrum Gece Hayatı Rehberi',
      excerpt: 'Bodrum\'un ünlü gece kulüplerinden sakin bar atmosferlerine kadar eğlence mekanları...',
      content: 'Bodrum\'da gece eğlencesi...',
      image: 'https://readdy.ai/api/search-image?query=Bodrum%20nightlife%20scene%2C%20luxury%20beach%20clubs%2C%20DJ%20performances%2C%20colorful%20lights%2C%20party%20atmosphere%2C%20Mediterranean%20night%20entertainment%2C%20modern%20club%20interior&width=400&height=250&seq=blog4&orientation=landscape',
      category: 'events',
      author: 'Can Özkan',
      date: '2024-01-08',
      readTime: '6 dk',
      tags: ['Gece Hayatı', 'Eğlence', 'Kulüp']
    },
    {
      id: '5',
      title: 'Bodrum\'da Alışveriş Rehberi',
      excerpt: 'Geleneksel çarşılardan modern AVM\'lere kadar Bodrum\'da alışveriş yapılacak yerler...',
      content: 'Bodrum alışveriş mekanları...',
      image: 'https://readdy.ai/api/search-image?query=Bodrum%20traditional%20bazaar%20market%2C%20Turkish%20handicrafts%2C%20souvenirs%2C%20colorful%20textiles%2C%20local%20products%2C%20shopping%20street%2C%20Mediterranean%20market%20atmosphere&width=400&height=250&seq=blog5&orientation=landscape',
      category: 'tips',
      author: 'Elif Şahin',
      date: '2024-01-05',
      readTime: '4 dk',
      tags: ['Alışveriş', 'Çarşı', 'Hediyelik']
    },
    {
      id: '6',
      title: 'Bodrum\'da Su Sporları',
      excerpt: 'Dalış, yelken, jet ski ve daha fazlası... Bodrum\'da yapabileceğiniz su sporları aktiviteleri...',
      content: 'Bodrum su sporları imkanları...',
      image: 'https://readdy.ai/api/search-image?query=Water%20sports%20activities%20Bodrum%2C%20sailing%20boats%2C%20diving%20equipment%2C%20jet%20ski%2C%20crystal%20clear%20turquoise%20waters%2C%20Mediterranean%20sea%20sports%2C%20summer%20activities&width=400&height=250&seq=blog6&orientation=landscape',
      category: 'travel',
      author: 'Murat Öztürk',
      date: '2024-01-03',
      readTime: '5 dk',
      tags: ['Su Sporları', 'Aktivite', 'Dalış']
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow-sm z-40">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">Blog</h1>
            <Link href="/blog/create" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-add-line text-xl text-blue-600"></i>
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-16 px-4">
        <div className="max-w-md mx-auto">
          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Blog yazılarında ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 border border-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* Featured Post */}
          <div className="mb-6">
            <Link href={`/blog/${filteredPosts[0]?.id}`} className="block">
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                <div className="relative h-48">
                  <img
                    src={filteredPosts[0]?.image}
                    alt={filteredPosts[0]?.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                      Öne Çıkan
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {filteredPosts[0]?.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {filteredPosts[0]?.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <span>{filteredPosts[0]?.author}</span>
                      <span>•</span>
                      <span>{filteredPosts[0]?.readTime}</span>
                    </div>
                    <span>{new Date(filteredPosts[0]?.date || '').toLocaleDateString('tr-TR')}</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Blog Posts List */}
          <div className="space-y-4">
            {filteredPosts.slice(1).map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`} className="block">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          {categories.find(c => c.id === post.category)?.name}
                        </span>
                        <span className="text-xs text-gray-500">{post.readTime}</span>
                      </div>
                      <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{post.author}</span>
                        <span>{new Date(post.date).toLocaleDateString('tr-TR')}</span>
                      </div>
                    </div>
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-6 text-center">
            <button className="px-6 py-3 bg-white text-gray-600 rounded-xl border border-gray-200 font-medium">
              Daha Fazla Yükle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}