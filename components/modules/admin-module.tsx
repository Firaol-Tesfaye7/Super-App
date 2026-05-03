"use client"

import { useState } from "react"
import { useApp, Restaurant, Product, Route, Job, ServiceProvider, Doctor, Course, Order, Message } from "@/lib/app-context"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  UtensilsCrossed,
  ShoppingBag,
  Bus,
  Briefcase,
  Wrench,
  Heart,
  GraduationCap,
  Plus,
  Pencil,
  Trash2,
  Search,
  BarChart3,
  Users,
  DollarSign,
  TrendingUp,
  ArrowLeft,
  ClipboardList,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Phone,
  User,
  MessageSquare,
  Mail,
  Send,
  Reply,
} from "lucide-react"

type AdminTab = "overview" | "orders" | "messages" | "food" | "market" | "transport" | "jobs" | "services" | "health" | "education"

const adminTabs: { id: AdminTab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "orders", label: "Orders", icon: ClipboardList },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "food", label: "Restaurants", icon: UtensilsCrossed },
  { id: "market", label: "Products", icon: ShoppingBag },
  { id: "transport", label: "Routes", icon: Bus },
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "services", label: "Services", icon: Wrench },
  { id: "health", label: "Health", icon: Heart },
  { id: "education", label: "Courses", icon: GraduationCap },
]

