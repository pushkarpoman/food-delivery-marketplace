import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function CartPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?next=/cart')
  const { data: cart } = await supabase.from('carts').select('id,restaurant_id,updated_at').eq('user_id', user.id).maybeSingle()
  const { data: items } = cart ? await supabase.from('cart_items').select('id,menu_item_id,quantity,unit_price,special_instructions').eq('cart_id', cart.id) : { data: [] }
  return <main className="min-h-screen bg-background px-5 py-10 lg:px-8"><div className="mx-auto max-w-5xl"><Link href="/" className="font-serif text-4xl font-bold tracking-[-0.08em] text-primary">CRAVE<span className="text-foreground">.</span></Link><div className="mt-16 flex items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Ready when you are</p><h1 className="mt-3 font-serif text-6xl font-bold tracking-[-0.07em]">Cart</h1></div><Link href="/" className="font-bold text-primary">Keep exploring</Link></div><section className="mt-10 rounded-[2rem] border border-border bg-card p-7">{items?.length ? <div className="flex flex-col gap-3">{items.map((item) => <div key={item.id} className="flex items-center justify-between rounded-2xl border border-border p-4"><span>{item.quantity} × menu item</span><strong>₹{(Number(item.unit_price) * item.quantity).toFixed(2)}</strong></div>)}</div> : <p className="text-muted-foreground">Your cart is waiting for something delicious.</p>}</section></div></main>
}
