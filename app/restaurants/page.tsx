import Link from 'next/link'
import { Search } from 'lucide-react'
import { listRestaurants } from '@/lib/marketplace'
import { RestaurantCard } from '@/components/marketplace/restaurant-card'
import { CraveNav } from '@/components/landing/crave-nav'

export default async function RestaurantsPage({ searchParams }: { searchParams: Promise<{ q?: string; city?: string }> }) {
  const params = await searchParams
  const { restaurants, count } = await listRestaurants({ query: params.q, city: params.city })
  return <main className="min-h-screen bg-background text-foreground"><CraveNav /><section className="mx-auto max-w-7xl px-5 pb-20 pt-32 lg:px-8"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Discover nearby</p><h1 className="mt-3 max-w-3xl font-serif text-6xl font-bold leading-[0.88] tracking-[-0.07em] md:text-8xl">Find your<br /><em className="font-normal">next favorite.</em></h1></div><form className="flex w-full max-w-md items-center gap-3 rounded-full border border-border bg-card px-5 py-3" action="/restaurants"><Search className="size-5 text-muted-foreground" /><input name="q" defaultValue={params.q} placeholder="Search restaurants, cuisines, dishes" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" /><button className="font-bold text-primary">Search</button></form></div><div className="mt-14 flex items-center justify-between border-b border-border pb-5"><p className="text-sm text-muted-foreground">{count} places to explore</p><Link href="/search" className="text-sm font-bold text-primary">Try advanced search</Link></div>{restaurants.length ? <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{restaurants.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}</div> : <div className="mt-10 rounded-[2rem] border border-dashed border-border bg-card p-16 text-center"><h2 className="font-serif text-3xl font-bold">No matches yet</h2><p className="mt-3 text-muted-foreground">Try a different craving or city.</p></div>}</section></main>
}
