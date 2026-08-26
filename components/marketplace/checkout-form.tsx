'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function CheckoutForm({ addressId }: { addressId?: string }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function placeOrder() {
    if (!addressId) { setError('Choose a delivery address first.'); return }
    setBusy(true); setError('')
    const response = await fetch('/api/orders', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ addressId, requestKey: crypto.randomUUID() }) })
    const payload = await response.json()
    if (!response.ok) { setError(payload.error === 'RESTAURANT_UNAVAILABLE' ? 'This restaurant is currently unavailable.' : payload.error === 'ITEM_UNAVAILABLE' ? 'An item changed while you were checking out.' : 'We could not place your order.'); setBusy(false); return }
    router.push(`/orders/${payload.order.id}`)
  }
  return <div className="mt-6"><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Payment not connected — development mode</p>{error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}<button onClick={placeOrder} disabled={busy} className="mt-5 w-full rounded-full bg-primary px-5 py-4 font-bold text-primary-foreground disabled:opacity-50">{busy ? 'Placing order…' : 'Place order'}</button></div>
}
