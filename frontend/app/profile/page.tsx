'use client'

import { useState } from 'react'
import Link from 'next/link'
import { User, Mail, Phone, MapPin, Calendar, Building, AlertCircle, X } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import type { Reservation } from '@/lib/types'

// Mock user data - in production this would come from auth/API
const mockUser = {
  id: 'u1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 123-4567',
  address: '123 Main St, New York, NY 10001'
}

// Mock reservations - in production this would come from API
const mockReservations: Reservation[] = [
  {
    id: 'res-1',
    hotelId: '1',
    roomId: 'r2',
    hotelName: 'Grand Plaza Hotel',
    roomName: 'Deluxe Room',
    checkIn: '2024-02-15',
    checkOut: '2024-02-18',
    guests: 2,
    totalPrice: 837,
    status: 'confirmed',
    paymentMethod: 'advance',
    clientInfo: mockUser,
    createdAt: '2024-01-20T10:30:00Z'
  },
  {
    id: 'res-2',
    hotelId: '2',
    roomId: 'r5',
    hotelName: 'Seaside Resort & Spa',
    roomName: 'Ocean View Room',
    checkIn: '2024-03-10',
    checkOut: '2024-03-15',
    guests: 2,
    totalPrice: 1495,
    status: 'pending',
    paymentMethod: 'hotel',
    clientInfo: mockUser,
    createdAt: '2024-01-25T14:20:00Z'
  },
  {
    id: 'res-3',
    hotelId: '3',
    roomId: 'r3',
    hotelName: 'Mountain View Lodge',
    roomName: 'Executive Suite',
    checkIn: '2023-12-20',
    checkOut: '2023-12-23',
    guests: 3,
    totalPrice: 1347,
    status: 'confirmed',
    paymentMethod: 'advance',
    clientInfo: mockUser,
    createdAt: '2023-12-01T09:15:00Z'
  }
]

export default function ProfilePage() {
  const [user, setUser] = useState(mockUser)
  const [reservations, setReservations] = useState(mockReservations)
  const [editing, setEditing] = useState(false)
  const [editedUser, setEditedUser] = useState(mockUser)

  const handleSaveProfile = () => {
    setUser(editedUser)
    setEditing(false)
  }

  const handleCancelReservation = (reservationId: string) => {
    setReservations(reservations.map(r => 
      r.id === reservationId ? { ...r, status: 'cancelled' as const } : r
    ))
  }

  const upcomingReservations = reservations.filter(r => 
    new Date(r.checkIn) >= new Date() && r.status !== 'cancelled'
  )
  const pastReservations = reservations.filter(r => 
    new Date(r.checkOut) < new Date() || r.status === 'cancelled'
  )

  const getStatusColor = (status: Reservation['status']) => {
    switch (status) {
      case 'confirmed': return 'bg-green-600'
      case 'pending': return 'bg-yellow-600'
      case 'cancelled': return 'bg-red-600'
      default: return 'bg-gray-600'
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-8">
          <h1 className="mb-8 text-2xl font-bold text-foreground md:text-3xl">My Account</h1>

          <Tabs defaultValue="reservations" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:inline-grid">
              <TabsTrigger value="reservations">My Reservations</TabsTrigger>
              <TabsTrigger value="profile">Profile Settings</TabsTrigger>
            </TabsList>

            {/* Reservations Tab */}
            <TabsContent value="reservations" className="space-y-6">
              {/* Upcoming */}
              <div>
                <h2 className="mb-4 text-lg font-semibold text-foreground">Upcoming Reservations</h2>
                {upcomingReservations.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                      <Calendar className="mb-4 h-12 w-12 text-muted-foreground" />
                      <h3 className="mb-2 font-semibold">No upcoming reservations</h3>
                      <p className="mb-4 text-muted-foreground">Start planning your next trip!</p>
                      <Button asChild>
                        <Link href="/search">Browse Hotels</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {upcomingReservations.map((reservation) => (
                      <Card key={reservation.id}>
                        <CardContent className="p-6">
                          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                            <div className="flex-1">
                              <div className="mb-2 flex items-center gap-2">
                                <h3 className="font-semibold text-foreground">{reservation.hotelName}</h3>
                                <Badge className={getStatusColor(reservation.status)}>
                                  {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{reservation.roomName}</p>
                              <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                                <div className="flex items-center gap-2">
                                  <Calendar className="h-4 w-4 text-muted-foreground" />
                                  <span>{new Date(reservation.checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(reservation.checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <User className="h-4 w-4 text-muted-foreground" />
                                  <span>{reservation.guests} guests</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <div className="text-right">
                                <p className="text-2xl font-bold text-foreground">${reservation.totalPrice}</p>
                                <p className="text-xs text-muted-foreground">
                                  {reservation.paymentMethod === 'advance' ? 'Paid' : 'Pay at hotel'}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm" asChild>
                                  <Link href={`/hotel/${reservation.hotelId}`}>View Hotel</Link>
                                </Button>
                                {reservation.status !== 'cancelled' && (
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button variant="destructive" size="sm">Cancel</Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>Cancel Reservation</AlertDialogTitle>
                                        <AlertDialogDescription>
                                          Are you sure you want to cancel your reservation at {reservation.hotelName}? This action cannot be undone.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>Keep Reservation</AlertDialogCancel>
                                        <AlertDialogAction 
                                          onClick={() => handleCancelReservation(reservation.id)}
                                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                        >
                                          Cancel Reservation
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* Past */}
              {pastReservations.length > 0 && (
                <div>
                  <h2 className="mb-4 text-lg font-semibold text-foreground">Past Reservations</h2>
                  <div className="space-y-4">
                    {pastReservations.map((reservation) => (
                      <Card key={reservation.id} className="opacity-75">
                        <CardContent className="p-6">
                          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                              <div className="mb-1 flex items-center gap-2">
                                <h3 className="font-semibold text-foreground">{reservation.hotelName}</h3>
                                <Badge variant="secondary" className={reservation.status === 'cancelled' ? 'bg-red-100 text-red-800' : ''}>
                                  {reservation.status === 'cancelled' ? 'Cancelled' : 'Completed'}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{reservation.roomName}</p>
                              <p className="mt-1 text-sm text-muted-foreground">
                                {new Date(reservation.checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(reservation.checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-xl font-bold text-foreground">${reservation.totalPrice}</p>
                              <Button variant="ghost" size="sm" asChild>
                                <Link href={`/hotel/${reservation.hotelId}`}>Book Again</Link>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Update your account details and contact information</CardDescription>
                </CardHeader>
                <CardContent>
                  {editing ? (
                    <div className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={editedUser.name}
                            onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={editedUser.email}
                            onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={editedUser.phone}
                            onChange={(e) => setEditedUser({ ...editedUser, phone: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="address">Address</Label>
                          <Input
                            id="address"
                            value={editedUser.address}
                            onChange={(e) => setEditedUser({ ...editedUser, address: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={handleSaveProfile}>Save Changes</Button>
                        <Button variant="outline" onClick={() => { setEditing(false); setEditedUser(user) }}>Cancel</Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="flex items-center gap-3">
                          <User className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">Full Name</p>
                            <p className="font-medium">{user.name}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">Email</p>
                            <p className="font-medium">{user.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">Phone</p>
                            <p className="font-medium">{user.phone}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">Address</p>
                            <p className="font-medium">{user.address}</p>
                          </div>
                        </div>
                      </div>
                      <Button onClick={() => setEditing(true)}>Edit Profile</Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
