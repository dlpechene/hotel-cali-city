'use client'

import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { Grid, List, SlidersHorizontal, X } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { SearchBox } from '@/components/search/search-box'
import { SearchFilters } from '@/components/search/search-filters'
import { HotelCard } from '@/components/hotels/hotel-card'
import { HotelCardSkeleton } from '@/components/hotels/hotel-card-skeleton'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { getHotels } from '@/lib/api'
import type { Hotel, SearchFilters as SearchFiltersType } from '@/lib/types'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filters, setFilters] = useState<Partial<SearchFiltersType>>({})
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const city = searchParams.get('city') || ''
  const checkIn = searchParams.get('checkIn') || ''
  const checkOut = searchParams.get('checkOut') || ''
  const guests = parseInt(searchParams.get('guests') || '2')

  const fetchHotels = useCallback(async () => {
    setLoading(true)
    const results = await getHotels({
      city,
      ...filters
    })
    setHotels(results)
    setLoading(false)
  }, [city, filters])

  useEffect(() => {
    fetchHotels()
  }, [fetchHotels])

  const handleFilterChange = (newFilters: Partial<SearchFiltersType>) => {
    setFilters(newFilters)
  }

  const activeFilterCount = Object.values(filters).filter(v => v !== undefined && (Array.isArray(v) ? v.length > 0 : true)).length

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Search Bar */}
        <div className="border-b border-border bg-card py-4">
          <div className="mx-auto max-w-7xl px-4">
            <SearchBox 
              variant="compact" 
              initialValues={{
                city,
                checkIn: checkIn ? new Date(checkIn) : undefined,
                checkOut: checkOut ? new Date(checkOut) : undefined,
                guests
              }}
            />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {city ? `Hotels in ${city}` : 'All Hotels'}
              </h1>
              <p className="text-muted-foreground">
                {loading ? 'Searching...' : `${hotels.length} properties found`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Mobile Filter Button */}
              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <SearchFilters onFilterChange={handleFilterChange} />
                  </div>
                </SheetContent>
              </Sheet>

              {/* View Mode Toggle */}
              <div className="hidden items-center rounded-md border border-border p-1 sm:flex">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`rounded p-2 ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`rounded p-2 ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {activeFilterCount > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {filters.minPrice !== undefined && filters.maxPrice !== undefined && (
                <span className="flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm">
                  ${filters.minPrice} - ${filters.maxPrice}
                  <button onClick={() => handleFilterChange({ ...filters, minPrice: undefined, maxPrice: undefined })}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {filters.minRating && (
                <span className="flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm">
                  {filters.minRating}+ Rating
                  <button onClick={() => handleFilterChange({ ...filters, minRating: undefined })}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {filters.amenities?.map(amenity => (
                <span key={amenity} className="flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm capitalize">
                  {amenity}
                  <button onClick={() => handleFilterChange({ ...filters, amenities: filters.amenities?.filter(a => a !== amenity) })}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="flex gap-8">
            {/* Desktop Filters */}
            <aside className="hidden w-72 shrink-0 lg:block">
              <SearchFilters onFilterChange={handleFilterChange} />
            </aside>

            {/* Results */}
            <div className="flex-1">
              {loading ? (
                <div className={`grid gap-6 ${viewMode === 'grid' ? 'md:grid-cols-2' : ''}`}>
                  {Array.from({ length: 4 }).map((_, i) => (
                    <HotelCardSkeleton key={i} variant={viewMode} />
                  ))}
                </div>
              ) : hotels.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 text-6xl">🏨</div>
                  <h2 className="mb-2 text-xl font-semibold">No hotels found</h2>
                  <p className="text-muted-foreground">Try adjusting your filters or search criteria</p>
                </div>
              ) : (
                <div className={`grid gap-6 ${viewMode === 'grid' ? 'md:grid-cols-2' : ''}`}>
                  {hotels.map((hotel) => (
                    <HotelCard key={hotel.id} hotel={hotel} variant={viewMode} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
