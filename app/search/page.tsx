import { redirect } from 'next/navigation'

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; city?: string }> }) {
  const params = await searchParams
  const query = new URLSearchParams()
  if (params.q) query.set('q', params.q)
  if (params.city) query.set('city', params.city)
  redirect(`/restaurants${query.toString() ? `?${query.toString()}` : ''}`)
}