export function AdminModule() {
  const { setActiveModule } = useApp()
  const [activeTab, setActiveTab] = useState<AdminTab>("overview")

  return (
    <div className="min-h-screen pb-8">
      {/* Admin Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" onClick={() => setActiveModule("home")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">Manage all your services</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4">
        {adminTabs.map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "default" : "outline"}
            size="sm"
            className="flex-shrink-0 gap-2"
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "orders" && <OrdersTab />}
        {activeTab === "messages" && <MessagesTab />}
        {activeTab === "food" && <RestaurantsTab />}
        {activeTab === "market" && <ProductsTab />}
        {activeTab === "transport" && <RoutesTab />}
        {activeTab === "jobs" && <JobsTab />}
        {activeTab === "services" && <ServicesTab />}
        {activeTab === "health" && <HealthTab />}
        {activeTab === "education" && <CoursesTab />}
      </div>
    </div>
  )
}

function OverviewTab() {
  const { restaurants, products, routes, jobs, serviceProviders, doctors, courses, orders } = useApp()
  
  const pendingOrders = orders.filter(o => o.status === "pending").length

  const stats = [
    { label: "Total Revenue", value: "2.5M ETB", change: "+12%", icon: DollarSign },
    { label: "Pending Orders", value: pendingOrders.toString(), change: pendingOrders > 0 ? "Needs Action" : "All Clear", icon: ClipboardList, highlight: pendingOrders > 0 },
    { label: "Total Orders", value: orders.length.toString(), change: "+23%", icon: TrendingUp },
    { label: "Growth Rate", value: "18%", change: "+5%", icon: BarChart3 },
  ]

  const modules = [
    { label: "Restaurants", count: restaurants.length, active: restaurants.filter(r => r.status === "active").length, color: "text-food" },
    { label: "Products", count: products.length, active: products.filter(p => p.status === "active").length, color: "text-market" },
    { label: "Routes", count: routes.length, active: routes.filter(r => r.status === "active").length, color: "text-transport" },
    { label: "Jobs", count: jobs.length, active: jobs.filter(j => j.status === "active").length, color: "text-jobs" },
    { label: "Service Providers", count: serviceProviders.length, active: serviceProviders.filter(s => s.status === "active").length, color: "text-services" },
    { label: "Doctors", count: doctors.length, active: doctors.filter(d => d.status === "active").length, color: "text-health" },
    { label: "Courses", count: courses.length, active: courses.filter(c => c.status === "active").length, color: "text-education" },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-4 bg-card border-border/50">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold mt-1">{stat.value}</p>
                <Badge variant="secondary" className="mt-2 text-xs text-primary">
                  {stat.change}
                </Badge>
              </div>
              <div className="p-2 rounded-lg bg-primary/10">
                <stat.icon className="h-4 w-4 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Module Overview */}
      <Card className="p-4 border-border/50">
        <h3 className="font-semibold mb-4">Module Overview</h3>
        <div className="space-y-3">
          {modules.map((module) => (
            <div key={module.label} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
              <span className="text-sm">{module.label}</span>
              <div className="flex items-center gap-3">
                <Badge variant="outline">{module.count} total</Badge>
                <Badge className={`${module.color} bg-current/10`}>
                  <span className={module.color}>{module.active} active</span>
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

// Restaurant Management
function RestaurantsTab() {
  const { restaurants, setRestaurants } = useApp()
  const [search, setSearch] = useState("")
  const [editingItem, setEditingItem] = useState<Restaurant | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filtered = restaurants.filter(r => 
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(search.toLowerCase())
  )

  const handleSave = (item: Restaurant) => {
    if (editingItem) {
      setRestaurants(prev => prev.map(r => r.id === item.id ? item : r))
    } else {
      setRestaurants(prev => [...prev, { ...item, id: `r${Date.now()}` }])
    }
    setIsDialogOpen(false)
    setEditingItem(null)
  }

  const handleDelete = (id: string) => {
    setRestaurants(prev => prev.filter(r => r.id !== id))
  }

  const toggleStatus = (id: string) => {
    setRestaurants(prev => prev.map(r => 
      r.id === id ? { ...r, status: r.status === "active" ? "inactive" : "active" } : r
    ))
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search restaurants..." 
            className="pl-9 bg-secondary border-0"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button onClick={() => { setEditingItem(null); setIsDialogOpen(true); }}>
          <Plus className="h-4 w-4 mr-2" />
          Add Restaurant
        </Button>
      </div>

      <Card className="border-border/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Name</TableHead>
              <TableHead>Cuisine</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Delivery</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((restaurant) => (
              <TableRow key={restaurant.id}>
                <TableCell className="font-medium">{restaurant.name}</TableCell>
                <TableCell>{restaurant.cuisine}</TableCell>
                <TableCell>{restaurant.rating}</TableCell>
                <TableCell>{restaurant.deliveryFee} ETB</TableCell>
                <TableCell>
                  <Switch 
                    checked={restaurant.status === "active"}
                    onCheckedChange={() => toggleStatus(restaurant.id)}
                  />
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setEditingItem(restaurant); setIsDialogOpen(true); }}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(restaurant.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <RestaurantDialog 
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen}
        item={editingItem}
        onSave={handleSave}
      />
    </div>
  )
}

function RestaurantDialog({ open, onOpenChange, item, onSave }: {
  open: boolean
  onOpenChange: (open: boolean) => void
  item: Restaurant | null
  onSave: (item: Restaurant) => void
}) {
  const [formData, setFormData] = useState<Partial<Restaurant>>(item || {
    name: "", cuisine: "", rating: 4.5, deliveryTime: "30-45 min", deliveryFee: 50, featured: false, status: "active", image: ""
  })

  const handleSubmit = () => {
    onSave(formData as Restaurant)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{item ? "Edit Restaurant" : "Add Restaurant"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Restaurant Name</Label>
            <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Cuisine Type</Label>
            <Input value={formData.cuisine} onChange={(e) => setFormData({ ...formData, cuisine: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Rating</Label>
              <Input type="number" step="0.1" min="0" max="5" value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })} />
            </div>
            <div className="space-y-2">
              <Label>Delivery Fee (ETB)</Label>
              <Input type="number" value={formData.deliveryFee} onChange={(e) => setFormData({ ...formData, deliveryFee: parseInt(e.target.value) })} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Delivery Time</Label>
            <Input value={formData.deliveryTime} onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })} />
          </div>
          <div className="flex items-center justify-between">
            <Label>Featured</Label>
            <Switch checked={formData.featured} onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSubmit}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Products Management
function ProductsTab() {
  const { products, setProducts } = useApp()
  const [search, setSearch] = useState("")
  const [editingItem, setEditingItem] = useState<Product | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.seller.toLowerCase().includes(search.toLowerCase())
  )

  const handleSave = (item: Product) => {
    if (editingItem) {
      setProducts(prev => prev.map(p => p.id === item.id ? item : p))
    } else {
      setProducts(prev => [...prev, { ...item, id: `p${Date.now()}` }])
    }
    setIsDialogOpen(false)
    setEditingItem(null)
  }

  const handleDelete = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  const toggleStatus = (id: string) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, status: p.status === "active" ? "inactive" : "active" } : p
    ))
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search products..." className="pl-9 bg-secondary border-0" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button onClick={() => { setEditingItem(null); setIsDialogOpen(true); }}>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      <Card className="border-border/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>{product.price.toLocaleString()} ETB</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>
                  <Switch checked={product.status === "active"} onCheckedChange={() => toggleStatus(product.id)} />
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setEditingItem(product); setIsDialogOpen(true); }}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(product.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <ProductDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} item={editingItem} onSave={handleSave} />
    </div>
  )
}

function ProductDialog({ open, onOpenChange, item, onSave }: {
  open: boolean; onOpenChange: (open: boolean) => void; item: Product | null; onSave: (item: Product) => void
}) {
  const [formData, setFormData] = useState<Partial<Product>>(item || {
    name: "", category: "Electronics", price: 0, seller: "", stock: 0, status: "active", image: ""
  })

  const handleSubmit = () => { onSave(formData as Product) }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle>{item ? "Edit Product" : "Add Product"}</DialogTitle></DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2"><Label>Product Name</Label><Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Electronics">Electronics</SelectItem>
                <SelectItem value="Fashion">Fashion</SelectItem>
                <SelectItem value="Home">Home</SelectItem>
                <SelectItem value="Beauty">Beauty</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Price (ETB)</Label><Input type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })} /></div>
            <div className="space-y-2"><Label>Stock</Label><Input type="number" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })} /></div>
          </div>
          <div className="space-y-2"><Label>Seller Name</Label><Input value={formData.seller} onChange={(e) => setFormData({ ...formData, seller: e.target.value })} /></div>
        </div>
        <DialogFooter><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={handleSubmit}>Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Routes Management
