import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const url = new URL(req.url)
    const businessId = url.searchParams.get('businessId')
    
    if (!businessId) {
      return new Response(
        JSON.stringify({ error: 'Business ID gerekli' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      )
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // İşletme bilgilerini al
    const { data: business, error: businessError } = await supabase
      .from('businesses')
      .select('*')
      .eq('id', businessId)
      .single()

    if (businessError || !business) {
      return new Response(
        JSON.stringify({ error: 'İşletme bulunamadı' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 404 }
      )
    }

    // İşletmenin menü/fiyat listesi öğelerini al
    const { data: menuItems, error: menuError } = await supabase
      .from('business_menu_items')
      .select('*')
      .eq('business_id', businessId)
      .eq('is_active', true)
      .order('category', { ascending: true })
      .order('display_order', { ascending: true })

    if (menuError) {
      throw menuError
    }

    // Kategorileri grupla
    const categories = [...new Set(menuItems?.map(item => item.category) || [])]
      .map(categoryId => {
        const categoryItems = menuItems?.filter(item => item.category === categoryId) || []
        return {
          id: categoryId,
          name: getCategoryName(categoryId, business.business_type),
          icon: getCategoryIcon(categoryId, business.business_type),
          items: categoryItems
        }
      })

    return new Response(
      JSON.stringify({
        success: true,
        business: {
          id: business.id,
          name: business.business_name,
          type: business.business_type,
          description: business.description,
          phone: business.phone,
          address: business.address,
          logo: business.logo_url
        },
        categories: categories,
        totalItems: menuItems?.length || 0
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )

  } catch (error) {
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})

function getCategoryName(categoryId: string, businessType: string): string {
  const categoryNames: Record<string, Record<string, string>> = {
    restaurant: {
      'meze': 'Mezeler',
      'corbalar': 'Çorbalar',
      'salatalar': 'Salatalar',
      'ana-yemek': 'Ana Yemekler',
      'tatli': 'Tatlılar',
      'icecek': 'İçecekler'
    },
    hotel: {
      'standard': 'Standard Odalar',
      'deluxe': 'Deluxe Odalar',
      'suite': 'Suite Odalar',
      'villa': 'Villalar'
    },
    spa: {
      'masaj': 'Masajlar',
      'bakim': 'Yüz Bakımı',
      'tedavi': 'Tedaviler',
      'paket': 'Paket Programlar'
    }
  }

  return categoryNames[businessType]?.[categoryId] || categoryId
}

function getCategoryIcon(categoryId: string, businessType: string): string {
  const categoryIcons: Record<string, Record<string, string>> = {
    restaurant: {
      'meze': 'ri-bowl-line',
      'corbalar': 'ri-bowl-fill',
      'salatalar': 'ri-leaf-line',
      'ana-yemek': 'ri-restaurant-line',
      'tatli': 'ri-cake-3-line',
      'icecek': 'ri-cup-line'
    },
    hotel: {
      'standard': 'ri-hotel-bed-line',
      'deluxe': 'ri-vip-crown-line',
      'suite': 'ri-building-4-line',
      'villa': 'ri-home-4-line'
    },
    spa: {
      'masaj': 'ri-hand-heart-line',
      'bakim': 'ri-magic-line',
      'tedavi': 'ri-heart-pulse-line',
      'paket': 'ri-gift-line'
    }
  }

  return categoryIcons[businessType]?.[categoryId] || 'ri-list-line'
}