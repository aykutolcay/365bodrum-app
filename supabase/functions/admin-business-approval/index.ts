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

    const { action, businessId, approved, adminNotes, category } = await req.json()

    if (action === 'get_pending_businesses') {
      // Get all pending businesses by category
      let query = supabase
        .from('businesses')
        .select('*')
        .eq('is_verified', false)
        .order('created_at', { ascending: true })

      // Filter by category if specified
      if (category && category !== 'all') {
        query = query.eq('business_type', category)
      }

      const { data: businesses, error } = await query

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          businesses: businesses || []
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'approve_business') {
      // Approve or reject business
      const updateData = {
        is_verified: approved,
        is_active: approved,
        admin_notes: adminNotes,
        updated_at: new Date().toISOString()
      }

      if (approved) {
        updateData.verified_at = new Date().toISOString()
      }

      const { data, error } = await supabase
        .from('businesses')
        .update(updateData)
        .eq('id', businessId)
        .select()
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          message: approved ? 'İşletme onaylandı ve yayınlandı' : 'İşletme kaydı reddedildi',
          business: data
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'get_business_stats') {
      // Get business statistics for admin dashboard
      const { data: stats, error } = await supabase
        .from('businesses')
        .select('business_type, is_verified, is_active, license_verified')

      if (error) throw error

      const businessStats = {
        total: stats?.length || 0,
        pending: stats?.filter(b => !b.is_verified).length || 0,
        approved: stats?.filter(b => b.is_verified && b.is_active).length || 0,
        rejected: stats?.filter(b => b.is_verified === false && b.admin_notes).length || 0,
        byCategory: {}
      }

      // Count by category
      const categories = ['restaurant', 'hotel', 'attraction', 'service', 'healthcare', 'real-estate', 'other']
      categories.forEach(cat => {
        const categoryStats = stats?.filter(b => b.business_type === cat) || []
        businessStats.byCategory[cat] = {
          total: categoryStats.length,
          pending: categoryStats.filter(b => !b.is_verified).length,
          approved: categoryStats.filter(b => b.is_verified && b.is_active).length
        }
      })

      return new Response(
        JSON.stringify({
          success: true,
          stats: businessStats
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