'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError('')
    const { error } = await createClient().auth.signInWithPassword({ email, password })
    setPending(false)
    if (error) { setError(error.message.toLowerCase().includes('confirm') ? 'Please confirm your email before signing in.' : 'Invalid email or password.'); return }
    router.push('/account'); router.refresh()
  }
  return <main className="flex min-h-screen items-center justify-center bg-background px-5 py-12"><div className="w-full max-w-md"><Link href="/" className="font-serif text-4xl font-bold tracking-[-0.08em] text-primary">CRAVE<span className="text-foreground">.</span></Link><div className="mt-12 rounded-[2rem] border border-border bg-card p-7 md:p-10"><p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Welcome back</p><h1 className="mt-4 font-serif text-5xl font-bold tracking-[-0.06em]">Let&apos;s eat.</h1><form onSubmit={submit} className="mt-8 flex flex-col gap-5"><label className="flex flex-col gap-2 text-sm font-semibold">Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-xl border border-border bg-background px-4 py-3 font-normal outline-none focus:border-primary" /></label><label className="flex flex-col gap-2 text-sm font-semibold">Password<input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-xl border border-border bg-background px-4 py-3 font-normal outline-none focus:border-primary" /></label>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<button disabled={pending} className="rounded-full bg-primary px-5 py-4 font-bold text-primary-foreground disabled:opacity-60">{pending ? 'Signing in…' : 'Sign in'}</button></form><p className="mt-7 text-center text-sm text-muted-foreground">New to CRAVE? <Link href="/auth/sign-up" className="font-bold text-primary">Create an account</Link></p></div></div></main>
}
