'use client'

import { useState, useEffect, use } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { format, differenceInDays, addDays } from 'date-fns'
import { ArrowLeft, Calendar, Users, Check, CreditCard, Building } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar as CalendarComponent } from '@/components/ui/calendar'
import { Skeleton } from '@/components/ui/skeleton'
import { getHotelById, getRoomById, createReservation, calculateDynamicPrice } from '@/lib/api'
import { amenityLabels } from '@/lib/mock-data'
import type { Hotel, Room, ClientInfo } from '@/lib/types'

interface BookingPageProps {
  params: Promise<{ id: string; roomId: string }>
}

export default function BookingPage({ params }: BookingPageProps) {
  const { id: hotelId, roomId } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()

  const [hotel, setHotel] = useState<Hotel | null>(null)
  const [room, setRoom] = useState<Room | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const [checkIn, setCheckIn] = useState<Date>(addDays(new Date(), 1))
  const [checkOut, setCheckOut] = useState<Date>(addDays(new Date(), 3))
  const [guests, setGuests] = useState(2)
  const [paymentMethod, setPaymentMethod] = useState<'advance' | 'hotel'>('advance')

  const [clientInfo, setClientInfo] = useState<ClientInfo>({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const [errors, setErrors] = useState<Partial<ClientInfo>>({})

  useEffect(() => {
    const checkInParam = searchParams.get('checkIn')
    const checkOutParam = searchParams.get('checkOut')
    const guestsParam = searchParams.get('guests')

    if (checkInParam) setCheckIn(new Date(checkInParam))
    if (checkOutParam) setCheckOut(new Date(checkOutParam))
    if (guestsParam) setGuests(parseInt(guestsParam))

    Promise.all([getHotelById(hotelId), getRoomById(roomId)]).then(([hotelData, roomData]) => {
      setHotel(hotelData)
      setRoom(roomData)
      setLoading(false)
    })
  }, [hotelId, roomId, searchParams])

  const nights = differenceInDays(checkOut, checkIn)
  const totalPrice = room ? calculateDynamicPrice(room.pricePerNight, checkIn, checkOut, guests, room.capacity) : 0

  const validateForm = (): boolean => {
    const newErrors: Partial<ClientInfo> = {}
    if (!clientInfo.name.trim()) newErrors.name = 'Name is required'
    if (!clientInfo.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(clientInfo.email)) newErrors.email = 'Invalid email format'
    if (!clientInfo.phone.trim()) newErrors.phone = 'Phone is required'
    if (!clientInfo.address.trim()) newErrors.address = 'Address is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm() || !hotel || !room) return

    setSubmitting(true)

    try {
      await createReservation({
        hotelId: hotel.id,
        roomId: room.id,
        hotelName: hotel.name,
        roomName: room.name,
        checkIn: format(checkIn, 'yyyy-MM-dd'),
        checkOut: format(checkOut, 'yyyy-MM-dd'),
        guests,
        totalPrice,
        paymentMethod,
        clientInfo
      })
      setSuccess(true)
    } catch (error) {
      console.error('Booking failed:', error)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex-1">
          <div className="mx-auto max-w-4xl px-4 py-8">
            <Skeleton className="mb-6 h-8 w-48" />
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-6">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-96 w-full" />
              </div>
              <Skeleton className="h-96 w-full" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!hotel || !room) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Room not found</h1>
            <Button asChild>
              <Link href="/">Go Home</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (success) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <Card className="max-w-md w-full mx-4">
            <CardContent className="pt-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="mb-2 text-2xl font-bold text-foreground">Booking Confirmed!</h2>
              <p className="mb-6 text-muted-foreground">
                Your reservation at {hotel.name} has been confirmed. A confirmation email has been sent to {clientInfo.email}.
              </p>
              <div className="space-y-2 text-left mb-6 p-4 bg-muted rounded-lg">
                <p><strong>Hotel:</strong> {hotel.name}</p>
                <p><strong>Room:</strong> {room.name}</p>
                <p><strong>Check-in:</strong> {format(checkIn, 'MMMM d, yyyy')}</p>
                <p><strong>Check-out:</strong> {format(checkOut, 'MMMM d, yyyy')}</p>
                <p><strong>Total:</strong> ${totalPrice}</p>
              </div>
              <div className="flex gap-4">
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/profile">View Bookings</Link>
                </Button>
                <Button asChild className="flex-1">
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <Link href={`/hotel/${hotelId}`} className="mb-6 flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to {hotel.name}
          </Link>

          <h1 className="mb-8 text-2xl font-bold text-foreground md:text-3xl">Complete Your Booking</h1>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              {/* Room Info */}
              <Card>
                <CardContent className="flex gap-4 p-4">
                  <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg">
                    <Image src={room.images[0]} alt={room.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{room.name}</h3>
                    <p className="text-sm text-muted-foreground">{hotel.name}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {room.amenities.slice(0, 4).map((a) => (
                        <span key={a} className="text-xs text-muted-foreground">{amenityLabels[a] || a}</span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Dates & Guests */}
              <Card>
                <CardHeader>
                  <CardTitle>Stay Details</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <Label className="mb-2 block">Check-in</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start">
                          <Calendar className="mr-2 h-4 w-4" />
                          {format(checkIn, 'MMM d, yyyy')}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <CalendarComponent
                          mode="single"
                          selected={checkIn}
                          onSelect={(date) => date && setCheckIn(date)}
                          disabled={(date) => date < new Date()}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label className="mb-2 block">Check-out</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start">
                          <Calendar className="mr-2 h-4 w-4" />
                          {format(checkOut, 'MMM d, yyyy')}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <CalendarComponent
                          mode="single"
                          selected={checkOut}
                          onSelect={(date) => date && setCheckOut(date)}
                          disabled={(date) => date <= checkIn}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label className="mb-2 block">Guests</Label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="h-10 w-full appearance-none rounded-md border border-input bg-background pl-10 pr-4 text-sm"
                      >
                        {Array.from({ length: room.capacity }, (_, i) => i + 1).map((num) => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Guest Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Guest Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={clientInfo.name}
                          onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                          className={errors.name ? 'border-destructive' : ''}
                        />
                        {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={clientInfo.email}
                          onChange={(e) => setClientInfo({ ...clientInfo, email: e.target.value })}
                          className={errors.email ? 'border-destructive' : ''}
                        />
                        {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={clientInfo.phone}
                          onChange={(e) => setClientInfo({ ...clientInfo, phone: e.target.value })}
                          className={errors.phone ? 'border-destructive' : ''}
                        />
                        {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
                      </div>
                      <div>
                        <Label htmlFor="address">Address *</Label>
                        <Input
                          id="address"
                          value={clientInfo.address}
                          onChange={(e) => setClientInfo({ ...clientInfo, address: e.target.value })}
                          className={errors.address ? 'border-destructive' : ''}
                        />
                        {errors.address && <p className="mt-1 text-xs text-destructive">{errors.address}</p>}
                      </div>
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as 'advance' | 'hotel')}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-4 hover:bg-muted/50">
                      <RadioGroupItem value="advance" id="advance" className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-5 w-5 text-primary" />
                          <span className="font-medium">Pay Now</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Secure payment with credit card. Confirmation instant.</p>
                      </div>
                    </label>
                    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-4 hover:bg-muted/50">
                      <RadioGroupItem value="hotel" id="hotel" className="mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Building className="h-5 w-5 text-primary" />
                          <span className="font-medium">Pay at Hotel</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Pay when you arrive. Free cancellation until check-in.</p>
                      </div>
                    </label>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Room</span>
                    <span>{room.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Check-in</span>
                    <span>{format(checkIn, 'MMM d, yyyy')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Check-out</span>
                    <span>{format(checkOut, 'MMM d, yyyy')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Guests</span>
                    <span>{guests}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Nights</span>
                    <span>{nights}</span>
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">${room.pricePerNight} x {nights} nights</span>
                      <span>${room.pricePerNight * nights}</span>
                    </div>
                    {guests > 2 && (
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Extra guest fee</span>
                        <span>${(guests - 2) * 25 * nights}</span>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span>${totalPrice}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">Includes taxes and fees</p>
                  </div>

                  <Button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    {submitting ? 'Processing...' : 'Confirm Booking'}
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    By confirming, you agree to our terms and conditions
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