function RoutesTab() {
  const { routes, setRoutes } = useApp()
  const [search, setSearch] = useState("")
  const [editingItem, setEditingItem] = useState<Route | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filtered = routes.filter(r => r.from.toLowerCase().includes(search.toLowerCase()) || r.to.toLowerCase().includes(search.toLowerCase()))

  const handleSave = (item: Route) => {
    if (editingItem) { setRoutes(prev => prev.map(r => r.id === item.id ? item : r)) }
    else { setRoutes(prev => [...prev, { ...item, id: `t${Date.now()}` }]) }
    setIsDialogOpen(false); setEditingItem(null)
  }

  const handleDelete = (id: string) => { setRoutes(prev => prev.filter(r => r.id !== id)) }
  const toggleStatus = (id: string) => { setRoutes(prev => prev.map(r => r.id === id ? { ...r, status: r.status === "active" ? "inactive" : "active" } : r)) }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search routes..." className="pl-9 bg-secondary border-0" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <Button onClick={() => { setEditingItem(null); setIsDialogOpen(true); }}><Plus className="h-4 w-4 mr-2" />Add Route</Button>
      </div>
      <Card className="border-border/50 overflow-hidden">
        <Table>
          <TableHeader><TableRow className="bg-muted/50"><TableHead>From</TableHead><TableHead>To</TableHead><TableHead>Price</TableHead><TableHead>Duration</TableHead><TableHead>Vehicle</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {filtered.map((route) => (
              <TableRow key={route.id}>
                <TableCell className="font-medium">{route.from}</TableCell><TableCell>{route.to}</TableCell><TableCell>{route.price} ETB</TableCell><TableCell>{route.duration}</TableCell><TableCell className="capitalize">{route.vehicleType}</TableCell>
                <TableCell><Switch checked={route.status === "active"} onCheckedChange={() => toggleStatus(route.id)} /></TableCell>
                <TableCell className="text-right"><div className="flex justify-end gap-1"><Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setEditingItem(route); setIsDialogOpen(true); }}><Pencil className="h-4 w-4" /></Button><Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(route.id)}><Trash2 className="h-4 w-4" /></Button></div></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <RouteDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} item={editingItem} onSave={handleSave} />
    </div>
  )
}

function RouteDialog({ open, onOpenChange, item, onSave }: { open: boolean; onOpenChange: (open: boolean) => void; item: Route | null; onSave: (item: Route) => void }) {
  const [formData, setFormData] = useState<Partial<Route>>(item || { from: "", to: "", price: 0, duration: "", vehicleType: "bus", departures: [], status: "active" })
  const handleSubmit = () => { onSave(formData as Route) }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle>{item ? "Edit Route" : "Add Route"}</DialogTitle></DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4"><div className="space-y-2"><Label>From</Label><Input value={formData.from} onChange={(e) => setFormData({ ...formData, from: e.target.value })} /></div><div className="space-y-2"><Label>To</Label><Input value={formData.to} onChange={(e) => setFormData({ ...formData, to: e.target.value })} /></div></div>
          <div className="grid grid-cols-2 gap-4"><div className="space-y-2"><Label>Price (ETB)</Label><Input type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })} /></div><div className="space-y-2"><Label>Duration</Label><Input value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} /></div></div>
          <div className="space-y-2"><Label>Vehicle Type</Label><Select value={formData.vehicleType} onValueChange={(value: "bus" | "minibus" | "car") => setFormData({ ...formData, vehicleType: value })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="bus">Bus</SelectItem><SelectItem value="minibus">Minibus</SelectItem><SelectItem value="car">Car</SelectItem></SelectContent></Select></div>
        </div>
        <DialogFooter><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={handleSubmit}>Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Jobs Management
function JobsTab() {
  const { jobs, setJobs } = useApp()
  const [search, setSearch] = useState("")
  const [editingItem, setEditingItem] = useState<Job | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filtered = jobs.filter(j => j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()))

  const handleSave = (item: Job) => {
    if (editingItem) { setJobs(prev => prev.map(j => j.id === item.id ? item : j)) }
    else { setJobs(prev => [...prev, { ...item, id: `j${Date.now()}` }]) }
    setIsDialogOpen(false); setEditingItem(null)
  }

  const handleDelete = (id: string) => { setJobs(prev => prev.filter(j => j.id !== id)) }
  const toggleStatus = (id: string) => { setJobs(prev => prev.map(j => j.id === id ? { ...j, status: j.status === "active" ? "inactive" : "active" } : j)) }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search jobs..." className="pl-9 bg-secondary border-0" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <Button onClick={() => { setEditingItem(null); setIsDialogOpen(true); }}><Plus className="h-4 w-4 mr-2" />Add Job</Button>
      </div>
      <Card className="border-border/50 overflow-hidden">
        <Table>
          <TableHeader><TableRow className="bg-muted/50"><TableHead>Title</TableHead><TableHead>Company</TableHead><TableHead>Type</TableHead><TableHead>Salary</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {filtered.map((job) => (
              <TableRow key={job.id}>
                <TableCell className="font-medium">{job.title}</TableCell><TableCell>{job.company}</TableCell><TableCell className="capitalize">{job.type}</TableCell><TableCell>{job.salary}</TableCell>
                <TableCell><Switch checked={job.status === "active"} onCheckedChange={() => toggleStatus(job.id)} /></TableCell>
                <TableCell className="text-right"><div className="flex justify-end gap-1"><Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setEditingItem(job); setIsDialogOpen(true); }}><Pencil className="h-4 w-4" /></Button><Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(job.id)}><Trash2 className="h-4 w-4" /></Button></div></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <JobDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} item={editingItem} onSave={handleSave} />
    </div>
  )
}

