'use client'
import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function DeliveryProfile() {
  const [online, setOnline] = useState(false)
  const [saved, setSaved] = useState(false)
  async function toggle() { const supabase = createClient(); const { data: { user } } = await supabase.auth.getUser(); if (!user) return; const { data } = await supabase.from('delivery_partners').select('id,is_online').eq('user_id', user.id).single(); if (data) { await supabase.from('delivery_partners').update({ is_online: !data.is_online, updated_at: new Date().toISOString() }).eq('id', data.id); setOnline(!data.is_online); setSaved(true) } }
  return <main className="min-h-screen bg-background px-5 py-8 text-foreground lg:px-10"><div className="mx-auto max-w-2xl"><Link href="/delivery" className="text-sm font-bold text-primary">← Delivery dashboard</Link><h1 className="mt-10 font-serif text-5xl font-bold">Rider profile</h1><p className="mt-3 text-muted-foreground">Control availability and keep your vehicle details current.</p><div className="mt-10 rounded-3xl border border-border p-6"><div className="flex items-center justify-between gap-4"><div><p className="font-bold">Accepting deliveries</p><p className="mt-1 text-sm text-muted-foreground">Go online when you are ready to receive an assignment.</p></div><button type="button" onClick={toggle} className={`rounded-full px-5 py-3 text-sm font-bold ${online ? 'bg-primary text-primary-foreground' : 'border border-border'}`}>{online ? 'Online' : 'Offline'}</button></div>{saved && <p className="mt-5 text-sm text-primary">Availability updated.</p>}</div></div></main>
}
