import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function RestaurantDashboard() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); if (!user) redirect('/auth/login?next=/restaurant')
  const { data: restaurant } = await supabase.from('restaurants').select('id,name').eq('owner_id', user.id).maybeSingle()
  const { data: orders } = restaurant ? await supabase.from('orders').select('status,total').eq('restaurant_id', restaurant.id).gte('created_at', new Date().toISOString().slice(0,10)) : { data: [] }
  const list = orders ?? []; const revenue = list.reduce((sum, order) => sum + Number(order.total), 0)
  const stats = [['Today’s orders', list.length], ['New', list.filter((o) => o.status === 'CONFIRMED').length], ['Preparing', list.filter((o) => o.status === 'PREPARING').length], ['Revenue', `₹${revenue.toFixed(0)}`]]
  return <main className="min-h-screen bg-background px-5 py-10 text-foreground lg:px-8"><div className="mx-auto max-w-6xl"><Link href="/" className="font-serif text-4xl font-bold tracking-[-0.08em] text-primary">CRAVE<span className="text-foreground">.</span></Link><div className="mt-16 flex items-end justify-between"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Restaurant workspace</p><h1 className="mt-3 font-serif text-6xl font-bold tracking-[-0.07em]">{restaurant?.name ?? 'Dashboard'}</h1></div><Link href="/restaurant/orders" className="rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground">Open order board</Link></div>{!restaurant ? <p className="mt-10 text-muted-foreground">No restaurant workspace is connected to this account.</p> : <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([label,value]) => <div key={String(label)} className="rounded-3xl border border-border bg-card p-6"><p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</p><p className="mt-6 font-serif text-4xl font-bold">{value}</p></div>)}</div>}</div></main>
}
