'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Tag, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { getHotels } from '@/lib/api'
import type { Hotel } from '@/lib/types'

export function SpecialOffers() {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getHotels().then((data) => {
      setHotels(data.filter(h => h.hasOffer).slice(0, 2))
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">Special Offers</h2>
            <p className="mt-2 text-muted-foreground">Limited time deals you do not want to miss</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2].map((i) => (
              <Card key={i} className="overflow-hidden">
                <CardContent className="flex flex-col p-0 md:flex-row">
                  <Skeleton className="h-48 w-full md:h-auto md:w-1/2" />
                  <div className="flex-1 p-6">
                    <Skeleton className="mb-2 h-6 w-20" />
                    <Skeleton className="mb-2 h-6 w-full" />
                    <Skeleton className="mb-4 h-16 w-full" />
                    <Skeleton className="h-10 w-32" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (hotels.length === 0) return null

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">Special Offers</h2>
            <p className="mt-2 text-muted-foreground">Limited time deals you do not want to miss</p>
          </div>
          <Button variant="ghost" asChild className="hidden md:flex">
            <Link href="/search?offers=true">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {hotels.map((hotel) => (
            <Card key={hotel.id} className="group overflow-hidden">
              <CardContent className="flex flex-col p-0 md:flex-row">
                <div className="relative h-48 md:h-auto md:w-1/2">
                  <Image
                    src={hotel.image}
                    alt={hotel.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <Badge className="absolute left-3 top-3 bg-destructive text-destructive-foreground">
                    <Tag className="mr-1 h-3 w-3" />
                    {hotel.originalPrice && Math.round((1 - hotel.pricePerNight / hotel.originalPrice) * 100)}% OFF
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-1 text-lg font-semibold text-card-foreground">{hotel.name}</h3>
                  <p className="mb-2 text-sm text-muted-foreground">{hotel.city}</p>
                  <p className="mb-4 text-sm text-muted-foreground line-clamp-2">{hotel.description}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <div>
                      {hotel.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">${hotel.originalPrice}</span>
                      )}
                      <span className="ml-2 text-xl font-bold text-card-foreground">${hotel.pricePerNight}</span>
                      <span className="text-sm text-muted-foreground">/night</span>
                    </div>
                    <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                      <Link href={`/hotel/${hotel.id}`}>Book Now</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