function JobDialog({ open, onOpenChange, item, onSave }: { open: boolean; onOpenChange: (open: boolean) => void; item: Job | null; onSave: (item: Job) => void }) {
  const [formData, setFormData] = useState<Partial<Job>>(item || { title: "", company: "", location: "", salary: "", type: "full-time", category: "Technology", status: "active" })
  const handleSubmit = () => { onSave(formData as Job) }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle>{item ? "Edit Job" : "Add Job"}</DialogTitle></DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2"><Label>Job Title</Label><Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} /></div>
          <div className="space-y-2"><Label>Company</Label><Input value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-4"><div className="space-y-2"><Label>Location</Label><Input value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} /></div><div className="space-y-2"><Label>Salary</Label><Input value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })} /></div></div>
          <div className="space-y-2"><Label>Job Type</Label><Select value={formData.type} onValueChange={(value: "full-time" | "part-time" | "contract" | "freelance") => setFormData({ ...formData, type: value })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="full-time">Full-time</SelectItem><SelectItem value="part-time">Part-time</SelectItem><SelectItem value="contract">Contract</SelectItem><SelectItem value="freelance">Freelance</SelectItem></SelectContent></Select></div>
        </div>
        <DialogFooter><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={handleSubmit}>Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Services Management
function ServicesTab() {
  const { serviceProviders, setServiceProviders } = useApp()
  const [search, setSearch] = useState("")
  const [editingItem, setEditingItem] = useState<ServiceProvider | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filtered = serviceProviders.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.service.toLowerCase().includes(search.toLowerCase()))

  const handleSave = (item: ServiceProvider) => {
    if (editingItem) { setServiceProviders(prev => prev.map(s => s.id === item.id ? item : s)) }
    else { setServiceProviders(prev => [...prev, { ...item, id: `s${Date.now()}` }]) }
    setIsDialogOpen(false); setEditingItem(null)
  }

  const handleDelete = (id: string) => { setServiceProviders(prev => prev.filter(s => s.id !== id)) }
  const toggleStatus = (id: string) => { setServiceProviders(prev => prev.map(s => s.id === id ? { ...s, status: s.status === "active" ? "inactive" : "active" } : s)) }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search providers..." className="pl-9 bg-secondary border-0" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <Button onClick={() => { setEditingItem(null); setIsDialogOpen(true); }}><Plus className="h-4 w-4 mr-2" />Add Provider</Button>
      </div>
      <Card className="border-border/50 overflow-hidden">
        <Table>
          <TableHeader><TableRow className="bg-muted/50"><TableHead>Name</TableHead><TableHead>Service</TableHead><TableHead>Rate</TableHead><TableHead>Rating</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {filtered.map((provider) => (
              <TableRow key={provider.id}>
                <TableCell className="font-medium">{provider.name}</TableCell><TableCell>{provider.service}</TableCell><TableCell>{provider.hourlyRate} ETB/hr</TableCell><TableCell>{provider.rating}</TableCell>
                <TableCell><Switch checked={provider.status === "active"} onCheckedChange={() => toggleStatus(provider.id)} /></TableCell>
                <TableCell className="text-right"><div className="flex justify-end gap-1"><Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setEditingItem(provider); setIsDialogOpen(true); }}><Pencil className="h-4 w-4" /></Button><Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(provider.id)}><Trash2 className="h-4 w-4" /></Button></div></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <ServiceDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} item={editingItem} onSave={handleSave} />
    </div>
  )
}

