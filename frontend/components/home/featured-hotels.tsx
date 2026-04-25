'use client'

import { useEffect, useState } from 'react'
import { HotelCard } from '@/components/hotels/hotel-card'
import { HotelCardSkeleton } from '@/components/hotels/hotel-card-skeleton'
import { getFeaturedHotels } from '@/lib/api'
import type { Hotel } from '@/lib/types'

export function FeaturedHotels() {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFeaturedHotels().then((data) => {
      setHotels(data)
      setLoading(false)
    })
  }, [])

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">Featured Hotels</h2>
          <p className="mt-2 text-muted-foreground">Discover our hand-picked selection of top-rated accommodations</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <HotelCardSkeleton key={i} />)
            : hotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)
          }
        </div>
      </div>
    </section>
  )
}
