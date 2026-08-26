import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function OrdersPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?next=/orders')
  const { data: orders } = await supabase.from('orders').select('id,order_number,status,total,created_at').eq('customer_id', user.id).order('created_at', { ascending: false })
  return <main className="min-h-screen bg-background px-5 py-10 lg:px-8"><div className="mx-auto max-w-5xl"><Link href="/" className="font-serif text-4xl font-bold tracking-[-0.08em] text-primary">CRAVE<span className="text-foreground">.</span></Link><div className="mt-16 flex items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Your CRAVE</p><h1 className="mt-3 font-serif text-6xl font-bold tracking-[-0.07em]">Orders</h1></div><Link href="/" className="font-bold text-primary">Home</Link></div><section className="mt-10 rounded-[2rem] border border-border bg-card p-7">{orders?.length ? <div className="flex flex-col gap-3">{orders.map((order) => <Link href={`/orders/${order.id}`} key={order.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border p-4 transition-colors hover:border-primary"><div><p className="font-mono text-sm text-primary">{order.order_number}</p><p className="text-sm text-muted-foreground">{new Date(order.created_at).toLocaleDateString()}</p></div><span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{order.status.replaceAll('_', ' ')}</span><strong>₹{Number(order.total).toFixed(2)}</strong></Link>)}</div> : <p className="text-muted-foreground">Your next delicious order will appear here.</p>}</section></div></main>
}
