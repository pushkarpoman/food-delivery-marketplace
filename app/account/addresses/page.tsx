import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function AddressesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?next=/account/addresses')
  const { data: addresses } = await supabase.from('addresses').select('id,label,address_line_1,address_line_2,city,state,postal_code,is_default').eq('user_id', user.id).order('is_default', { ascending: false })
  return <main className="min-h-screen bg-background px-5 py-10 lg:px-8"><div className="mx-auto max-w-4xl"><Link href="/account" className="font-serif text-4xl font-bold tracking-[-0.08em] text-primary">CRAVE<span className="text-foreground">.</span></Link><Link href="/account" className="mt-12 inline-block text-sm font-bold text-primary">← Back to account</Link><h1 className="mt-6 font-serif text-6xl font-bold tracking-[-0.07em]">Your addresses.</h1><div className="mt-10 flex flex-col gap-4">{addresses?.length ? addresses.map((address) => <article key={address.id} className="rounded-3xl border border-border bg-card p-6"><div className="flex items-center justify-between"><h2 className="font-serif text-2xl font-bold">{address.label}</h2>{address.is_default && <span className="text-xs font-bold uppercase tracking-widest text-primary">Default</span>}</div><p className="mt-3 text-muted-foreground">{address.address_line_1}{address.address_line_2 ? `, ${address.address_line_2}` : ''}<br />{address.city}{address.state ? `, ${address.state}` : ''} {address.postal_code ?? ''}</p></article>) : <div className="rounded-3xl border border-dashed border-border p-8 text-muted-foreground">No saved addresses yet. Add one during checkout.</div>}</div></div></main>
}
