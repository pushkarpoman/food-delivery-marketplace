import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function FavoritesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?next=/account/favorites')
  const { data: favorites } = await supabase.from('favorites').select('id,created_at,restaurants(name,cuisine_type,city,rating)').eq('user_id', user.id).order('created_at', { ascending: false })
  return <main className="min-h-screen bg-background px-5 py-10 lg:px-8"><div className="mx-auto max-w-4xl"><Link href="/account" className="font-serif text-4xl font-bold tracking-[-0.08em] text-primary">CRAVE<span className="text-foreground">.</span></Link><Link href="/account" className="mt-12 inline-block text-sm font-bold text-primary">← Back to account</Link><h1 className="mt-6 font-serif text-6xl font-bold tracking-[-0.07em]">Saved places.</h1><div className="mt-10 grid gap-4 sm:grid-cols-2">{favorites?.length ? favorites.map((favorite) => { const restaurant = Array.isArray(favorite.restaurants) ? favorite.restaurants[0] : favorite.restaurants; return <article key={favorite.id} className="rounded-3xl border border-border bg-card p-6"><p className="font-serif text-3xl font-bold">{restaurant?.name}</p><p className="mt-2 text-sm text-muted-foreground">{restaurant?.cuisine_type} · {restaurant?.city}</p><p className="mt-5 text-sm font-bold text-primary">★ {restaurant?.rating ?? 'New'}</p></article> }) : <div className="rounded-3xl border border-dashed border-border p-8 text-muted-foreground">Save restaurants from Discover to see them here.</div>}</div></div></main>
}