function ServiceDialog({ open, onOpenChange, item, onSave }: { open: boolean; onOpenChange: (open: boolean) => void; item: ServiceProvider | null; onSave: (item: ServiceProvider) => void }) {
  const [formData, setFormData] = useState<Partial<ServiceProvider>>(item || { name: "", service: "", rating: 4.5, hourlyRate: 0, location: "", status: "active", image: "" })
  const handleSubmit = () => { onSave(formData as ServiceProvider) }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle>{item ? "Edit Provider" : "Add Provider"}</DialogTitle></DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2"><Label>Provider Name</Label><Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
          <div className="space-y-2"><Label>Service Type</Label><Input value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-4"><div className="space-y-2"><Label>Hourly Rate (ETB)</Label><Input type="number" value={formData.hourlyRate} onChange={(e) => setFormData({ ...formData, hourlyRate: parseInt(e.target.value) })} /></div><div className="space-y-2"><Label>Rating</Label><Input type="number" step="0.1" min="0" max="5" value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })} /></div></div>
          <div className="space-y-2"><Label>Location</Label><Input value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} /></div>
        </div>
        <DialogFooter><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={handleSubmit}>Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Health Management
function HealthTab() {
  const { doctors, setDoctors } = useApp()
  const [search, setSearch] = useState("")
  const [editingItem, setEditingItem] = useState<Doctor | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filtered = doctors.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase()))

  const handleSave = (item: Doctor) => {
    if (editingItem) { setDoctors(prev => prev.map(d => d.id === item.id ? item : d)) }
    else { setDoctors(prev => [...prev, { ...item, id: `d${Date.now()}` }]) }
    setIsDialogOpen(false); setEditingItem(null)
  }

  const handleDelete = (id: string) => { setDoctors(prev => prev.filter(d => d.id !== id)) }
  const toggleStatus = (id: string) => { setDoctors(prev => prev.map(d => d.id === id ? { ...d, status: d.status === "active" ? "inactive" : "active" } : d)) }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search doctors..." className="pl-9 bg-secondary border-0" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <Button onClick={() => { setEditingItem(null); setIsDialogOpen(true); }}><Plus className="h-4 w-4 mr-2" />Add Doctor</Button>
      </div>
      <Card className="border-border/50 overflow-hidden">
        <Table>
          <TableHeader><TableRow className="bg-muted/50"><TableHead>Name</TableHead><TableHead>Specialty</TableHead><TableHead>Hospital</TableHead><TableHead>Fee</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {filtered.map((doctor) => (
              <TableRow key={doctor.id}>
                <TableCell className="font-medium">{doctor.name}</TableCell><TableCell>{doctor.specialty}</TableCell><TableCell>{doctor.hospital}</TableCell><TableCell>{doctor.consultationFee} ETB</TableCell>
                <TableCell><Switch checked={doctor.status === "active"} onCheckedChange={() => toggleStatus(doctor.id)} /></TableCell>
                <TableCell className="text-right"><div className="flex justify-end gap-1"><Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setEditingItem(doctor); setIsDialogOpen(true); }}><Pencil className="h-4 w-4" /></Button><Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(doctor.id)}><Trash2 className="h-4 w-4" /></Button></div></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <DoctorDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} item={editingItem} onSave={handleSave} />
    </div>
  )
}

function DoctorDialog({ open, onOpenChange, item, onSave }: { open: boolean; onOpenChange: (open: boolean) => void; item: Doctor | null; onSave: (item: Doctor) => void }) {
  const [formData, setFormData] = useState<Partial<Doctor>>(item || { name: "", specialty: "", hospital: "", rating: 4.5, consultationFee: 0, availability: [], status: "active", image: "" })
  const handleSubmit = () => { onSave(formData as Doctor) }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle>{item ? "Edit Doctor" : "Add Doctor"}</DialogTitle></DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2"><Label>Doctor Name</Label><Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
          <div className="space-y-2"><Label>Specialty</Label><Input value={formData.specialty} onChange={(e) => setFormData({ ...formData, specialty: e.target.value })} /></div>
          <div className="space-y-2"><Label>Hospital</Label><Input value={formData.hospital} onChange={(e) => setFormData({ ...formData, hospital: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-4"><div className="space-y-2"><Label>Consultation Fee (ETB)</Label><Input type="number" value={formData.consultationFee} onChange={(e) => setFormData({ ...formData, consultationFee: parseInt(e.target.value) })} /></div><div className="space-y-2"><Label>Rating</Label><Input type="number" step="0.1" min="0" max="5" value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })} /></div></div>
        </div>
        <DialogFooter><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={handleSubmit}>Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Courses Management
function CoursesTab() {
  const { courses, setCourses } = useApp()
  const [search, setSearch] = useState("")
  const [editingItem, setEditingItem] = useState<Course | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filtered = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase()))

  const handleSave = (item: Course) => {
    if (editingItem) { setCourses(prev => prev.map(c => c.id === item.id ? item : c)) }
    else { setCourses(prev => [...prev, { ...item, id: `c${Date.now()}` }]) }
    setIsDialogOpen(false); setEditingItem(null)
  }

  const handleDelete = (id: string) => { setCourses(prev => prev.filter(c => c.id !== id)) }
  const toggleStatus = (id: string) => { setCourses(prev => prev.map(c => c.id === id ? { ...c, status: c.status === "active" ? "inactive" : "active" } : c)) }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search courses..." className="pl-9 bg-secondary border-0" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <Button onClick={() => { setEditingItem(null); setIsDialogOpen(true); }}><Plus className="h-4 w-4 mr-2" />Add Course</Button>
      </div>
      <Card className="border-border/50 overflow-hidden">
        <Table>
          <TableHeader><TableRow className="bg-muted/50"><TableHead>Title</TableHead><TableHead>Instructor</TableHead><TableHead>Price</TableHead><TableHead>Enrolled</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {filtered.map((course) => (
              <TableRow key={course.id}>
                <TableCell className="font-medium">{course.title}</TableCell><TableCell>{course.instructor}</TableCell><TableCell>{course.price.toLocaleString()} ETB</TableCell><TableCell>{course.enrolled}</TableCell>
                <TableCell><Switch checked={course.status === "active"} onCheckedChange={() => toggleStatus(course.id)} /></TableCell>
                <TableCell className="text-right"><div className="flex justify-end gap-1"><Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setEditingItem(course); setIsDialogOpen(true); }}><Pencil className="h-4 w-4" /></Button><Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(course.id)}><Trash2 className="h-4 w-4" /></Button></div></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
      <CourseDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} item={editingItem} onSave={handleSave} />
    </div>
  )
}

