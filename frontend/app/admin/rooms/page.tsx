'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus, Pencil, Trash2, Users, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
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
import { rooms as initialRooms, hotels } from '@/lib/mock-data'
import type { Room } from '@/lib/types'

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState(initialRooms)
  const [editingRoom, setEditingRoom] = useState<Room | null>(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [filterHotel, setFilterHotel] = useState<string>('all')
  const [formData, setFormData] = useState({
    hotelId: '',
    name: '',
    description: '',
    type: 'double' as Room['type'],
    capacity: 2,
    pricePerNight: 0,
    image: '',
  })

  const filteredRooms = filterHotel === 'all' 
    ? rooms 
    : rooms.filter(r => r.hotelId === filterHotel)

  const getHotelName = (hotelId: string) => {
    return hotels.find(h => h.id === hotelId)?.name || 'Unknown Hotel'
  }

  const handleToggleAvailable = (roomId: string) => {
    setRooms(rooms.map(r => 
      r.id === roomId ? { ...r, isAvailable: !r.isAvailable } : r
    ))
  }

  const handleToggleMaintenance = (roomId: string) => {
    setRooms(rooms.map(r => 
      r.id === roomId ? { ...r, inMaintenance: !r.inMaintenance } : r
    ))
  }

  const handleDelete = (roomId: string) => {
    setRooms(rooms.filter(r => r.id !== roomId))
  }

  const handleCreate = () => {
    const newRoom: Room = {
      id: `r-${Date.now()}`,
      ...formData,
      amenities: ['wifi', 'tv', 'ac'],
      images: [formData.image],
      isAvailable: true,
      inMaintenance: false,
    }
    setRooms([...rooms, newRoom])
    setIsCreateOpen(false)
    setFormData({ hotelId: '', name: '', description: '', type: 'double', capacity: 2, pricePerNight: 0, image: '' })
  }

  const handleEdit = () => {
    if (!editingRoom) return
    setRooms(rooms.map(r => r.id === editingRoom.id ? editingRoom : r))
    setEditingRoom(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Rooms Management</h1>
          <p className="text-muted-foreground">Manage all rooms across your hotels</p>
        </div>
        <div className="flex gap-2">
          <Select value={filterHotel} onValueChange={setFilterHotel}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by hotel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Hotels</SelectItem>
              {hotels.map(hotel => (
                <SelectItem key={hotel.id} value={hotel.id}>{hotel.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Room
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Room</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Hotel</Label>
                  <Select value={formData.hotelId} onValueChange={(v) => setFormData({ ...formData, hotelId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select hotel" />
                    </SelectTrigger>
                    <SelectContent>
                      {hotels.map(hotel => (
                        <SelectItem key={hotel.id} value={hotel.id}>{hotel.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Room Name</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Type</Label>
                    <Select value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v as Room['type'] })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single">Single</SelectItem>
                        <SelectItem value="double">Double</SelectItem>
                        <SelectItem value="suite">Suite</SelectItem>
                        <SelectItem value="deluxe">Deluxe</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Capacity</Label>
                    <Input
                      type="number"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                    />
                  </div>
                </div>
                <div>
                  <Label>Price/Night</Label>
                  <Input
                    type="number"
                    value={formData.pricePerNight}
                    onChange={(e) => setFormData({ ...formData, pricePerNight: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Image URL</Label>
                  <Input
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
                <Button onClick={handleCreate}>Create Room</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Room</TableHead>
                <TableHead>Hotel</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Available</TableHead>
                <TableHead>Maintenance</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRooms.map((room) => (
                <TableRow key={room.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-14 overflow-hidden rounded">
                        <Image src={room.images[0]} alt={room.name} fill className="object-cover" />
                      </div>
                      <span className="font-medium">{room.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{getHotelName(room.hotelId)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">{room.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      {room.capacity}
                    </div>
                  </TableCell>
                  <TableCell>${room.pricePerNight}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={room.isAvailable}
                        onCheckedChange={() => handleToggleAvailable(room.id)}
                        disabled={room.inMaintenance}
                      />
                      <Badge variant={room.isAvailable && !room.inMaintenance ? 'default' : 'secondary'} className={room.isAvailable && !room.inMaintenance ? 'bg-green-600' : ''}>
                        {room.isAvailable && !room.inMaintenance ? 'Available' : 'Unavailable'}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={room.inMaintenance}
                        onCheckedChange={() => handleToggleMaintenance(room.id)}
                      />
                      {room.inMaintenance && (
                        <Badge variant="destructive">
                          <Wrench className="mr-1 h-3 w-3" />
                          Maintenance
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditingRoom(room)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Edit Room</DialogTitle>
                          </DialogHeader>
                          {editingRoom && (
                            <div className="space-y-4">
                              <div>
                                <Label>Room Name</Label>
                                <Input
                                  value={editingRoom.name}
                                  onChange={(e) => setEditingRoom({ ...editingRoom, name: e.target.value })}
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Type</Label>
                                  <Select value={editingRoom.type} onValueChange={(v) => setEditingRoom({ ...editingRoom, type: v as Room['type'] })}>
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="single">Single</SelectItem>
                                      <SelectItem value="double">Double</SelectItem>
                                      <SelectItem value="suite">Suite</SelectItem>
                                      <SelectItem value="deluxe">Deluxe</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label>Price/Night</Label>
                                  <Input
                                    type="number"
                                    value={editingRoom.pricePerNight}
                                    onChange={(e) => setEditingRoom({ ...editingRoom, pricePerNight: Number(e.target.value) })}
                                  />
                                </div>
                              </div>
                              <div>
                                <Label>Description</Label>
                                <Textarea
                                  value={editingRoom.description}
                                  onChange={(e) => setEditingRoom({ ...editingRoom, description: e.target.value })}
                                />
                              </div>
                            </div>
                          )}
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setEditingRoom(null)}>Cancel</Button>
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
                            <AlertDialogTitle>Delete Room</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete {room.name}? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(room.id)}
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
