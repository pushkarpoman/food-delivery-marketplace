import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const form = await request.formData()
  const assignmentId = String(form.get('assignmentId') ?? '')
  const status = String(form.get('status') ?? '')
  const allowed = ['ACCEPTED','ARRIVED_AT_RESTAURANT','PICKED_UP','OUT_FOR_DELIVERY','ARRIVED_AT_CUSTOMER','DELIVERED','REJECTED']
  if (!assignmentId || !allowed.includes(status)) return NextResponse.json({ error: 'Invalid transition' }, { status: 400 })
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.redirect(new URL('/auth/login?next=/delivery', request.url))
  const { error } = await supabase.rpc('transition_delivery_assignment', { target: assignmentId, next: status })
  if (error) return NextResponse.json({ error: 'Unable to update delivery status' }, { status: 400 })
  return NextResponse.redirect(new URL(`/delivery/orders/${form.get('orderId')}`, request.url), 303)
}
