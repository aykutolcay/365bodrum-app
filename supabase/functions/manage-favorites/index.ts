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
    const authHeader = req.headers.get('Authorization')!
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: { headers: { Authorization: authHeader } }
    })

    // Kullanıcı kimliğini al
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      throw new Error('Kullanıcı doğrulanamadı')
    }

    const { action, businessId } = await req.json()

    if (action === 'toggle') {
      // Favori durumunu kontrol et
      const { data: existing } = await supabase
        .from('user_favorites')
        .select('id')
        .eq('user_id', user.id)
        .eq('business_id', businessId)
        .single()

      if (existing) {
        // Favorilerden çıkar
        const { error } = await supabase
          .from('user_favorites')
          .delete()
          .eq('user_id', user.id)
          .eq('business_id', businessId)

        if (error) throw error

        return new Response(
          JSON.stringify({ 
            success: true,
            isFavorite: false,
            message: 'Favorilerden çıkarıldı'
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      } else {
        // Favorilere ekle
        const { error } = await supabase
          .from('user_favorites')
          .insert({
            user_id: user.id,
            business_id: businessId
          })

        if (error) throw error

        // Kullanıcı istatistiklerini güncelle
        await supabase
          .from('user_stats')
          .update({ 
            favorite_count: supabase.sql`favorite_count + 1`
          })
          .eq('user_id', user.id)

        return new Response(
          JSON.stringify({ 
            success: true,
            isFavorite: true,
            message: 'Favorilere eklendi'
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }
    } else if (action === 'list') {
      // Kullanıcının favori işletmelerini listele
      const { data: favorites, error } = await supabase
        .from('user_favorites')
        .select(`
          id,
          created_at,
          businesses (
            id,
            business_name,
            business_type,
            address,
            phone,
            rating,
            review_count,
            image_url
          )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          favorites: favorites || []
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else if (action === 'check') {
      // Belirli bir işletmenin favori olup olmadığını kontrol et
      const { data: favorite } = await supabase
        .from('user_favorites')
        .select('id')
        .eq('user_id', user.id)
        .eq('business_id', businessId)
        .single()

      return new Response(
        JSON.stringify({ 
          success: true,
          isFavorite: !!favorite
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

  } catch (error) {
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400 
      }
    )
  }
})