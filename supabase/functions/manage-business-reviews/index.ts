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
    const { action, businessId, reviewId, replyText } = await req.json()
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    if (action === 'get_reviews') {
      // Get all reviews for the business
      const { data: reviews, error } = await supabase
        .from('business_reviews')
        .select(`
          *,
          user_profiles(full_name, avatar_url),
          reservations(reservation_date)
        `)
        .eq('business_id', businessId)
        .order('created_at', { ascending: false })

      if (error) throw error

      // Calculate average rating and distribution
      const totalReviews = reviews?.length || 0
      const averageRating = totalReviews > 0 
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews 
        : 0

      const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
        star,
        count: reviews?.filter(r => r.rating === star).length || 0,
        percentage: totalReviews > 0 ? ((reviews?.filter(r => r.rating === star).length || 0) / totalReviews) * 100 : 0
      }))

      return new Response(
        JSON.stringify({ 
          success: true, 
          reviews: reviews || [],
          metrics: {
            totalReviews,
            averageRating: parseFloat(averageRating.toFixed(1)),
            ratingDistribution
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'reply_to_review') {
      // Add business reply to review
      const { error } = await supabase
        .from('business_reviews')
        .update({
          business_reply: replyText,
          business_reply_date: new Date().toISOString()
        })
        .eq('id', reviewId)
        .eq('business_id', businessId)

      if (error) throw error

      // Log the reply activity
      await supabase
        .from('business_activity_log')
        .insert({
          business_id: businessId,
          activity_type: 'review_reply',
          description: `Müşteri değerlendirmesine yanıt verildi`,
          metadata: { reviewId, replyText: replyText.substring(0, 100) + '...' }
        })

      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Yanıtınız başarıyla gönderildi' 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'get_review_stats') {
      // Get review statistics for dashboard
      const { data: reviews, error } = await supabase
        .from('business_reviews')
        .select('rating, created_at, business_reply')
        .eq('business_id', businessId)

      if (error) throw error

      const now = new Date()
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate())
      
      const recentReviews = reviews?.filter(r => new Date(r.created_at) >= lastMonth) || []
      const unansweredReviews = reviews?.filter(r => !r.business_reply) || []
      
      const positiveReviews = reviews?.filter(r => r.rating >= 4) || []
      const negativeReviews = reviews?.filter(r => r.rating <= 3) || []

      return new Response(
        JSON.stringify({ 
          success: true, 
          stats: {
            totalReviews: reviews?.length || 0,
            recentReviews: recentReviews.length,
            unansweredReviews: unansweredReviews.length,
            positiveReviews: positiveReviews.length,
            negativeReviews: negativeReviews.length,
            averageRating: reviews?.length > 0 
              ? parseFloat((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1))
              : 0
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'Invalid action' 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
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