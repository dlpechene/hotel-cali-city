import { Building, BedDouble, Calendar, DollarSign, TrendingUp, Users } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { hotels, rooms } from '@/lib/mock-data'

export default function AdminDashboard() {
  const activeHotels = hotels.filter(h => h.isActive).length
  const availableRooms = rooms.filter(r => r.isAvailable && !r.inMaintenance).length
  const offersCount = hotels.filter(h => h.hasOffer).length

  const stats = [
    { label: 'Total Hotels', value: hotels.length, icon: Building, color: 'text-blue-600 bg-blue-100' },
    { label: 'Active Hotels', value: activeHotels, icon: TrendingUp, color: 'text-green-600 bg-green-100' },
    { label: 'Total Rooms', value: rooms.length, icon: BedDouble, color: 'text-purple-600 bg-purple-100' },
    { label: 'Available Rooms', value: availableRooms, icon: Calendar, color: 'text-orange-600 bg-orange-100' },
    { label: 'Active Offers', value: offersCount, icon: DollarSign, color: 'text-pink-600 bg-pink-100' },
    { label: 'Total Reviews', value: '8.5K', icon: Users, color: 'text-cyan-600 bg-cyan-100' },
  ]

  const recentActivity = [
    { action: 'New reservation', hotel: 'Grand Plaza Hotel', time: '2 hours ago' },
    { action: 'Room updated', hotel: 'Seaside Resort & Spa', time: '5 hours ago' },
    { action: 'New review', hotel: 'Mountain View Lodge', time: '1 day ago' },
    { action: 'Price updated', hotel: 'Urban Boutique Hotel', time: '2 days ago' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to the admin panel. Here is an overview of your hotel system.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-6">
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-foreground">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.hotel}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Hotels */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Hotels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {hotels.slice(0, 4).map((hotel) => (
                <div key={hotel.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-foreground">{hotel.name}</p>
                    <p className="text-sm text-muted-foreground">{hotel.city} - Rating: {hotel.rating}</p>
                  </div>
                  <span className="font-semibold text-foreground">${hotel.pricePerNight}/night</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
