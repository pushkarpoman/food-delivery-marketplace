'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Menu, ShoppingBag, UserRound, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { AuthChangeEvent, Session, User } from '@supabase/supabase-js'

const links = [['Discover', '/#discover'], ['Restaurants', '/#discover'], ['Offers', '/#offers'], ['How it works', '/#how-it-works']]
const profileLinks = [['My Profile', '/account'], ['Orders', '/account/orders'], ['Favorites', '/account/favorites'], ['Addresses', '/account/addresses'], ['Account', '/account'], ['Settings', '/account#settings']]

export function CraveNav() {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [user, setUser] = useState<{ email?: string; name?: string } | null>(null)
  const [authReady, setAuthReady] = useState(false)
  const mounted = useRef(false)

  useEffect(() => {
    const supabase = createClient()
    const applyUser = (currentUser: User | null) => setUser(currentUser ? { email: currentUser.email, name: currentUser.user_metadata?.full_name } : null)
    supabase.auth.getUser().then(({ data }: { data: { user: User | null } }) => {
      if (!mounted.current) return
      applyUser(data.user)
      setAuthReady(true)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
      applyUser(session?.user ?? null)
    })
    mounted.current = true
    return () => listener.subscription.unsubscribe()
  }, [])

  return <header className="fixed inset-x-0 top-0 z-40 border-b border-border/30 bg-background/85 backdrop-blur-xl">
    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
      <Link href="/" className="font-serif text-3xl font-bold tracking-[-0.08em] text-primary" aria-label="CRAVE home">CRAVE<span className="text-foreground">.</span></Link>
      <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Main navigation">{links.map(([label, href]) => <Link key={`${label}-${href}`} href={href} className="transition-colors hover:text-primary">{label}</Link>)}</nav>
      <div className="flex items-center gap-2">
        {!authReady ? <div className="size-10" aria-hidden="true" /> : user ? <><Link href="/cart" className="rounded-full p-2.5 transition-colors hover:bg-muted" aria-label="Cart"><ShoppingBag className="size-5" /></Link><div className="relative"><button onClick={() => setMenuOpen(!menuOpen)} className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground" aria-label="Open profile menu" aria-expanded={menuOpen}>{(user.name || user.email || 'C').slice(0, 1).toUpperCase()}</button>{menuOpen && <div className="absolute right-0 top-12 w-52 rounded-2xl border border-border bg-card p-2 shadow-xl">{profileLinks.map(([label, href]) => <Link key={label} href={href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-3 py-2 text-sm transition-colors hover:bg-muted">{label}</Link>)}<form action="/auth/sign-out" method="post"><button className="w-full rounded-xl px-3 py-2 text-left text-sm text-destructive hover:bg-muted">Sign out</button></form></div>}</div></> : <><Link href="/auth/login" className="hidden text-sm font-semibold md:block">Login</Link><Link href="/auth/sign-up" className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Sign Up</Link></>}
        <button className="rounded-full p-2 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    {open && <nav className="flex flex-col gap-5 border-t border-border/50 bg-background px-5 py-6 md:hidden" aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={`${label}-${href}`} href={href} onClick={() => setOpen(false)}>{label}</Link>)}{user ? <>{profileLinks.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}<form action="/auth/sign-out" method="post"><button className="text-left text-destructive">Sign out</button></form></> : <><Link href="/auth/login" onClick={() => setOpen(false)}>Login</Link><Link href="/auth/sign-up" onClick={() => setOpen(false)}>Sign Up</Link></>}</nav>}
  </header>
}
export default CraveNav
