'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus, Pencil, Trash2, Eye, EyeOff, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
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
import { hotels as initialHotels } from '@/lib/mock-data'
import type { Hotel } from '@/lib/types'

export default function AdminHotelsPage() {
  const [hotels, setHotels] = useState(initialHotels)
  const [editingHotel, setEditingHotel] = useState<Hotel | null>(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    city: '',
    description: '',
    pricePerNight: 0,
    image: '',
  })

  const handleToggleActive = (hotelId: string) => {
    setHotels(hotels.map(h => 
      h.id === hotelId ? { ...h, isActive: !h.isActive } : h
    ))
  }

  const handleToggleFeatured = (hotelId: string) => {
    setHotels(hotels.map(h => 
      h.id === hotelId ? { ...h, isFeatured: !h.isFeatured } : h
    ))
  }

  const handleToggleOffer = (hotelId: string) => {
    setHotels(hotels.map(h => 
      h.id === hotelId ? { ...h, hasOffer: !h.hasOffer } : h
    ))
  }

  const handleDelete = (hotelId: string) => {
    setHotels(hotels.filter(h => h.id !== hotelId))
  }

  const handleCreate = () => {
    const newHotel: Hotel = {
      id: `h-${Date.now()}`,
      ...formData,
      rating: 4.0,
      reviewCount: 0,
      images: [formData.image],
      amenities: ['wifi', 'parking'],
      isActive: true,
      isFeatured: false,
      hasOffer: false,
      highDemand: false,
    }
    setHotels([...hotels, newHotel])
    setIsCreateOpen(false)
    setFormData({ name: '', location: '', city: '', description: '', pricePerNight: 0, image: '' })
  }

  const handleEdit = () => {
    if (!editingHotel) return
    setHotels(hotels.map(h => h.id === editingHotel.id ? editingHotel : h))
    setEditingHotel(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hotels Management</h1>
          <p className="text-muted-foreground">Manage all hotels in your system</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Hotel
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Hotel</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Hotel Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="price">Price/Night</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.pricePerNight}
                    onChange={(e) => setFormData({ ...formData, pricePerNight: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="location">Address</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="image">Image URL</Label>
                <Input
                  id="image"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://..."
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
              <Button onClick={handleCreate}>Create Hotel</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hotel</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead>Offer</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hotels.map((hotel) => (
                <TableRow key={hotel.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-16 overflow-hidden rounded">
                        <Image src={hotel.image} alt={hotel.name} fill className="object-cover" />
                      </div>
                      <span className="font-medium">{hotel.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{hotel.city}</TableCell>
                  <TableCell>${hotel.pricePerNight}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {hotel.rating}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={hotel.isActive}
                        onCheckedChange={() => handleToggleActive(hotel.id)}
                      />
                      <Badge variant={hotel.isActive ? 'default' : 'secondary'} className={hotel.isActive ? 'bg-green-600' : ''}>
                        {hotel.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={hotel.isFeatured}
                      onCheckedChange={() => handleToggleFeatured(hotel.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={hotel.hasOffer}
                      onCheckedChange={() => handleToggleOffer(hotel.id)}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditingHotel(hotel)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Edit Hotel</DialogTitle>
                          </DialogHeader>
                          {editingHotel && (
                            <div className="space-y-4">
                              <div>
                                <Label>Hotel Name</Label>
                                <Input
                                  value={editingHotel.name}
                                  onChange={(e) => setEditingHotel({ ...editingHotel, name: e.target.value })}
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>City</Label>
                                  <Input
                                    value={editingHotel.city}
                                    onChange={(e) => setEditingHotel({ ...editingHotel, city: e.target.value })}
                                  />
                                </div>
                                <div>
                                  <Label>Price/Night</Label>
                                  <Input
                                    type="number"
                                    value={editingHotel.pricePerNight}
                                    onChange={(e) => setEditingHotel({ ...editingHotel, pricePerNight: Number(e.target.value) })}
                                  />
                                </div>
                              </div>
                              <div>
                                <Label>Description</Label>
                                <Textarea
                                  value={editingHotel.description}
                                  onChange={(e) => setEditingHotel({ ...editingHotel, description: e.target.value })}
                                />
                              </div>
                            </div>
                          )}
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setEditingHotel(null)}>Cancel</Button>
                            <Button onClick={handleEdit}>Save Changes</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Hotel</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete {hotel.name}? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(hotel.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
