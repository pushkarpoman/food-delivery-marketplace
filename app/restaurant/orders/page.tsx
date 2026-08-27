import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { RestaurantShell } from '@/components/restaurant/restaurant-shell'
import { LiveOrderBoard } from '@/components/restaurant/live-order-board'

export default async function RestaurantOrdersPage() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); if (!user) redirect('/auth/login?next=/restaurant/orders')
  const { data: owned } = await supabase.from('restaurants').select('id,name').eq('owner_id', user.id).limit(1)
  const { data: staff } = owned?.length ? { data: [] } : await supabase.from('restaurant_staff').select('restaurants(id,name)').eq('user_id', user.id).limit(1)
  const restaurant = owned?.[0] ?? (Array.isArray(staff?.[0]?.restaurants) ? staff[0].restaurants[0] : staff?.[0]?.restaurants)
  if (!restaurant) return <main className="min-h-screen p-10"><Link href="/" className="text-primary">Back to CRAVE</Link><h1 className="mt-16 font-serif text-5xl font-bold">No workspace connected</h1></main>
  const { data: orders } = await supabase.from('orders').select('id,order_number,status,total,created_at,order_items(item_name,quantity)').eq('restaurant_id', restaurant.id).order('created_at', { ascending: false }).limit(40)
  return <RestaurantShell name={restaurant.name}><div className="flex items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Live operations</p><h1 className="mt-3 font-serif text-5xl font-bold">Order board</h1><p className="mt-3 text-muted-foreground">Updates appear automatically as orders arrive.</p></div><Link href="/restaurant" className="font-bold text-primary">Dashboard</Link></div><div className="mt-10"><LiveOrderBoard initialOrders={orders ?? []} restaurantId={restaurant.id} /></div></RestaurantShell>
}
