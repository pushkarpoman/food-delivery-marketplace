'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, ClipboardList, Clock3, LayoutDashboard, Menu, Settings, Star, Users, X } from 'lucide-react'
import { useState } from 'react'

const links = [
  ['/restaurant', 'Overview', LayoutDashboard],
  ['/restaurant/orders', 'Orders', ClipboardList],
  ['/restaurant/menu', 'Menu', Menu],
  ['/restaurant/hours', 'Hours & availability', Clock3],
  ['/restaurant/staff', 'Staff', Users],
  ['/restaurant/reviews', 'Reviews', Star],
  ['/restaurant/analytics', 'Analytics', BarChart3],
  ['/restaurant/settings', 'Profile settings', Settings],
] as const

export function RestaurantShell({ name, children }: { name: string; children: React.ReactNode }) {
  const pathname = usePathname(); const [open, setOpen] = useState(false)
  return <div className="min-h-screen bg-background text-foreground"><aside className={`fixed inset-y-0 left-0 z-30 w-72 border-r border-border bg-card p-6 transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}><div className="flex items-center justify-between"><Link href="/" className="font-serif text-3xl font-bold tracking-[-0.08em] text-primary">CRAVE<span className="text-foreground">.</span></Link><button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close navigation"><X className="size-5" /></button></div><p className="mt-8 truncate text-sm font-semibold">{name}</p><p className="mt-1 text-xs text-muted-foreground">Restaurant workspace</p><nav className="mt-8 grid gap-2" aria-label="Restaurant navigation">{links.map(([href, label, Icon]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${pathname === href ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}><Icon className="size-4" />{label}</Link>)}</nav></aside><div className="lg:pl-72"><header className="sticky top-0 z-20 flex h-16 items-center border-b border-border bg-background/90 px-5 backdrop-blur lg:hidden"><button onClick={() => setOpen(true)} className="rounded-lg p-2" aria-label="Open navigation"><Menu className="size-5" /></button><span className="ml-3 font-semibold">{name}</span></header><main className="mx-auto max-w-7xl p-5 lg:p-10">{children}</main></div></div>
}
