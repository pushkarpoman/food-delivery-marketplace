import Image from 'next/image'
import Link from 'next/link'
import { Clock3, Heart, Star } from 'lucide-react'
import type { Restaurant } from '@/lib/marketplace'

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return <Link href={`/restaurants/${restaurant.slug}`} className="group overflow-hidden rounded-[1.75rem] border border-border bg-card transition-transform hover:-translate-y-1">
    <div className="relative aspect-[1.35] bg-muted">{restaurant.cover_image_url ? <Image src={restaurant.cover_image_url} alt={`${restaurant.name} restaurant`} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" /> : <div className="flex h-full items-center justify-center font-serif text-5xl text-primary/35">{restaurant.name[0]}</div>}<span className="absolute right-4 top-4 rounded-full bg-background/85 px-3 py-1 text-xs font-bold backdrop-blur">{restaurant.is_open ? 'Open now' : 'Closed'}</span></div>
    <div className="p-5"><div className="flex items-start justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{restaurant.cuisine_type} · {restaurant.city}</p><h3 className="mt-2 font-serif text-2xl font-bold">{restaurant.name}</h3></div><Heart className="mt-1 size-5 text-muted-foreground" /></div><p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{restaurant.description || 'A CRAVE-approved local favorite.'}</p><div className="mt-5 flex items-center gap-4 text-sm"><span className="flex items-center gap-1 font-semibold"><Star className="size-4 fill-primary text-primary" /> {Number(restaurant.rating).toFixed(1)} <span className="font-normal text-muted-foreground">({restaurant.rating_count})</span></span><span className="text-muted-foreground">{restaurant.price_range || '$$'}</span><span className="flex items-center gap-1 text-muted-foreground"><Clock3 className="size-4" /> {restaurant.estimated_delivery_time || 30} min</span></div></div>
  </Link>
}
