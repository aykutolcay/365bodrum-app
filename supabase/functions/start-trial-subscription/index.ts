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
    const { businessId, planId } = await req.json()
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Check if business already has a subscription
    const { data: existingSubscription } = await supabase
      .from('business_subscriptions')
      .select('*')
      .eq('business_id', businessId)
      .single()

    if (existingSubscription) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Bu işletmenin zaten aktif bir aboneliği var' 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      )
    }

    // Get plan details
    const { data: plan } = await supabase
      .from('subscription_plans')
      .select('*')
      .eq('id', planId)
      .single()

    if (!plan) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Plan bulunamadı' 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 404 }
      )
    }

    const now = new Date()
    const trialEndDate = new Date(now.getTime() + (45 * 24 * 60 * 60 * 1000)) // 45 days from now

    // Create subscription record
    const { error: subscriptionError } = await supabase
      .from('business_subscriptions')
      .insert({
        business_id: businessId,
        plan_id: planId,
        status: 'trial',
        trial_start_date: now.toISOString(),
        trial_end_date: trialEndDate.toISOString()
      })

    if (subscriptionError) {
      throw subscriptionError
    }

    // Update business table
    const { error: businessError } = await supabase
      .from('businesses')
      .update({
        subscription_status: 'trial',
        current_plan_type: plan.plan_type,
        trial_days_remaining: 45
      })
      .eq('id', businessId)

    if (businessError) {
      throw businessError
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: '45 günlük ücretsiz deneme başlatıldı',
        trialEndDate: trialEndDate.toISOString()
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
        status: 400 
      }
    )
  }
})