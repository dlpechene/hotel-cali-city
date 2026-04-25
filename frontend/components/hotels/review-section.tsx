'use client'

import { useEffect, useState } from 'react'
import { Star, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { getReviewsByHotelId } from '@/lib/api'
import type { Review } from '@/lib/types'

interface ReviewSectionProps {
  hotelId: string
  overallRating: number
  reviewCount: number
}

export function ReviewSection({ hotelId, overallRating, reviewCount }: ReviewSectionProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getReviewsByHotelId(hotelId).then((data) => {
      setReviews(data)
      setLoading(false)
    })
  }, [hotelId])

  const ratingLabel = overallRating >= 4.5 ? 'Excellent' : overallRating >= 4 ? 'Very Good' : overallRating >= 3.5 ? 'Good' : 'Pleasant'

  return (
    <section>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Guest Reviews</span>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-primary-foreground">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-semibold">{overallRating}</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{ratingLabel}</p>
                <p className="text-xs text-muted-foreground">{reviewCount.toLocaleString()} reviews</p>
              </div>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border-b border-border pb-4 last:border-0">
                  <div className="mb-2 flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div>
                      <Skeleton className="mb-1 h-4 w-24" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </div>
                  <Skeleton className="h-16 w-full" />
                </div>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-border pb-6 last:border-0 last:pb-0">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                        <User className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{review.userName}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(review.createdAt).toLocaleDateString('en-US', {
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 rounded bg-primary/10 px-2 py-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-medium">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
