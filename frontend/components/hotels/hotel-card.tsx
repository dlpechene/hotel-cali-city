import Link from 'next/link'
import Image from 'next/image'
import { Star, MapPin, Wifi, Waves, Dumbbell } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Hotel } from '@/lib/types'

interface HotelCardProps {
  hotel: Hotel
  variant?: 'grid' | 'list'
}

const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi className="h-4 w-4" />,
  pool: <Waves className="h-4 w-4" />,
  gym: <Dumbbell className="h-4 w-4" />,
}

export function HotelCard({ hotel, variant = 'grid' }: HotelCardProps) {
  const isList = variant === 'list'

  return (
    <Card className={`group overflow-hidden transition-shadow hover:shadow-xl ${isList ? 'flex flex-col md:flex-row' : ''}`}>
      <div className={`relative overflow-hidden ${isList ? 'md:w-72 md:shrink-0' : 'aspect-[4/3]'}`}>
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {hotel.hasOffer && (
          <Badge className="absolute left-3 top-3 bg-destructive text-destructive-foreground">
            Offer
          </Badge>
        )}
        {hotel.highDemand && !hotel.hasOffer && (
          <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground">
            High Demand
          </Badge>
        )}
      </div>

      <CardContent className={`flex flex-1 flex-col p-4 ${isList ? 'md:p-6' : ''}`}>
        <div className="mb-2 flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-card-foreground line-clamp-1">{hotel.name}</h3>
            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              {hotel.city}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-primary-foreground">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span className="text-sm font-semibold">{hotel.rating}</span>
          </div>
        </div>

        {isList && (
          <p className="mb-3 text-sm text-muted-foreground line-clamp-2">{hotel.description}</p>
        )}

        <div className="mb-3 flex flex-wrap gap-2">
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground"
            >
              {amenityIcons[amenity] || null}
              {amenity.charAt(0).toUpperCase() + amenity.slice(1)}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
              +{hotel.amenities.length - 3} more
            </span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{hotel.reviewCount.toLocaleString()} reviews</p>
            <div className="flex items-baseline gap-2">
              {hotel.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ${hotel.originalPrice}
                </span>
              )}
              <span className="text-xl font-bold text-card-foreground">${hotel.pricePerNight}</span>
              <span className="text-sm text-muted-foreground">/night</span>
            </div>
          </div>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href={`/hotel/${hotel.id}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
