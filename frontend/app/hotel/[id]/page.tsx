import { notFound } from 'next/navigation'
import { MapPin, Star, Wifi, Waves, Dumbbell, UtensilsCrossed, Car, Sparkles } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ImageGallery } from '@/components/hotels/image-gallery'
import { RoomCard } from '@/components/hotels/room-card'
import { ReviewSection } from '@/components/hotels/review-section'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getHotelById, getRoomsByHotelId } from '@/lib/api'
import { amenityLabels } from '@/lib/mock-data'

const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi className="h-5 w-5" />,
  pool: <Waves className="h-5 w-5" />,
  gym: <Dumbbell className="h-5 w-5" />,
  restaurant: <UtensilsCrossed className="h-5 w-5" />,
  parking: <Car className="h-5 w-5" />,
  spa: <Sparkles className="h-5 w-5" />,
}

interface HotelPageProps {
  params: Promise<{ id: string }>
}

export default async function HotelPage({ params }: HotelPageProps) {
  const { id } = await params
  const [hotel, rooms] = await Promise.all([
    getHotelById(id),
    getRoomsByHotelId(id)
  ])

  if (!hotel) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8">
          {/* Header */}
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground md:text-3xl">{hotel.name}</h1>
                {hotel.hasOffer && (
                  <Badge className="bg-destructive text-destructive-foreground">Offer</Badge>
                )}
                {hotel.highDemand && (
                  <Badge className="bg-accent text-accent-foreground">High Demand</Badge>
                )}
              </div>
              <p className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {hotel.location}, {hotel.city}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">from</p>
                <div className="flex items-baseline gap-2">
                  {hotel.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through">${hotel.originalPrice}</span>
                  )}
                  <span className="text-3xl font-bold text-foreground">${hotel.pricePerNight}</span>
                  <span className="text-muted-foreground">/night</span>
                </div>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-primary-foreground">
                <Star className="h-5 w-5 fill-current" />
                <span className="text-xl font-bold">{hotel.rating}</span>
              </div>
            </div>
          </div>

          {/* Gallery */}
          <section className="mb-8">
            <ImageGallery images={hotel.images} hotelName={hotel.name} />
          </section>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>About This Hotel</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{hotel.description}</p>
                </CardContent>
              </Card>

              {/* Rooms */}
              <section>
                <h2 className="mb-4 text-xl font-semibold text-foreground">Available Rooms</h2>
                <div className="space-y-4">
                  {rooms.length === 0 ? (
                    <Card>
                      <CardContent className="py-8 text-center text-muted-foreground">
                        No rooms available at the moment.
                      </CardContent>
                    </Card>
                  ) : (
                    rooms.map((room) => (
                      <RoomCard key={room.id} room={room} hotelId={hotel.id} />
                    ))
                  )}
                </div>
              </section>

              {/* Reviews */}
              <ReviewSection 
                hotelId={hotel.id} 
                overallRating={hotel.rating} 
                reviewCount={hotel.reviewCount} 
              />
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Amenities */}
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Hotel Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {hotel.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center gap-2 text-sm">
                        <span className="text-primary">
                          {amenityIcons[amenity] || <Sparkles className="h-5 w-5" />}
                        </span>
                        <span className="text-foreground">{amenityLabels[amenity] || amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Location */}
              <Card>
                <CardHeader>
                  <CardTitle>Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video rounded-lg bg-muted flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <MapPin className="mx-auto mb-2 h-8 w-8" />
                      <p className="font-medium">{hotel.city}</p>
                      <p className="text-sm">{hotel.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
