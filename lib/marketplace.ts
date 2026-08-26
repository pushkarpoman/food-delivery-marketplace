import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export type Restaurant = {
  id: string
  name: string
  slug: string
  description: string | null
  logo_url: string | null
  cover_image_url: string | null
  city: string
  cuisine_type: string
  price_range: string | null
  rating: number
  rating_count: number
  delivery_fee: number
  estimated_delivery_time: number | null
  is_open: boolean
  approval_status: string
}

export type MenuItem = {
  id: string
  restaurant_id: string
  category_id: string | null
  name: string
  description: string | null
  image_url: string | null
  price: number
  discount_price: number | null
  is_veg: boolean
  is_vegan: boolean
  is_available: boolean
  preparation_time: number | null
  menu_item_addons?: { id: string; name: string; price: number; is_available: boolean }[]
}

export async function getSupabase() {
  const cookieStore = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => cookieStore.getAll(), setAll: (cookiesToSet) => cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)) } },
  )
}

export async function getCurrentUser() {
  const supabase = await getSupabase()
  const { data } = await supabase.auth.getUser()
  return data.user
}

export async function listRestaurants({ query, city, page = 1, pageSize = 12 }: { query?: string; city?: string; page?: number; pageSize?: number } = {}) {
  const supabase = await getSupabase()
  let request = supabase.from('restaurants').select('*', { count: 'exact' }).eq('is_active', true).eq('approval_status', 'APPROVED').order('rating', { ascending: false })
  if (query) request = request.or(`name.ilike.%${query}%,cuisine_type.ilike.%${query}%,description.ilike.%${query}%`)
  if (city) request = request.ilike('city', `%${city}%`)
  const from = (page - 1) * pageSize
  const { data, count, error } = await request.range(from, from + pageSize - 1)
  if (error) throw error
  return { restaurants: (data ?? []) as Restaurant[], count: count ?? 0 }
}

export async function getRestaurant(slug: string) {
  const supabase = await getSupabase()
  const { data: restaurant, error } = await supabase.from('restaurants').select('*').eq('slug', slug).eq('is_active', true).eq('approval_status', 'APPROVED').maybeSingle()
  if (error) throw error
  if (!restaurant) return null
  const { data: categories } = await supabase.from('menu_categories').select('id,name,description,display_order').eq('restaurant_id', restaurant.id).eq('is_active', true).order('display_order')
  const { data: items } = await supabase.from('menu_items').select('*,menu_item_addons(id,name,price,is_available)').eq('restaurant_id', restaurant.id).eq('is_available', true).order('created_at')
  return { restaurant: restaurant as Restaurant, categories: categories ?? [], items: (items ?? []) as MenuItem[] }
}

export async function getFavorites() {
  const supabase = await getSupabase()
  const { data, error } = await supabase.from('favorites').select('restaurant_id, restaurants(*)').order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export function money(value: number | string | null | undefined) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(value ?? 0))
}
