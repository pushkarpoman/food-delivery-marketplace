import Link from 'next/link'
import { getDeliveryPartner, getDeliveryPartnerOrders, formatDeliveryStatus } from '@/lib/delivery'

export default async function DeliveryOrders() {
  const partner = await getDeliveryPartner()
  if (!partner) return <main className="p-8"><Link href="/auth/login" className="text-primary">Sign in to continue</Link></main>
  const assignments = await getDeliveryPartnerOrders(partner.id)
  return <main className="min-h-screen bg-background px-5 py-8 text-foreground lg:px-10"><div className="mx-auto max-w-4xl"><Link href="/delivery" className="text-sm font-bold text-primary">← Delivery dashboard</Link><h1 className="mt-10 font-serif text-5xl font-bold">All deliveries</h1><div className="mt-8 grid gap-3">{assignments.map((item) => <Link href={`/delivery/orders/${item.order_id}`} key={item.id} className="flex items-center justify-between gap-4 rounded-3xl border border-border p-5"><div><p className="font-mono text-sm text-primary">{item.orders?.order_number}</p><p className="mt-1 font-bold">{item.orders?.restaurants?.name || 'Restaurant'}</p></div><p className="text-sm font-bold">{formatDeliveryStatus(item.status)}</p></Link>)}{!assignments.length && <p className="text-muted-foreground">No assignments yet.</p>}</div></div></main>
}
