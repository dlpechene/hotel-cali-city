'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { MapPin, Calendar, Users, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar as CalendarComponent } from '@/components/ui/calendar'

interface SearchBoxProps {
  variant?: 'hero' | 'compact'
  initialValues?: {
    city?: string
    checkIn?: Date
    checkOut?: Date
    guests?: number
  }
}

export function SearchBox({ variant = 'hero', initialValues }: SearchBoxProps) {
  const router = useRouter()
  const [city, setCity] = useState(initialValues?.city || '')
  const [checkIn, setCheckIn] = useState<Date | undefined>(initialValues?.checkIn)
  const [checkOut, setCheckOut] = useState<Date | undefined>(initialValues?.checkOut)
  const [guests, setGuests] = useState(initialValues?.guests || 2)

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (city) params.set('city', city)
    if (checkIn) params.set('checkIn', format(checkIn, 'yyyy-MM-dd'))
    if (checkOut) params.set('checkOut', format(checkOut, 'yyyy-MM-dd'))
    params.set('guests', guests.toString())
    
    router.push(`/search?${params.toString()}`)
  }

  const isHero = variant === 'hero'

  return (
    <div className={`rounded-lg bg-card p-4 shadow-lg ${isHero ? 'max-w-4xl' : ''}`}>
      <div className={`grid gap-4 ${isHero ? 'md:grid-cols-[1fr_1fr_1fr_auto]' : 'md:grid-cols-[1fr_1fr_1fr_auto]'}`}>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Where are you going?"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="h-12 pl-10"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-12 justify-start text-left font-normal">
                <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                {checkIn ? format(checkIn, 'MMM dd') : 'Check-in'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={checkIn}
                onSelect={setCheckIn}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-12 justify-start text-left font-normal">
                <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                {checkOut ? format(checkOut, 'MMM dd') : 'Check-out'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={checkOut}
                onSelect={setCheckOut}
                disabled={(date) => date < (checkIn || new Date())}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="relative">
          <Users className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="h-12 w-full appearance-none rounded-md border border-input bg-background pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>

        <Button onClick={handleSearch} className="h-12 bg-accent text-accent-foreground hover:bg-accent/90">
          <Search className="mr-2 h-5 w-5" />
          Search
        </Button>
      </div>
    </div>
  )
}
