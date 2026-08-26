import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function NotificationsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?next=/account/notifications')
  const { data: notifications } = await supabase.from('notifications').select('id,title,message,is_read,created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(50)
  return <main className="min-h-screen bg-background px-5 py-10 text-foreground lg:px-8"><div className="mx-auto max-w-4xl"><Link href="/" className="font-serif text-4xl font-bold tracking-[-0.08em] text-primary">CRAVE<span className="text-foreground">.</span></Link><div className="mt-16"><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Your CRAVE</p><h1 className="mt-3 font-serif text-6xl font-bold tracking-[-0.07em]">Notifications</h1></div><section className="mt-10 overflow-hidden rounded-[2rem] border border-border bg-card">{notifications?.length ? notifications.map((item) => <article key={item.id} className={`border-b border-border p-6 last:border-0 ${item.is_read ? '' : 'bg-primary/5'}`}><div className="flex items-start justify-between gap-5"><div><h2 className="font-bold">{item.title}</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.message}</p></div>{!item.is_read && <span className="mt-1 size-2 shrink-0 rounded-full bg-primary" aria-label="Unread" />}</div><time className="mt-3 block text-xs text-muted-foreground">{new Date(item.created_at).toLocaleString()}</time></article>) : <p className="p-7 text-muted-foreground">You&apos;re all caught up.</p>}</section></div></main>
}
