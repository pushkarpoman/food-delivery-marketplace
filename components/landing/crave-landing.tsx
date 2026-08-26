'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  ArrowRight,
  ChevronDown,
  Clock3,
  Heart,
  MapPin,
  Menu,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react'

const images = {
  hero: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1800&q=85',
  pasta: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=85',
  ramen: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=85',
  taco: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=1000&q=85',
  dessert: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=85',
}

function ImageCard({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <Image src={src} alt={alt} fill className={`object-cover transition-transform duration-700 group-hover:scale-105 ${className}`} sizes="(max-width: 768px) 90vw, 50vw" />
}

export function CraveLanding() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  const [search, setSearch] = useState('')

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/30 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#top" className="font-serif text-3xl font-bold tracking-[-0.08em] text-primary" aria-label="CRAVE home">CRAVE<span className="text-foreground">.</span></a>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Main navigation">
            <a href="#discover" className="transition-colors hover:text-primary">Discover</a>
            <a href="#how-it-works" className="transition-colors hover:text-primary">How it works</a>
            <a href="#offers" className="transition-colors hover:text-primary">Offers</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="/auth/login" className="hidden text-sm font-semibold md:block">Log in</a>
            <a href="/auth/sign-up" className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5">Get the app</a>
            <button className="rounded-full p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menuOpen && <nav className="flex flex-col gap-5 border-t border-border/50 bg-background px-5 py-6 md:hidden" aria-label="Mobile navigation"><a href="#discover" onClick={() => setMenuOpen(false)}>Discover</a><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a><a href="#offers" onClick={() => setMenuOpen(false)}>Offers</a></nav>}
      </header>

      <section id="top" className="relative flex min-h-[760px] items-end bg-foreground pt-20 text-background lg:min-h-[860px]">
        <div className="absolute inset-0"><Image src={images.hero} alt="A lively restaurant interior with warm lighting" fill priority className="object-cover opacity-65" sizes="100vw" /><div className="absolute inset-0 bg-foreground/45" /></div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 lg:px-8 lg:pb-20">
          <div className="mb-10 flex items-center gap-3 text-sm text-background/75"><span className="size-2 rounded-full bg-primary" />The city is hungry. Are you?</div>
          <h1 className="max-w-5xl font-serif text-[clamp(4.5rem,12vw,11rem)] font-bold leading-[0.78] tracking-[-0.09em]">Food,<br /><em className="font-normal">reimagined.</em></h1>
          <div className="mt-10 flex flex-col justify-between gap-8 border-t border-background/30 pt-7 lg:flex-row lg:items-end"><p className="max-w-md text-lg leading-relaxed text-background/75">Discover the places that make your city delicious. Order, earn, and find your next favorite table with CRAVE.</p><a href="#discover" className="group flex items-center gap-3 self-start rounded-full bg-primary px-6 py-4 font-bold text-primary-foreground">Explore nearby <ArrowRight className="transition-transform group-hover:translate-x-1" /></a></div>
        </div>
        <div className="absolute bottom-6 right-6 hidden text-right text-xs uppercase tracking-[0.2em] text-background/60 lg:block"><span className="block text-background">Scroll to explore</span>Good taste awaits ↓</div>
      </section>

      <section id="discover" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-36">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div><p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-primary">Your next craving</p><h2 className="max-w-2xl font-serif text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl">Start with a feeling,<br /><span className="font-normal">not a filter.</span></h2></div><div className="flex w-full max-w-sm items-center gap-3 rounded-full border border-border bg-card px-5 py-3"><Search className="size-5 text-muted-foreground" /><input aria-label="Search restaurants or dishes" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Try ‘late night noodles’" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" /><MapPin className="size-5 text-primary" /></div></div>
        <div className="mt-14 flex gap-3 overflow-x-auto pb-3 [scrollbar-width:none]">{['All cravings', 'Date night', 'Quick bite', 'Plant powered', 'Sweet tooth', 'Under $20'].map((item, i) => <button key={item} className={`shrink-0 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${i === 0 ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary hover:text-primary'}`}>{item}</button>)}</div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[250px_250px]">
          <article className="group relative overflow-hidden rounded-[2rem] bg-muted lg:col-span-7 lg:row-span-2"><ImageCard src={images.pasta} alt="Fresh pasta with herbs and parmesan" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 to-transparent p-7 pt-24 text-background"><div className="flex items-center justify-between"><div><p className="text-sm text-background/70">Italian · Mission</p><h3 className="mt-1 font-serif text-3xl font-bold">Sotto</h3></div><button onClick={() => setSaved(!saved)} className="rounded-full bg-background/15 p-3 backdrop-blur" aria-label={saved ? 'Remove Sotto from favorites' : 'Save Sotto to favorites'}><Heart className={saved ? 'fill-primary text-primary' : ''} /></button></div><div className="mt-4 flex items-center gap-4 text-sm"><span className="flex items-center gap-1"><Star className="size-4 fill-primary text-primary" /> 4.8</span><span>$$$</span><span>25 min away</span></div></div></article>
          <article className="group relative min-h-64 overflow-hidden rounded-[2rem] bg-muted lg:col-span-5"><ImageCard src={images.ramen} alt="Bowl of ramen with soft egg" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-6 pt-20 text-background"><p className="text-sm text-background/70">Japanese · SoMa</p><h3 className="font-serif text-2xl font-bold">Kumo Ramen</h3></div></article>
          <article className="group relative min-h-64 overflow-hidden rounded-[2rem] bg-muted lg:col-span-5"><ImageCard src={images.taco} alt="Colorful tacos on a plate" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-6 pt-20 text-background"><p className="text-sm text-background/70">Mexican · Mission</p><h3 className="font-serif text-2xl font-bold">El Techo</h3></div></article>
        </div>
      </section>

      <section id="how-it-works" className="bg-primary px-5 py-24 text-primary-foreground lg:px-8 lg:py-32"><div className="mx-auto max-w-7xl"><div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-end"><div><p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground/70">More than a meal</p><h2 className="max-w-xl font-serif text-5xl font-bold leading-[0.9] tracking-[-0.06em] md:text-7xl">A better way to eat around.</h2><p className="mt-7 max-w-md text-lg leading-relaxed text-primary-foreground/80">CRAVE connects the dots between the places you love and the ones you haven&apos;t found yet.</p></div><div className="grid gap-8 sm:grid-cols-3">{[['01', 'Find it', 'A living guide to the city’s best bites.'], ['02', 'Make it yours', 'Save, share, and build your personal taste map.'], ['03', 'Get rewarded', 'Every order brings you closer to something delicious.']].map(([num, title, copy]) => <div key={num} className="border-t border-primary-foreground/35 pt-5"><span className="font-mono text-sm">{num}</span><h3 className="mt-10 font-serif text-2xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{copy}</p></div>)}</div></div></div></section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-36"><div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"><div className="relative min-h-[560px] overflow-hidden rounded-[2rem] bg-muted"><Image src={images.dessert} alt="Golden powdered sugar doughnuts" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" /><div className="absolute left-5 top-5 rounded-full bg-background px-4 py-2 text-xs font-bold uppercase tracking-widest">CRAVE picks</div><div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-background/90 p-5 backdrop-blur"><div className="flex items-center justify-between"><div><p className="text-xs text-muted-foreground">Saved by 2,841 people</p><p className="mt-1 font-serif text-2xl font-bold">The perfect sweet finish</p></div><Sparkles className="size-6 text-primary" /></div></div></div><div><p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-primary">Taste, tailored</p><h2 className="font-serif text-5xl font-bold leading-[0.9] tracking-[-0.06em] md:text-7xl">Your kind<br /><em className="font-normal">of delicious.</em></h2><p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">The more you explore, the better CRAVE gets at finding the places that feel like they were made for you.</p><a href="#download" className="mt-9 inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-4 font-bold transition-colors hover:bg-foreground hover:text-background">Build your taste map <ArrowRight className="size-5" /></a></div></div></section>

      <section id="offers" className="border-y border-border bg-card px-5 py-24 lg:px-8 lg:py-28"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-primary">A little extra</p><h2 className="font-serif text-5xl font-bold tracking-[-0.06em] md:text-6xl">Good things come<br /><span className="font-normal">to those who CRAVE.</span></h2></div><a href="#download" className="flex items-center gap-2 font-bold text-primary">See all offers <ArrowRight className="size-5" /></a></div><div className="mt-12 grid gap-5 md:grid-cols-3">{[['Free delivery', 'On your first three orders', 'WELCOMECRAVE'], ['2× points', 'Every Tuesday in the city', 'TASTYTUESDAY'], ['$10 off', 'Your next table for two', 'TABLEFORTWO']].map(([title, copy, code]) => <div key={title} className="rounded-3xl border border-border bg-background p-7"><div className="flex items-start justify-between"><Clock3 className="size-6 text-primary" /><span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary">OFFER</span></div><h3 className="mt-10 font-serif text-3xl font-bold">{title}</h3><p className="mt-2 text-muted-foreground">{copy}</p><button onClick={() => navigator.clipboard?.writeText(code)} className="mt-7 flex w-full items-center justify-between border-t border-border pt-4 text-left font-mono text-xs"><span>{code}</span><span className="font-sans font-bold text-primary">Copy code</span></button></div>)}</div></div></section>

      <section id="download" className="bg-foreground px-5 py-28 text-background lg:px-8 lg:py-40"><div className="mx-auto max-w-7xl text-center"><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Come hungry</p><h2 className="mx-auto mt-5 max-w-4xl font-serif text-6xl font-bold leading-[0.84] tracking-[-0.08em] md:text-9xl">Find your<br /><em className="font-normal">next favorite.</em></h2><p className="mx-auto mt-8 max-w-md text-lg leading-relaxed text-background/70">The best of your city is waiting. Let&apos;s make tonight delicious.</p><a href="mailto:hello@crave.example" className="mt-9 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 font-bold text-primary-foreground">Get started <ArrowRight /></a></div></section>
      <footer className="bg-foreground px-5 pb-8 text-background lg:px-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 border-t border-background/20 pt-8 text-sm text-background/60 md:flex-row"><span className="font-serif text-2xl font-bold tracking-[-0.08em] text-background">CRAVE.</span><div className="flex flex-wrap gap-x-6 gap-y-3"><a href="#top" className="hover:text-background">Instagram</a><a href="#top" className="hover:text-background">TikTok</a><a href="mailto:hello@crave.example" className="hover:text-background">Contact</a><span>© 2026 CRAVE</span></div></div></footer>
    </main>
  )
}

export default CraveLanding
