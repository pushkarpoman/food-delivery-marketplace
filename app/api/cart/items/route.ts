import { NextResponse } from 'next/server'
import { getSupabase } from '@/lib/marketplace'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const restaurantId = typeof body?.restaurantId === 'string' ? body.restaurantId : ''
  const menuItemId = typeof body?.menuItemId === 'string' ? body.menuItemId : ''
  const quantity = Number(body?.quantity)
  if (!restaurantId || !menuItemId || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) return NextResponse.json({ error: 'Invalid cart item' }, { status: 400 })
  const supabase = await getSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Sign in required' }, { status: 401 })
  const { data: item, error: itemError } = await supabase.from('menu_items').select('id,restaurant_id,price,discount_price,is_available').eq('id', menuItemId).eq('restaurant_id', restaurantId).eq('is_available', true).maybeSingle()
  if (itemError || !item) return NextResponse.json({ error: 'Item unavailable' }, { status: 400 })
  const { data: existing } = await supabase.from('carts').select('id,restaurant_id').eq('user_id', user.id).maybeSingle()
  if (existing && existing.restaurant_id !== restaurantId) return NextResponse.json({ error: 'CART_RESTAURANT_CONFLICT', message: 'Your cart has items from another restaurant.' }, { status: 409 })
  const { data: cart, error: cartError } = existing ? { data: existing, error: null } : await supabase.from('carts').insert({ user_id: user.id, restaurant_id: restaurantId }).select('id,restaurant_id').single()
  if (cartError || !cart) return NextResponse.json({ error: 'Could not create cart' }, { status: 500 })
  const unitPrice = Number(item.discount_price ?? item.price)
  const { error } = await supabase.from('cart_items').upsert({ cart_id: cart.id, menu_item_id: menuItemId, quantity, unit_price: unitPrice }, { onConflict: 'cart_id,menu_item_id' })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ ok: true, cartId: cart.id })
}
