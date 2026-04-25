'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2, Sun, Snowflake, Leaf, Flower2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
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

interface Season {
  id: string
  name: string
  startDate: string
  endDate: string
  priceMultiplier: number
  isActive: boolean
  icon: 'sun' | 'snowflake' | 'leaf' | 'flower'
}

const initialSeasons: Season[] = [
  { id: 's1', name: 'Summer Peak', startDate: '2024-06-01', endDate: '2024-08-31', priceMultiplier: 1.3, isActive: true, icon: 'sun' },
  { id: 's2', name: 'Winter Holidays', startDate: '2024-12-15', endDate: '2025-01-05', priceMultiplier: 1.25, isActive: true, icon: 'snowflake' },
  { id: 's3', name: 'Fall Season', startDate: '2024-09-01', endDate: '2024-11-30', priceMultiplier: 0.9, isActive: true, icon: 'leaf' },
  { id: 's4', name: 'Spring Break', startDate: '2024-03-15', endDate: '2024-04-15', priceMultiplier: 1.15, isActive: true, icon: 'flower' },
]

const iconComponents = {
  sun: Sun,
  snowflake: Snowflake,
  leaf: Leaf,
  flower: Flower2,
}

export default function AdminSeasonsPage() {
  const [seasons, setSeasons] = useState(initialSeasons)
  const [editingSeason, setEditingSeason] = useState<Season | null>(null)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    priceMultiplier: 1.0,
    icon: 'sun' as Season['icon'],
  })

  const handleToggleActive = (seasonId: string) => {
    setSeasons(seasons.map(s => 
      s.id === seasonId ? { ...s, isActive: !s.isActive } : s
    ))
  }

  const handleDelete = (seasonId: string) => {
    setSeasons(seasons.filter(s => s.id !== seasonId))
  }

  const handleCreate = () => {
    const newSeason: Season = {
      id: `s-${Date.now()}`,
      ...formData,
      isActive: true,
    }
    setSeasons([...seasons, newSeason])
    setIsCreateOpen(false)
    setFormData({ name: '', startDate: '', endDate: '', priceMultiplier: 1.0, icon: 'sun' })
  }

  const handleEdit = () => {
    if (!editingSeason) return
    setSeasons(seasons.map(s => s.id === editingSeason.id ? editingSeason : s))
    setEditingSeason(null)
  }

  const getMultiplierBadge = (multiplier: number) => {
    if (multiplier > 1) {
      return <Badge className="bg-red-100 text-red-800">+{Math.round((multiplier - 1) * 100)}%</Badge>
    } else if (multiplier < 1) {
      return <Badge className="bg-green-100 text-green-800">{Math.round((multiplier - 1) * 100)}%</Badge>
    }
    return <Badge variant="secondary">Standard</Badge>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Season Pricing</h1>
          <p className="text-muted-foreground">Configure seasonal price adjustments</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Season
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Season</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Season Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Summer Peak"
                />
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
              <div>
                <Label>Price Multiplier (1.0 = standard, 1.3 = +30%)</Label>
                <Input
                  type="number"
                  step="0.05"
                  min="0.5"
                  max="2.0"
                  value={formData.priceMultiplier}
                  onChange={(e) => setFormData({ ...formData, priceMultiplier: Number(e.target.value) })}
                />
              </div>
              <div>
                <Label>Icon</Label>
                <div className="flex gap-2 mt-2">
                  {(['sun', 'snowflake', 'leaf', 'flower'] as const).map((icon) => {
                    const Icon = iconComponents[icon]
                    return (
                      <button
                        key={icon}
                        type="button"
                        onClick={() => setFormData({ ...formData, icon })}
                        className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                          formData.icon === icon ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:bg-muted'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
              <Button onClick={handleCreate}>Create Season</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="flex items-start gap-3 p-4">
          <div className="rounded-full bg-blue-100 p-2">
            <Sun className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="font-medium text-blue-900">How Season Pricing Works</p>
            <p className="text-sm text-blue-700">
              Price multipliers are applied to base room prices during the defined date ranges. 
              A multiplier of 1.3 increases prices by 30%, while 0.9 reduces them by 10%.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Season</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Price Adjustment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {seasons.map((season) => {
                const Icon = iconComponents[season.icon]
                return (
                  <TableRow key={season.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                          <Icon className="h-4 w-4 text-primary" />
                        </div>
                        <span className="font-medium">{season.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(season.startDate).toLocaleDateString()} - {new Date(season.endDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {getMultiplierBadge(season.priceMultiplier)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={season.isActive}
                          onCheckedChange={() => handleToggleActive(season.id)}
                        />
                        <Badge variant={season.isActive ? 'default' : 'secondary'} className={season.isActive ? 'bg-green-600' : ''}>
                          {season.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="icon" onClick={() => setEditingSeason(season)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md">
                            <DialogHeader>
                              <DialogTitle>Edit Season</DialogTitle>
                            </DialogHeader>
                            {editingSeason && (
                              <div className="space-y-4">
                                <div>
                                  <Label>Season Name</Label>
                                  <Input
                                    value={editingSeason.name}
                                    onChange={(e) => setEditingSeason({ ...editingSeason, name: e.target.value })}
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label>Start Date</Label>
                                    <Input
                                      type="date"
                                      value={editingSeason.startDate}
                                      onChange={(e) => setEditingSeason({ ...editingSeason, startDate: e.target.value })}
                                    />
                                  </div>
                                  <div>
                                    <Label>End Date</Label>
                                    <Input
                                      type="date"
                                      value={editingSeason.endDate}
                                      onChange={(e) => setEditingSeason({ ...editingSeason, endDate: e.target.value })}
                                    />
                                  </div>
                                </div>
                                <div>
                                  <Label>Price Multiplier</Label>
                                  <Input
                                    type="number"
                                    step="0.05"
                                    value={editingSeason.priceMultiplier}
                                    onChange={(e) => setEditingSeason({ ...editingSeason, priceMultiplier: Number(e.target.value) })}
                                  />
                                </div>
                              </div>
                            )}
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setEditingSeason(null)}>Cancel</Button>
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
                              <AlertDialogTitle>Delete Season</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete the {season.name} season? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(season.id)}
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
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
