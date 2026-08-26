import { NextResponse } from 'next/server'
import { getSupabase } from '@/lib/marketplace'

export async function POST(request: Request) {
  const form = await request.formData(); const orderId = String(form.get('orderId') ?? ''); const status = String(form.get('status') ?? '')
  const allowed = ['RESTAURANT_ACCEPTED','PREPARING','READY_FOR_PICKUP']
  if (!orderId || !allowed.includes(status)) return NextResponse.json({ error: 'Invalid transition' }, { status: 400 })
  const supabase = await getSupabase(); const { data: { user } } = await supabase.auth.getUser(); if (!user) return NextResponse.redirect(new URL('/auth/login?next=/restaurant/orders', request.url))
  const { error } = await supabase.rpc('transition_order_status', { target_order: orderId, next_status: status, transition_reason: 'Restaurant dashboard action' })
  if (error) return NextResponse.json({ error: 'Unable to update order' }, { status: 400 })
  return NextResponse.redirect(new URL(`/restaurant/orders/${orderId}`, request.url), 303)
}
