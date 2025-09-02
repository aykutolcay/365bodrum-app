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
    const { businessId, timeRange = '7d' } = await req.json()
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Calculate date range
    const now = new Date()
    let startDate = new Date()
    
    switch (timeRange) {
      case '7d':
        startDate.setDate(now.getDate() - 7)
        break
      case '30d':
        startDate.setDate(now.getDate() - 30)
        break
      case '90d':
        startDate.setDate(now.getDate() - 90)
        break
      default:
        startDate.setDate(now.getDate() - 7)
    }

    // Get business analytics data
    const { data: analytics, error: analyticsError } = await supabase
      .from('business_analytics')
      .select('*')
      .eq('business_id', businessId)
      .gte('date', startDate.toISOString().split('T')[0])
      .order('date', { ascending: true })

    if (analyticsError) {
      throw analyticsError
    }

    // Get reservation data
    const { data: reservations, error: reservationsError } = await supabase
      .from('reservations')
      .select('*, created_at, status')
      .eq('business_id', businessId)
      .gte('created_at', startDate.toISOString())

    if (reservationsError) {
      throw reservationsError
    }

    // Get review data
    const { data: reviews, error: reviewsError } = await supabase
      .from('business_reviews')
      .select('*, created_at, rating')
      .eq('business_id', businessId)
      .gte('created_at', startDate.toISOString())

    if (reviewsError) {
      throw reviewsError
    }

    // Get QR scan data
    const { data: qrScans, error: qrScansError } = await supabase
      .from('qr_scan_history')
      .select('*, scanned_at')
      .eq('business_id', businessId)
      .gte('scanned_at', startDate.toISOString())

    if (qrScansError) {
      throw qrScansError
    }

    // Calculate metrics
    const totalViews = analytics?.reduce((sum, item) => sum + (item.views || 0), 0) || 0
    const totalReservations = reservations?.length || 0
    const averageRating = reviews?.length > 0 
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
      : 0
    const totalQRScans = qrScans?.length || 0

    // Group data by day for charts
    const dailyData = {}
    
    // Process analytics data
    analytics?.forEach(item => {
      const date = item.date
      if (!dailyData[date]) {
        dailyData[date] = { date, views: 0, qrScans: 0, reservations: 0 }
      }
      dailyData[date].views += item.views || 0
    })

    // Process QR scans
    qrScans?.forEach(scan => {
      const date = scan.scanned_at.split('T')[0]
      if (!dailyData[date]) {
        dailyData[date] = { date, views: 0, qrScans: 0, reservations: 0 }
      }
      dailyData[date].qrScans += 1
    })

    // Process reservations
    reservations?.forEach(reservation => {
      const date = reservation.created_at.split('T')[0]
      if (!dailyData[date]) {
        dailyData[date] = { date, views: 0, qrScans: 0, reservations: 0 }
      }
      dailyData[date].reservations += 1
    })

    const chartData = Object.values(dailyData).sort((a, b) => a.date.localeCompare(b.date))

    // Calculate traffic sources (mock data for now)
    const trafficSources = [
      { name: 'Organik Arama', value: 45, color: '#3B82F6' },
      { name: 'QR Kod', value: 30, color: '#10B981' },
      { name: 'Sosyal Medya', value: 15, color: '#F59E0B' },
      { name: 'Direk Link', value: 10, color: '#EF4444' }
    ]

    return new Response(
      JSON.stringify({ 
        success: true,
        data: {
          metrics: {
            totalViews,
            totalReservations,
            averageRating: parseFloat(averageRating.toFixed(1)),
            totalQRScans
          },
          chartData,
          trafficSources,
          reservations: reservations || [],
          reviews: reviews || [],
          qrScans: qrScans || []
        }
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