import { createClient } from '@/lib/supabase/server'

export async function getDeliveryPartner() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const { data } = await supabase.from('delivery_partners').select('id,user_id,vehicle_type,vehicle_number,is_online,is_verified,current_latitude,current_longitude').eq('user_id', user.id).maybeSingle()
  return data
}

export async function getDeliveryPartnerOrders(partnerId: string) {
  const supabase = await createClient()
  const { data } = await supabase.from('delivery_assignments').select('id,order_id,status,assigned_at,accepted_at,picked_up_at,delivered_at,orders(id,order_number,total,delivery_address_id,created_at,restaurants(name,address,city))').eq('delivery_partner_id', partnerId).order('updated_at', { ascending: false })
  return (data ?? []).map((item) => { const order = Array.isArray(item.orders) ? item.orders[0] : item.orders; return { ...item, orders: order ? { ...order, restaurants: Array.isArray(order.restaurants) ? order.restaurants[0] : order.restaurants } : order } })
}

export function nextDeliveryStatus(status: string) {
  const next: Record<string, string> = { ASSIGNED: 'ACCEPTED', ACCEPTED: 'ARRIVED_AT_RESTAURANT', ARRIVED_AT_RESTAURANT: 'PICKED_UP', PICKED_UP: 'OUT_FOR_DELIVERY', OUT_FOR_DELIVERY: 'ARRIVED_AT_CUSTOMER', ARRIVED_AT_CUSTOMER: 'DELIVERED' }
  return next[status]
}

export function formatDeliveryStatus(status: string) {
  return status.replaceAll('_', ' ').toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())
}
