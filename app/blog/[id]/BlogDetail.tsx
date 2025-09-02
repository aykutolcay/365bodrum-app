
'use client';
import { useState } from 'react';
import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  image: string;
  category: string;
  author: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  tags: string[];
  views: number;
  likes: number;
}

export default function BlogDetail({ productId }: { productId: string }) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const blogPost: BlogPost = {
    id: productId,
    title: 'Bodrum\'da Gezilecek En Güzel 10 Yer',
    content: `
      <h2>Bodrum'un Büyüleyici Tarihi</h2>
      <p>Bodrum, antik çağlardan günümüze kadar uzanan zengin bir tarihe sahip. Antik Halikarnas şehri olarak bilinen bu güzel yarımada, bugün Türkiye'nin en popüler tatil destinasyonlarından biri haline gelmiş.</p>
      
      <h3>1. Bodrum Kalesi</h3>
      <p>15. yüzyılda Rodos Şövalyeleri tarafından inşa edilen Bodrum Kalesi, şehrin en önemli tarihi yapısı. Günümüzde Sualtı Arkeoloji Müzesi olarak hizmet veriyor.</p>
      
      <h3>2. Antik Tiyatro</h3>
      <p>M.Ö. 4. yüzyılda inşa edilen bu antik tiyatro, 13.000 kişi kapasiteli ve hala etkinliklere ev sahipliği yapıyor.</p>
      
      <h3>3. Marina Bodrum</h3>
      <p>Lüks yatların bulunduğu bu modern marina, alışveriş ve yemek için harika seçenekler sunuyor.</p>
      
      <h3>4. Gümüşlük</h3>
      <p>Sakin bir balıkçı kasabası olan Gümüşlük, muhteşem gün batımları ve taze deniz ürünleriyle ünlü.</p>
      
      <h3>5. Türkbükü</h3>
      <p>Bodrum'un en şık bölgelerinden biri olan Türkbükü, lüks beach club'ları ve restoranlarıyla tanınır.</p>
    `,
    image: 'https://readdy.ai/api/search-image?query=Beautiful%20Bodrum%20castle%20and%20marina%20view%2C%20azure%20Mediterranean%20waters%2C%20white%20buildings%2C%20tourist%20destination%2C%20sunny%20day%2C%20coastal%20landscape%2C%20historic%20architecture&width=400&height=300&seq=blogdetail1&orientation=landscape',
    category: 'travel',
    author: 'Mehmet Yılmaz',
    authorAvatar: 'https://readdy.ai/api/search-image?query=Professional%20travel%20blogger%20portrait%2C%20middle-aged%20Turkish%20man%2C%20friendly%20smile%2C%20casual%20clothing%2C%20Mediterranean%20background&width=100&height=100&seq=author1&orientation=squarish',
    date: '2024-01-15',
    readTime: '5 dk',
    tags: ['Bodrum', 'Gezi', 'Turizm', 'Tatil'],
    views: 1247,
    likes: 89
  };

  const relatedPosts = [
    {
      id: '2',
      title: 'Bodrum\'un En Lezzetli Mekanları',
      image: 'https://readdy.ai/api/search-image?query=Turkish%20seafood%20restaurant%20Bodrum%2C%20fresh%20fish%20dishes%2C%20Mediterranean%20cuisine%2C%20elegant%20dining%20setup&width=150&height=100&seq=related1&orientation=landscape',
      readTime: '7 dk'
    },
    {
      id: '3',
      title: 'Bodrum Kalesi: Tarihin İzinde',
      image: 'https://readdy.ai/api/search-image?query=Bodrum%20Castle%20historic%20fortress%2C%20medieval%20stone%20architecture%2C%20museum%20exhibits&width=150&height=100&seq=related2&orientation=landscape',
      readTime: '8 dk'
    }
  ];

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-40">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/blog" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleBookmark}
                className="w-8 h-8 flex items-center justify-center"
              >
                <i className={`ri-bookmark-${isBookmarked ? 'fill' : 'line'} text-xl ${isBookmarked ? 'text-blue-600' : 'text-gray-700'}`}></i>
              </button>
              <button className="w-8 h-8 flex items-center justify-center">
                <i className="ri-share-line text-xl text-gray-700"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-16">
        {/* Hero Image */}
        <div className="relative h-64">
          <img
            src={blogPost.image}
            alt={blogPost.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <div className="px-4 -mt-8 relative z-10">
          <div className="max-w-md mx-auto">
            {/* Article Info */}
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full">
                  Seyahat
                </span>
                <span className="text-xs text-gray-500">{blogPost.readTime}</span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs text-gray-500">{blogPost.views} görüntülenme</span>
              </div>

              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                {blogPost.title}
              </h1>

              {/* Author Info */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={blogPost.authorAvatar}
                    alt={blogPost.author}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{blogPost.author}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(blogPost.date).toLocaleDateString('tr-TR')}
                    </p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg">
                  Takip Et
                </button>
              </div>

              {/* Article Content */}
              <div 
                className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: blogPost.content }}
              />

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-100">
                {blogPost.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={handleLike}
                    className="flex items-center gap-2"
                  >
                    <i className={`ri-heart-${isLiked ? 'fill' : 'line'} text-xl ${isLiked ? 'text-red-500' : 'text-gray-400'}`}></i>
                    <span className="text-sm text-gray-600">{blogPost.likes + (isLiked ? 1 : 0)}</span>
                  </button>
                  <button className="flex items-center gap-2">
                    <i className="ri-chat-3-line text-xl text-gray-400"></i>
                    <span className="text-sm text-gray-600">12</span>
                  </button>
                </div>
                <button className="flex items-center gap-2 text-blue-600">
                  <i className="ri-share-line text-lg"></i>
                  <span className="text-sm font-medium">Paylaş</span>
                </button>
              </div>
            </div>

            {/* Related Posts */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">İlgili Yazılar</h3>
              <div className="space-y-4">
                {relatedPosts.map((post) => (
                  <Link key={post.id} href={`/blog/${post.id}`} className="block">
                    <div className="flex gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2">
                          {post.title}
                        </h4>
                        <p className="text-xs text-gray-500">{post.readTime}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
