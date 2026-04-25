'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ImageGalleryProps {
  images: string[]
  hotelName: string
}

export function ImageGallery({ images, hotelName }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1)
    }
  }

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1)
    }
  }

  return (
    <>
      <div className="grid gap-2 md:grid-cols-4 md:grid-rows-2">
        {/* Main image */}
        <div 
          className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg md:col-span-2 md:row-span-2"
          onClick={() => openLightbox(0)}
        >
          <Image
            src={images[0]}
            alt={`${hotelName} - Main`}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Secondary images */}
        {images.slice(1, 5).map((image, index) => (
          <div
            key={index}
            className="relative hidden aspect-[4/3] cursor-pointer overflow-hidden rounded-lg md:block"
            onClick={() => openLightbox(index + 1)}
          >
            <Image
              src={image}
              alt={`${hotelName} - ${index + 2}`}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
            {index === 3 && images.length > 5 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white">
                <span className="text-lg font-semibold">+{images.length - 5} more</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
          <button
            onClick={closeLightbox}
            className="absolute right-4 top-4 text-white hover:text-gray-300"
          >
            <X className="h-8 w-8" />
          </button>

          <button
            onClick={goToPrevious}
            className="absolute left-4 text-white hover:text-gray-300"
          >
            <ChevronLeft className="h-12 w-12" />
          </button>

          <div className="relative h-[80vh] w-[90vw] max-w-5xl">
            <Image
              src={images[selectedIndex]}
              alt={`${hotelName} - ${selectedIndex + 1}`}
              fill
              className="object-contain"
            />
          </div>

          <button
            onClick={goToNext}
            className="absolute right-4 text-white hover:text-gray-300"
          >
            <ChevronRight className="h-12 w-12" />
          </button>

          <div className="absolute bottom-4 text-white">
            {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  )
}
