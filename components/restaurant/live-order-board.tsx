'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { RealtimePostgresChangesPayload } from '@supabase/supabase-js'

const nextStatus: Record<string, string> = { CONFIRMED: 'RESTAURANT_ACCEPTED', RESTAURANT_ACCEPTED: 'PREPARING', PREPARING: 'READY_FOR_PICKUP' }
export function LiveOrderBoard({ initialOrders, restaurantId }: { initialOrders: any[]; restaurantId: string }) {
  const [orders, setOrders] = useState(initialOrders)
  useEffect(() => { const supabase = createClient(); const channel = supabase.channel(`restaurant-orders-${restaurantId}`).on('postgres_changes', { event: '*', schema: 'public', table: 'orders', filter: `restaurant_id=eq.${restaurantId}` }, (payload: RealtimePostgresChangesPayload<{ [key: string]: unknown }>) => { if (payload.eventType === 'INSERT') setOrders((current) => [payload.new, ...current]); if (payload.eventType === 'UPDATE') setOrders((current) => current.map((order) => order.id === payload.new.id ? { ...order, ...payload.new } : order)) }).subscribe(); return () => { supabase.removeChannel(channel) } }, [restaurantId])
  async function advance(id: string, status: string) { const response = await fetch('/api/restaurant/orders/status', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ orderId: id, status }) }); if (!response.ok) return; setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order)) }
  return <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{orders.map((order) => <article key={order.id} className="rounded-3xl border border-border bg-card p-5"><Link href={`/restaurant/orders/${order.id}`}><p className="font-mono text-sm text-primary">{order.order_number}</p><p className="mt-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">{order.status.replaceAll('_', ' ')}</p><p className="mt-4 font-bold">{order.order_items?.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0) ?? 0} items</p><p className="mt-1 text-sm text-muted-foreground">₹{Number(order.total).toFixed(0)}</p></Link>{nextStatus[order.status] && <button onClick={() => advance(order.id, nextStatus[order.status])} className="mt-5 w-full rounded-full bg-primary px-3 py-2 text-sm font-bold text-primary-foreground">Move to {nextStatus[order.status].replaceAll('_', ' ')}</button>}</article>)}</div>
}