function CourseDialog({ open, onOpenChange, item, onSave }: { open: boolean; onOpenChange: (open: boolean) => void; item: Course | null; onSave: (item: Course) => void }) {
  const [formData, setFormData] = useState<Partial<Course>>(item || { title: "", instructor: "", category: "Technology", price: 0, duration: "", enrolled: 0, status: "active", image: "" })
  const handleSubmit = () => { onSave(formData as Course) }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle>{item ? "Edit Course" : "Add Course"}</DialogTitle></DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2"><Label>Course Title</Label><Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} /></div>
          <div className="space-y-2"><Label>Instructor</Label><Input value={formData.instructor} onChange={(e) => setFormData({ ...formData, instructor: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-4"><div className="space-y-2"><Label>Price (ETB)</Label><Input type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })} /></div><div className="space-y-2"><Label>Duration</Label><Input value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} /></div></div>
          <div className="space-y-2"><Label>Category</Label><Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Technology">Technology</SelectItem><SelectItem value="Business">Business</SelectItem><SelectItem value="Language">Language</SelectItem><SelectItem value="Design">Design</SelectItem></SelectContent></Select></div>
        </div>
        <DialogFooter><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={handleSubmit}>Save</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Orders Management Tab
function OrdersTab() {
  const { orders, updateOrderStatus } = useApp()
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const filteredOrders = orders.filter(o => filter === "all" || o.status === filter)
  const pendingCount = orders.filter(o => o.status === "pending").length

  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-amber-500/20 text-amber-500 border-amber-500/30"><Clock className="h-3 w-3 mr-1" />Pending</Badge>
      case "approved":
        return <Badge className="bg-emerald-500/20 text-emerald-500 border-emerald-500/30"><CheckCircle2 className="h-3 w-3 mr-1" />Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-500/20 text-red-500 border-red-500/30"><XCircle className="h-3 w-3 mr-1" />Rejected</Badge>
      case "completed":
        return <Badge className="bg-blue-500/20 text-blue-500 border-blue-500/30"><CheckCircle2 className="h-3 w-3 mr-1" />Completed</Badge>
    }
  }

  const getModuleBadge = (module: string) => {
    const colors: Record<string, string> = {
      food: "bg-food/20 text-food",
      market: "bg-market/20 text-market",
      transport: "bg-transport/20 text-transport",
      health: "bg-health/20 text-health",
      education: "bg-education/20 text-education",
      services: "bg-services/20 text-services",
    }
    return <Badge className={colors[module] || "bg-primary/20 text-primary"}>{module}</Badge>
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        <Card className="p-3 bg-card border-border/50 cursor-pointer hover:border-primary/50 transition-colors" onClick={() => setFilter("all")}>
          <p className="text-xs text-muted-foreground">All Orders</p>
          <p className="text-2xl font-bold">{orders.length}</p>
        </Card>
        <Card className={`p-3 border-border/50 cursor-pointer hover:border-amber-500/50 transition-colors ${filter === "pending" ? "border-amber-500 bg-amber-500/5" : "bg-card"}`} onClick={() => setFilter("pending")}>
          <p className="text-xs text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-amber-500">{pendingCount}</p>
        </Card>
        <Card className={`p-3 border-border/50 cursor-pointer hover:border-emerald-500/50 transition-colors ${filter === "approved" ? "border-emerald-500 bg-emerald-500/5" : "bg-card"}`} onClick={() => setFilter("approved")}>
          <p className="text-xs text-muted-foreground">Approved</p>
          <p className="text-2xl font-bold text-emerald-500">{orders.filter(o => o.status === "approved").length}</p>
        </Card>
        <Card className={`p-3 border-border/50 cursor-pointer hover:border-red-500/50 transition-colors ${filter === "rejected" ? "border-red-500 bg-red-500/5" : "bg-card"}`} onClick={() => setFilter("rejected")}>
          <p className="text-xs text-muted-foreground">Rejected</p>
          <p className="text-2xl font-bold text-red-500">{orders.filter(o => o.status === "rejected").length}</p>
        </Card>
      </div>

      {/* Orders List */}
      <Card className="border-border/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Module</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  No orders found
                </TableCell>
              </TableRow>
            ) : (
              filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono text-xs">{order.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{order.customerName}</p>
                      <p className="text-xs text-muted-foreground">{order.customerPhone}</p>
                    </div>
                  </TableCell>
                  <TableCell>{getModuleBadge(order.module)}</TableCell>
                  <TableCell className="font-semibold">{order.total.toLocaleString()} ETB</TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{order.paymentMethod}</p>
                      <p className="text-xs text-muted-foreground font-mono">{order.transactionRef}</p>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{formatDate(order.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setSelectedOrder(order); setIsDetailOpen(true); }}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      {order.status === "pending" && (
                        <>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-emerald-500 hover:text-emerald-600 hover:bg-emerald-500/10" onClick={() => updateOrderStatus(order.id, "approved")}>
                            <CheckCircle2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-500/10" onClick={() => updateOrderStatus(order.id, "rejected")}>
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Order Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              Order Details
              {selectedOrder && getStatusBadge(selectedOrder.status)}
            </DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <Card className="p-4 bg-secondary/50">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Customer Information
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name</span>
                    <span className="font-medium">{selectedOrder.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phone</span>
                    <span className="font-medium flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {selectedOrder.customerPhone}
                    </span>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-secondary/50">
                <h4 className="font-semibold mb-3">Order Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.quantity}x {item.name}</span>
                      <span className="font-medium">{(item.price * item.quantity).toLocaleString()} ETB</span>
                    </div>
                  ))}
                  <div className="border-t pt-2 mt-2 flex justify-between font-bold">
                    <span>Total</span>
                    <span className="text-primary">{selectedOrder.total.toLocaleString()} ETB</span>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-secondary/50">
                <h4 className="font-semibold mb-3">Payment Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Method</span>
                    <span className="font-medium">{selectedOrder.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Transaction Ref</span>
                    <span className="font-mono">{selectedOrder.transactionRef}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span>{formatDate(selectedOrder.createdAt)}</span>
                  </div>
                </div>
              </Card>

              {selectedOrder.status === "pending" && (
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1 border-red-500/50 text-red-500 hover:bg-red-500/10"
                    onClick={() => { updateOrderStatus(selectedOrder.id, "rejected"); setIsDetailOpen(false); }}
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject
                  </Button>
                  <Button 
                    className="flex-1 bg-emerald-500 hover:bg-emerald-600"
                    onClick={() => { updateOrderStatus(selectedOrder.id, "approved"); setIsDetailOpen(false); }}
                  >
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Approve
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Messages Management Tab
function MessagesTab() {
  const { messages, updateMessageStatus, addReply } = useApp()
  const [filter, setFilter] = useState<"all" | "unread" | "replied" | "resolved">("all")
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [replyText, setReplyText] = useState("")

  const filteredMessages = messages.filter(m => filter === "all" || m.status === filter)
  const unreadCount = messages.filter(m => m.status === "unread").length

  const getStatusBadge = (status: Message["status"]) => {
    switch (status) {
      case "unread":
        return <Badge className="bg-amber-500/20 text-amber-500 border-amber-500/30">Unread</Badge>
      case "read":
        return <Badge className="bg-blue-500/20 text-blue-500 border-blue-500/30">Read</Badge>
      case "replied":
        return <Badge className="bg-emerald-500/20 text-emerald-500 border-emerald-500/30">Replied</Badge>
      case "resolved":
        return <Badge className="bg-gray-500/20 text-gray-500 border-gray-500/30">Resolved</Badge>
    }
  }

  const getTypeBadge = (type: Message["type"]) => {
    const colors: Record<string, string> = {
      general: "bg-primary/20 text-primary",
      support: "bg-blue-500/20 text-blue-500",
      inquiry: "bg-emerald-500/20 text-emerald-500",
      complaint: "bg-red-500/20 text-red-500",
      partnership: "bg-purple-500/20 text-purple-500",
    }
    return <Badge className={colors[type]}>{type}</Badge>
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleReply = () => {
    if (!selectedMessage || !replyText.trim()) return
    addReply(selectedMessage.id, {
      senderId: "admin",
      senderName: "SuperApp Support",
      message: replyText,
    })
    setReplyText("")
  }

  const openMessage = (message: Message) => {
    setSelectedMessage(message)
    setIsDetailOpen(true)
    if (message.status === "unread") {
      updateMessageStatus(message.id, "read")
    }
  }

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        <Card className="p-3 bg-card border-border/50 cursor-pointer hover:border-primary/50 transition-colors" onClick={() => setFilter("all")}>
          <p className="text-xs text-muted-foreground">All Messages</p>
          <p className="text-2xl font-bold">{messages.length}</p>
        </Card>
        <Card className={`p-3 border-border/50 cursor-pointer hover:border-amber-500/50 transition-colors ${filter === "unread" ? "border-amber-500 bg-amber-500/5" : "bg-card"}`} onClick={() => setFilter("unread")}>
          <p className="text-xs text-muted-foreground">Unread</p>
          <p className="text-2xl font-bold text-amber-500">{unreadCount}</p>
        </Card>
        <Card className={`p-3 border-border/50 cursor-pointer hover:border-emerald-500/50 transition-colors ${filter === "replied" ? "border-emerald-500 bg-emerald-500/5" : "bg-card"}`} onClick={() => setFilter("replied")}>
          <p className="text-xs text-muted-foreground">Replied</p>
          <p className="text-2xl font-bold text-emerald-500">{messages.filter(m => m.status === "replied").length}</p>
        </Card>
        <Card className={`p-3 border-border/50 cursor-pointer hover:border-gray-500/50 transition-colors ${filter === "resolved" ? "border-gray-500 bg-gray-500/5" : "bg-card"}`} onClick={() => setFilter("resolved")}>
          <p className="text-xs text-muted-foreground">Resolved</p>
          <p className="text-2xl font-bold text-gray-500">{messages.filter(m => m.status === "resolved").length}</p>
        </Card>
      </div>

      {/* Messages List */}
      <Card className="border-border/50 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>From</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>To</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMessages.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No messages found
                </TableCell>
              </TableRow>
            ) : (
              filteredMessages.map((message) => (
                <TableRow key={message.id} className={message.status === "unread" ? "bg-amber-500/5" : ""}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{message.senderName}</p>
                      <p className="text-xs text-muted-foreground">{message.senderEmail}</p>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate">{message.subject}</TableCell>
                  <TableCell>{getTypeBadge(message.type)}</TableCell>
                  <TableCell>
                    <span className="text-sm">
                      {message.recipientName || "Support"}
                    </span>
                  </TableCell>
                  <TableCell>{getStatusBadge(message.status)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{formatDate(message.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openMessage(message)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-emerald-500 hover:text-emerald-600 hover:bg-emerald-500/10" onClick={() => openMessage(message)}>
                        <Reply className="h-4 w-4" />
                      </Button>
                      {message.status !== "resolved" && (
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-600 hover:bg-gray-500/10" onClick={() => updateMessageStatus(message.id, "resolved")}>
                          <CheckCircle2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Message Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              Message Details
            </DialogTitle>
          </DialogHeader>
          {selectedMessage && (
            <div className="space-y-4">
              <Card className="p-4 bg-secondary/50">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold">{selectedMessage.senderName}</h4>
                    <p className="text-xs text-muted-foreground">{selectedMessage.senderEmail}</p>
                    {selectedMessage.senderPhone && (
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Phone className="h-3 w-3" />
                        {selectedMessage.senderPhone}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    {getStatusBadge(selectedMessage.status)}
                    <p className="text-xs text-muted-foreground mt-1">{formatDate(selectedMessage.createdAt)}</p>
                  </div>
                </div>
                <div className="flex gap-2 mb-3">
                  {getTypeBadge(selectedMessage.type)}
                  {selectedMessage.recipientName && (
                    <Badge variant="outline">To: {selectedMessage.recipientName}</Badge>
                  )}
                </div>
                <h5 className="font-semibold mb-2">{selectedMessage.subject}</h5>
                <p className="text-muted-foreground text-sm whitespace-pre-wrap">{selectedMessage.message}</p>
              </Card>

              {/* Replies */}
              {selectedMessage.replies && selectedMessage.replies.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">Replies</h4>
                  {selectedMessage.replies.map((reply) => (
                    <Card key={reply.id} className="p-4 bg-primary/5 border-primary/20">
                      <div className="flex items-start justify-between mb-2">
                        <p className="font-medium text-sm">{reply.senderName}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(reply.createdAt)}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{reply.message}</p>
                    </Card>
                  ))}
                </div>
              )}

              {/* Reply Form */}
              {selectedMessage.status !== "resolved" && (
                <div className="space-y-3 pt-4 border-t border-border">
                  <h4 className="font-semibold text-sm">Send Reply</h4>
                  <Textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type your reply..."
                    rows={3}
                  />
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => updateMessageStatus(selectedMessage.id, "resolved")}>
                      Mark Resolved
                    </Button>
                    <Button onClick={handleReply} disabled={!replyText.trim()}>
                      <Send className="h-4 w-4 mr-2" />
                      Send Reply
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
