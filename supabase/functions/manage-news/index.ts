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

    // Get user from JWT
    const jwt = authHeader.replace('Bearer ', '')
    const { data: { user }, error: userError } = await supabase.auth.getUser(jwt)
    if (userError || !user) throw new Error('Unauthorized')

    // Check if user is admin
    if (user.email !== 'welcometobodruminfo@gmail.com') {
      return new Response(
        JSON.stringify({ error: 'Bu işlem için admin yetkisi gerekli' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 403 }
      )
    }

    const { action, newsId, newsData, category, isPublished, isFeatured } = await req.json()

    if (action === 'get_all_news') {
      // Get all news items for admin
      let query = supabase
        .from('news')
        .select('*')
        .order('created_at', { ascending: false })

      // Filter by category if specified
      if (category && category !== 'all') {
        query = query.eq('category', category)
      }

      const { data: news, error } = await query

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          news: news || []
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'get_published_news') {
      // Get published news for public
      let query = supabase
        .from('news')
        .select('*')
        .eq('is_published', true)
        .order('publish_date', { ascending: false })

      // Filter by category if specified
      if (category && category !== 'all') {
        query = query.eq('category', category)
      }

      const { data: news, error } = await query

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          news: news || []
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'get_news_by_id') {
      // Get single news item by ID
      const { data: news, error } = await supabase
        .from('news')
        .select('*')
        .eq('id', newsId)
        .single()

      if (error) throw error

      // Increment view count
      await supabase
        .from('news')
        .update({ views: (news.views || 0) + 1 })
        .eq('id', newsId)

      return new Response(
        JSON.stringify({
          success: true,
          news: { ...news, views: (news.views || 0) + 1 }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'create_news') {
      // Create new news item
      const { data, error } = await supabase
        .from('news')
        .insert({
          ...newsData,
          created_by: user.id,
          publish_date: newsData.is_published ? new Date().toISOString() : null
        })
        .select()
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          message: 'Haber başarıyla oluşturuldu',
          news: data
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'update_news') {
      // Update existing news item
      const updateData = {
        ...newsData,
        updated_at: new Date().toISOString()
      }

      // Set publish date if publishing for first time
      if (newsData.is_published && !newsData.publish_date) {
        updateData.publish_date = new Date().toISOString()
      }

      const { data, error } = await supabase
        .from('news')
        .update(updateData)
        .eq('id', newsId)
        .select()
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          message: 'Haber başarıyla güncellendi',
          news: data
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'toggle_publish') {
      // Toggle publish status
      const updateData: any = {
        is_published: isPublished,
        updated_at: new Date().toISOString()
      }

      if (isPublished) {
        updateData.publish_date = new Date().toISOString()
      }

      const { data, error } = await supabase
        .from('news')
        .update(updateData)
        .eq('id', newsId)
        .select()
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          message: isPublished ? 'Haber yayınlandı' : 'Haber yayından kaldırıldı',
          news: data
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'toggle_featured') {
      // Toggle featured status
      const { data, error } = await supabase
        .from('news')
        .update({
          is_featured: isFeatured,
          updated_at: new Date().toISOString()
        })
        .eq('id', newsId)
        .select()
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          message: isFeatured ? 'Haber öne çıkarıldı' : 'Haber öne çıkarma kaldırıldı',
          news: data
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'delete_news') {
      // Delete news item
      const { error } = await supabase
        .from('news')
        .delete()
        .eq('id', newsId)

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          message: 'Haber başarıyla silindi'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'get_news_stats') {
      // Get news statistics for admin dashboard
      const { data: stats, error } = await supabase
        .from('news')
        .select('id, category, is_published, views, priority')

      if (error) throw error

      const newsStats = {
        total: stats?.length || 0,
        published: stats?.filter(n => n.is_published).length || 0,
        draft: stats?.filter(n => !n.is_published).length || 0,
        totalViews: stats?.reduce((sum, n) => sum + (n.views || 0), 0) || 0,
        highPriority: stats?.filter(n => n.priority === 'high').length || 0,
        byCategory: {}
      }

      // Count by category
      const categories = ['announcement', 'tourism', 'culture', 'business', 'events']
      categories.forEach(cat => {
        const categoryStats = stats?.filter(n => n.category === cat) || []
        newsStats.byCategory[cat] = categoryStats.length
      })

      return new Response(
        JSON.stringify({
          success: true,
          stats: newsStats
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Geçersiz işlem' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    )

  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})