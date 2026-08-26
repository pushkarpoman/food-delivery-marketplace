import { NextResponse } from 'next/server'
import { getSupabase } from '@/lib/marketplace'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as { addressId?: string; requestKey?: string } | null
  if (!body?.addressId || !body.requestKey || body.requestKey.length > 120) return NextResponse.json({ error: 'Address and request key are required' }, { status: 400 })
  const supabase = await getSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Sign in required' }, { status: 401 })
  const { data, error } = await supabase.rpc('create_development_order', { address_id: body.addressId, request_key: body.requestKey })
  if (error) {
    const known = ['CART_EMPTY', 'ADDRESS_NOT_FOUND', 'RESTAURANT_UNAVAILABLE', 'ITEM_UNAVAILABLE', 'INVALID_QUANTITY']
    return NextResponse.json({ error: known.includes(error.message) ? error.message : 'Unable to place order' }, { status: 400 })
  }
  return NextResponse.json({ order: data })
}
