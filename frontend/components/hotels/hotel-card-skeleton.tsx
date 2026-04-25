import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

interface HotelCardSkeletonProps {
  variant?: 'grid' | 'list'
}

export function HotelCardSkeleton({ variant = 'grid' }: HotelCardSkeletonProps) {
  const isList = variant === 'list'

  return (
    <Card className={`overflow-hidden ${isList ? 'flex flex-col md:flex-row' : ''}`}>
      <div className={`relative ${isList ? 'md:w-72 md:shrink-0' : ''}`}>
        <Skeleton className={`${isList ? 'h-48 md:h-full' : 'aspect-[4/3]'} w-full`} />
      </div>
      <CardContent className={`flex flex-1 flex-col p-4 ${isList ? 'md:p-6' : ''}`}>
        <div className="mb-2 flex items-start justify-between gap-2">
          <div className="flex-1">
            <Skeleton className="mb-2 h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Skeleton className="h-8 w-12" />
        </div>
        {isList && <Skeleton className="mb-3 h-10 w-full" />}
        <div className="mb-3 flex gap-2">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
        </div>
        <div className="mt-auto flex items-end justify-between">
          <div>
            <Skeleton className="mb-1 h-4 w-20" />
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-10 w-28" />
        </div>
      </CardContent>
    </Card>
  )
}
