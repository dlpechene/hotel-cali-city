'use client'

import { useState } from 'react'
import { Star, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { amenityLabels } from '@/lib/mock-data'

interface SearchFiltersProps {
  onFilterChange: (filters: {
    minPrice?: number
    maxPrice?: number
    minRating?: number
    amenities?: string[]
  }) => void
}

const amenityOptions = ['wifi', 'pool', 'gym', 'spa', 'restaurant', 'parking', 'room-service', 'bar']

export function SearchFilters({ onFilterChange }: SearchFiltersProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500])
  const [minRating, setMinRating] = useState<number | null>(null)
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [expandedSections, setExpandedSections] = useState({
    price: true,
    rating: true,
    amenities: true
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const handlePriceChange = (value: number[]) => {
    const newRange: [number, number] = [value[0], value[1]]
    setPriceRange(newRange)
    onFilterChange({
      minPrice: newRange[0],
      maxPrice: newRange[1],
      minRating: minRating || undefined,
      amenities: selectedAmenities.length > 0 ? selectedAmenities : undefined
    })
  }

  const handleRatingChange = (rating: number) => {
    const newRating = minRating === rating ? null : rating
    setMinRating(newRating)
    onFilterChange({
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      minRating: newRating || undefined,
      amenities: selectedAmenities.length > 0 ? selectedAmenities : undefined
    })
  }

  const handleAmenityChange = (amenity: string, checked: boolean) => {
    const newAmenities = checked
      ? [...selectedAmenities, amenity]
      : selectedAmenities.filter(a => a !== amenity)
    setSelectedAmenities(newAmenities)
    onFilterChange({
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      minRating: minRating || undefined,
      amenities: newAmenities.length > 0 ? newAmenities : undefined
    })
  }

  const clearFilters = () => {
    setPriceRange([0, 500])
    setMinRating(null)
    setSelectedAmenities([])
    onFilterChange({})
  }

  return (
    <Card className="sticky top-20">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg">Filters</CardTitle>
        <Button variant="ghost" size="sm" onClick={clearFilters} className="text-primary">
          Clear All
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Price Range */}
        <div>
          <button
            onClick={() => toggleSection('price')}
            className="flex w-full items-center justify-between font-medium"
          >
            Price per night
            {expandedSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {expandedSections.price && (
            <div className="mt-4 space-y-4">
              <Slider
                value={priceRange}
                onValueChange={handlePriceChange}
                min={0}
                max={500}
                step={10}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}+</span>
              </div>
            </div>
          )}
        </div>

        {/* Rating */}
        <div className="border-t border-border pt-6">
          <button
            onClick={() => toggleSection('rating')}
            className="flex w-full items-center justify-between font-medium"
          >
            Guest Rating
            {expandedSections.rating ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {expandedSections.rating && (
            <div className="mt-4 space-y-2">
              {[4.5, 4, 3.5, 3].map((rating) => (
                <button
                  key={rating}
                  onClick={() => handleRatingChange(rating)}
                  className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${
                    minRating === rating ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                  }`}
                >
                  <Star className={`h-4 w-4 ${minRating === rating ? 'fill-current' : ''}`} />
                  {rating}+ {rating >= 4.5 ? 'Excellent' : rating >= 4 ? 'Very Good' : rating >= 3.5 ? 'Good' : 'Pleasant'}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Amenities */}
        <div className="border-t border-border pt-6">
          <button
            onClick={() => toggleSection('amenities')}
            className="flex w-full items-center justify-between font-medium"
          >
            Amenities
            {expandedSections.amenities ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {expandedSections.amenities && (
            <div className="mt-4 space-y-3">
              {amenityOptions.map((amenity) => (
                <label key={amenity} className="flex items-center gap-3 cursor-pointer">
                  <Checkbox
                    checked={selectedAmenities.includes(amenity)}
                    onCheckedChange={(checked) => handleAmenityChange(amenity, checked as boolean)}
                  />
                  <span className="text-sm">{amenityLabels[amenity]}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
