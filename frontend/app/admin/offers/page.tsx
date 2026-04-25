'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2, Tag, Percent } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
import { hotels } from '@/lib/mock-data'

interface Offer {
  id: string
  name: string
  hotelId: string
  discountPercent: number
  startDate: string
  endDate: string
  isActive: boolean
}

const initialOffers: Offer[] = [
  { id: 'o1', name: 'Summer Sale', hotelId: '1', discountPercent: 20, startDate: '2024-06-01', endDate: '2024-08-31', isActive: true },
  { id: 'o2', name: 'Early Bird', hotelId: '3', discountPercent: 15, startDate: '2024-03-01', endDate: '2024-05-31', isActive: true },
  { id: 'o3', name: 'Weekend Deal', hotelId: '6', discountPercent: 12, startDate: '2024-01-01', endDate: '2024-12-31', isActive: true },
]

export default function AdminOffersPage() {
  const [offers, setOffers] = useState(initialOffers)
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    hotelId: '',
    discountPercent: 10,
    startDate: '',
    endDate: '',
  })

  const getHotelName = (hotelId: string) => {
    return hotels.find(h => h.id === hotelId)?.name || 'Unknown Hotel'
  }

  const handleToggleActive = (offerId: string) => {
    setOffers(offers.map(o => 
      o.id === offerId ? { ...o, isActive: !o.isActive } : o
    ))
  }

  const handleDelete = (offerId: string) => {
    setOffers(offers.filter(o => o.id !== offerId))
  }

  const handleCreate = () => {
    const newOffer: Offer = {
      id: `o-${Date.now()}`,
      ...formData,
      isActive: true,
    }
    setOffers([...offers, newOffer])
    setIsCreateOpen(false)
    setFormData({ name: '', hotelId: '', discountPercent: 10, startDate: '', endDate: '' })
  }

  const handleEdit = () => {
    if (!editingOffer) return
    setOffers(offers.map(o => o.id === editingOffer.id ? editingOffer : o))
    setEditingOffer(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Offers Management</h1>
          <p className="text-muted-foreground">Create and manage promotional offers</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Offer
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Offer</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Offer Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Summer Sale"
                />
              </div>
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
                <Label>Discount Percentage</Label>
                <div className="relative">
                  <Input
                    type="number"
                    value={formData.discountPercent}
                    onChange={(e) => setFormData({ ...formData, discountPercent: Number(e.target.value) })}
                    min={1}
                    max={90}
                    className="pr-8"
                  />
                  <Percent className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
              <Button onClick={handleCreate}>Create Offer</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Offer</TableHead>
                <TableHead>Hotel</TableHead>
                <TableHead>Discount</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {offers.map((offer) => (
                <TableRow key={offer.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-primary" />
                      <span className="font-medium">{offer.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{getHotelName(offer.hotelId)}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {offer.discountPercent}% OFF
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(offer.startDate).toLocaleDateString()} - {new Date(offer.endDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={offer.isActive}
                        onCheckedChange={() => handleToggleActive(offer.id)}
                      />
                      <Badge variant={offer.isActive ? 'default' : 'secondary'} className={offer.isActive ? 'bg-green-600' : ''}>
                        {offer.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="icon" onClick={() => setEditingOffer(offer)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Edit Offer</DialogTitle>
                          </DialogHeader>
                          {editingOffer && (
                            <div className="space-y-4">
                              <div>
                                <Label>Offer Name</Label>
                                <Input
                                  value={editingOffer.name}
                                  onChange={(e) => setEditingOffer({ ...editingOffer, name: e.target.value })}
                                />
                              </div>
                              <div>
                                <Label>Discount Percentage</Label>
                                <Input
                                  type="number"
                                  value={editingOffer.discountPercent}
                                  onChange={(e) => setEditingOffer({ ...editingOffer, discountPercent: Number(e.target.value) })}
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Start Date</Label>
                                  <Input
                                    type="date"
                                    value={editingOffer.startDate}
                                    onChange={(e) => setEditingOffer({ ...editingOffer, startDate: e.target.value })}
                                  />
                                </div>
                                <div>
                                  <Label>End Date</Label>
                                  <Input
                                    type="date"
                                    value={editingOffer.endDate}
                                    onChange={(e) => setEditingOffer({ ...editingOffer, endDate: e.target.value })}
                                  />
                                </div>
                              </div>
                            </div>
                          )}
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setEditingOffer(null)}>Cancel</Button>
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
                            <AlertDialogTitle>Delete Offer</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete the {offer.name} offer? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(offer.id)}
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
