import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function getManagedRestaurant() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?next=/restaurant')
  const { data: owned } = await supabase.from('restaurants').select('*').eq('owner_id', user.id).maybeSingle()
  if (owned) return { supabase, user, restaurant: owned }
  const { data: staff } = await supabase.from('restaurant_staff').select('restaurants(*)').eq('user_id', user.id).limit(1)
  const restaurant = Array.isArray(staff?.[0]?.restaurants) ? staff[0].restaurants[0] : staff?.[0]?.restaurants
  return { supabase, user, restaurant: restaurant ?? null }
}

export function restaurantDateStart(days = 30) { const date = new Date(); date.setDate(date.getDate() - days); return date.toISOString() }
