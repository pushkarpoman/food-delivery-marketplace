import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { formatDeliveryStatus, nextDeliveryStatus } from '@/lib/delivery'

export default async function DeliveryOrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect(`/auth/login?next=/delivery/orders/${id}`)
  const { data: partner } = await supabase.from('delivery_partners').select('id,is_verified').eq('user_id', user.id).maybeSingle()
  if (!partner) notFound()
  const { data: assignment } = await supabase.from('delivery_assignments').select('id,order_id,status,assigned_at,accepted_at,picked_up_at,delivered_at,orders(order_number,total,created_at,delivery_address_id,restaurants(name,address,city),addresses(label,address_line_1,address_line_2,city,state,postal_code))').eq('order_id', id).eq('delivery_partner_id', partner.id).maybeSingle()
  if (!assignment) notFound()
  const order = assignment.orders?.[0]
  const restaurant = order?.restaurants?.[0]
  const address = order?.addresses?.[0]
  const next = nextDeliveryStatus(assignment.status)
  return <main className="min-h-screen bg-background px-5 py-8 text-foreground lg:px-10"><div className="mx-auto max-w-3xl"><Link href="/delivery/orders" className="text-sm font-bold text-primary">← All deliveries</Link><div className="mt-10 flex flex-wrap items-start justify-between gap-5"><div><p className="font-mono text-sm text-primary">{order?.order_number}</p><h1 className="mt-3 font-serif text-5xl font-bold">Delivery route</h1><p className="mt-3 text-muted-foreground">{restaurant?.name || 'Restaurant'} · {formatDeliveryStatus(assignment.status)}</p></div><div className="rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">{formatDeliveryStatus(assignment.status)}</div></div><div className="mt-10 grid gap-4 md:grid-cols-2"><section className="rounded-3xl border border-border p-6"><p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Pickup</p><h2 className="mt-3 font-serif text-3xl font-bold">{restaurant?.name}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{restaurant?.address}, {restaurant?.city}</p></section><section className="rounded-3xl border border-border p-6"><p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Drop-off</p><h2 className="mt-3 font-serif text-3xl font-bold">Customer address</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{address?.address_line_1 || 'Address details are hidden until pickup.'}{address?.city ? `, ${address.city}` : ''}</p></section></div><div className="mt-6 rounded-3xl border border-border p-6"><div className="flex items-center justify-between"><p className="font-bold">Delivery value</p><p className="text-2xl font-bold">₹{Number(order?.total || 0).toFixed(0)}</p></div>{next && partner.is_verified && <form action="/api/delivery/transition" method="post" className="mt-6"><input type="hidden" name="assignmentId" value={assignment.id}/><input type="hidden" name="orderId" value={assignment.order_id}/><input type="hidden" name="status" value={next}/><button className="w-full rounded-full bg-primary px-5 py-4 font-bold text-primary-foreground">Mark as {formatDeliveryStatus(next)}</button></form>}{!partner.is_verified && <p className="mt-5 text-sm text-muted-foreground">Your profile must be verified before accepting deliveries.</p>}</div></div></main>
}
