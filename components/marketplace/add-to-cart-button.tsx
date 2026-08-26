'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import type { MenuItem, Restaurant } from '@/lib/marketplace'

export function AddToCartButton({ item, restaurant }: { item: MenuItem; restaurant: Restaurant }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  async function add() {
    setBusy(true)
    const response = await fetch('/api/cart/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ restaurantId: restaurant.id, menuItemId: item.id, quantity: 1 }) })
    if (response.status === 401) router.push(`/auth/login?next=${encodeURIComponent(`/restaurants/${restaurant.slug}`)}`)
    else if (response.ok) router.push('/cart')
    setBusy(false)
  }
  return <button onClick={add} disabled={busy || !item.is_available} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 disabled:opacity-50" aria-label={`Add ${item.name} to cart`}>{busy ? <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" /> : <Plus className="size-5" />}</button>
}
