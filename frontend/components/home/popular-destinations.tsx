import Link from 'next/link'
import Image from 'next/image'
import { popularDestinations } from '@/lib/mock-data'

export function PopularDestinations() {
  return (
    <section className="py-12 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">Popular Destinations</h2>
          <p className="mt-2 text-muted-foreground">Explore trending cities and find your next adventure</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularDestinations.map((destination) => (
            <Link
              key={destination.city}
              href={`/search?city=${encodeURIComponent(destination.city)}`}
              className="group relative overflow-hidden rounded-lg"
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src={destination.image}
                  alt={destination.city}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4 text-white">
                  <h3 className="text-lg font-semibold">{destination.city}</h3>
                  <p className="text-sm text-white/80">{destination.hotelCount.toLocaleString()} hotels</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
