import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function OrdersPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?next=/account/orders')
  const { data: orders } = await supabase.from('orders').select('id,order_number,status,total,created_at').eq('customer_id', user.id).order('created_at', { ascending: false })
  return <main className="min-h-screen bg-background px-5 py-10 lg:px-8"><div className="mx-auto max-w-4xl"><Link href="/account" className="font-serif text-4xl font-bold tracking-[-0.08em] text-primary">CRAVE<span className="text-foreground">.</span></Link><Link href="/account" className="mt-12 inline-block text-sm font-bold text-primary">← Back to account</Link><h1 className="mt-6 font-serif text-6xl font-bold tracking-[-0.07em]">Your orders.</h1><div className="mt-10 flex flex-col gap-3">{orders?.length ? orders.map((order) => <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5"><div><p className="font-mono text-sm text-primary">{order.order_number}</p><p className="mt-1 text-sm text-muted-foreground">{new Date(order.created_at).toLocaleDateString()}</p></div><span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{order.status.replaceAll('_', ' ')}</span><strong>₹{Number(order.total).toFixed(2)}</strong></div>) : <div className="rounded-3xl border border-dashed border-border p-8 text-muted-foreground">No orders yet. Your next favorite is waiting.</div>}</div></div></main>
}
