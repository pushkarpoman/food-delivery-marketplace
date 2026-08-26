'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function CraveNav({ signedIn = false }: { signedIn?: boolean }) {
  const [open, setOpen] = useState(false)
  const links = [
    ['Discover', '/#discover'],
    ['How it works', '/#how-it-works'],
    ['Offers', '/#offers'],
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/30 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="font-serif text-3xl font-bold tracking-[-0.08em] text-primary" aria-label="CRAVE home">CRAVE<span className="text-foreground">.</span></Link>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href} className="transition-colors hover:text-primary">{label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          {signedIn ? <Link href="/account" className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">My CRAVE</Link> : <><Link href="/auth/login" className="hidden text-sm font-semibold md:block">Log in</Link><Link href="/auth/sign-up" className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Get the app</Link></>}
          <button className="rounded-full p-2 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav className="flex flex-col gap-5 border-t border-border/50 bg-background px-5 py-6 md:hidden" aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}{signedIn ? <Link href="/account" onClick={() => setOpen(false)}>My CRAVE</Link> : <><Link href="/auth/login" onClick={() => setOpen(false)}>Log in</Link><Link href="/auth/sign-up" onClick={() => setOpen(false)}>Create an account</Link></>}</nav>}
    </header>
  )
}
