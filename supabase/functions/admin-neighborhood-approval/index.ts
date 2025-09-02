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

    const { action, neighborhoodId, approved, adminNotes } = await req.json()

    if (action === 'get_pending_neighborhoods') {
      // Get all pending neighborhood suggestions
      const { data: neighborhoods, error } = await supabase
        .from('neighborhood_suggestions')
        .select('*')
        .eq('is_approved', false)
        .order('created_at', { ascending: true })

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          neighborhoods: neighborhoods || []
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'get_neighborhood_stats') {
      // Get neighborhood statistics
      const { data: totalCount } = await supabase
        .from('neighborhood_suggestions')
        .select('id', { count: 'exact' })

      const { data: pendingCount } = await supabase
        .from('neighborhood_suggestions')
        .select('id', { count: 'exact' })
        .eq('is_approved', false)

      const { data: approvedCount } = await supabase
        .from('neighborhood_suggestions')
        .select('id', { count: 'exact' })
        .eq('is_approved', true)

      return new Response(
        JSON.stringify({
          success: true,
          stats: {
            total: totalCount?.length || 0,
            pending: pendingCount?.length || 0,
            approved: approvedCount?.length || 0
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'approve_neighborhood') {
      // Approve or reject neighborhood suggestion
      const updateData = {
        is_approved: approved,
        admin_notes: adminNotes,
        updated_at: new Date().toISOString()
      }

      if (approved) {
        updateData.approved_at = new Date().toISOString()
      }

      const { data, error } = await supabase
        .from('neighborhood_suggestions')
        .update(updateData)
        .eq('id', neighborhoodId)
        .select()
        .single()

      if (error) throw error

      // If approved, add to main neighborhoods table or update existing
      if (approved) {
        const { error: insertError } = await supabase
          .from('neighborhoods')
          .upsert({
            name: data.name,
            description: data.description,
            type: data.type,
            population: data.population,
            features: data.features,
            attractions: data.attractions,
            is_active: true,
            updated_at: new Date().toISOString()
          }, {
            onConflict: 'name'
          })

        if (insertError) {
          console.error('Error adding to neighborhoods:', insertError)
        }
      }

      return new Response(
        JSON.stringify({
          success: true,
          message: approved ? 'Mahalle önerisi onaylandı ve yayınlandı' : 'Mahalle önerisi reddedildi',
          neighborhood: data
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