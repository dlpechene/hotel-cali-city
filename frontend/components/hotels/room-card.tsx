import Image from 'next/image'
import Link from 'next/link'
import { Users, Check, X as XIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { amenityLabels } from '@/lib/mock-data'
import type { Room } from '@/lib/types'

interface RoomCardProps {
  room: Room
  hotelId: string
}

export function RoomCard({ room, hotelId }: RoomCardProps) {
  const isAvailable = room.isAvailable && !room.inMaintenance

  return (
    <Card className={`overflow-hidden ${!isAvailable ? 'opacity-60' : ''}`}>
      <CardContent className="flex flex-col gap-4 p-0 md:flex-row">
        <div className="relative h-48 md:h-auto md:w-64 md:shrink-0">
          <Image
            src={room.images[0]}
            alt={room.name}
            fill
            className="object-cover"
          />
          {room.originalPrice && (
            <Badge className="absolute left-3 top-3 bg-destructive text-destructive-foreground">
              {Math.round((1 - room.pricePerNight / room.originalPrice) * 100)}% OFF
            </Badge>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4 md:p-6">
          <div className="mb-2 flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-card-foreground">{room.name}</h3>
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                Up to {room.capacity} guests
              </p>
            </div>
            <Badge variant={isAvailable ? 'default' : 'secondary'} className={isAvailable ? 'bg-green-600' : ''}>
              {room.inMaintenance ? 'Maintenance' : isAvailable ? 'Available' : 'Booked'}
            </Badge>
          </div>

          <p className="mb-4 text-sm text-muted-foreground">{room.description}</p>

          <div className="mb-4 flex flex-wrap gap-2">
            {room.amenities.slice(0, 6).map((amenity) => (
              <span
                key={amenity}
                className="flex items-center gap-1 text-xs text-muted-foreground"
              >
                <Check className="h-3 w-3 text-green-600" />
                {amenityLabels[amenity] || amenity}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-end justify-between">
            <div>
              {room.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">${room.originalPrice}</span>
              )}
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-card-foreground">${room.pricePerNight}</span>
                <span className="text-sm text-muted-foreground">/night</span>
              </div>
            </div>
            {isAvailable ? (
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href={`/hotel/${hotelId}/room/${room.id}/book`}>Reserve</Link>
              </Button>
            ) : (
              <Button disabled variant="secondary">
                <XIcon className="mr-2 h-4 w-4" />
                Unavailable
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
