"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import {
  Zap,
  Wrench,
  Brush,
  Hammer,
  Car,
  Home,
  Star,
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  CheckCircle,
  Calendar,
} from "lucide-react"

const serviceCategories = [
  { id: "all", label: "All", icon: Home },
  { id: "electrician", label: "Electricians", icon: Zap },
  { id: "plumber", label: "Plumbers", icon: Wrench },
  { id: "cleaner", label: "Cleaners", icon: Brush },
  { id: "carpenter", label: "Carpenters", icon: Hammer },
  { id: "mechanic", label: "Mechanics", icon: Car },
]

const serviceProviders = [
  {
    id: "s1",
    name: "Abebe Tesfaye",
    service: "Electrician",
    category: "electrician",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.9,
    reviews: 128,
    completedJobs: 245,
    hourlyRate: 400,
    location: "Bole, Addis Ababa",
    distance: "1.2 km",
    available: true,
    responseTime: "Usually responds within 30 min",
    skills: ["Wiring", "Installation", "Repair", "Solar Systems"],
    verified: true,
  },
  {
    id: "s2",
    name: "Kebede Alemu",
    service: "Plumber",
    category: "plumber",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.7,
    reviews: 89,
    completedJobs: 167,
    hourlyRate: 350,
    location: "Kazanchis, Addis Ababa",
    distance: "2.5 km",
    available: true,
    responseTime: "Usually responds within 1 hour",
    skills: ["Pipe Repair", "Installation", "Drainage", "Water Heater"],
    verified: true,
  },
  {
    id: "s3",
    name: "Tigist Mengistu",
    service: "House Cleaner",
    category: "cleaner",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.8,
    reviews: 156,
    completedJobs: 312,
    hourlyRate: 200,
    location: "Megenagna, Addis Ababa",
    distance: "3.0 km",
    available: false,
    responseTime: "Usually responds within 2 hours",
    skills: ["Deep Cleaning", "Regular Cleaning", "Office Cleaning", "Post-Construction"],
    verified: true,
  },
  {
    id: "s4",
    name: "Solomon Hailu",
    service: "Carpenter",
    category: "carpenter",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.6,
    reviews: 67,
    completedJobs: 134,
    hourlyRate: 450,
    location: "Piazza, Addis Ababa",
    distance: "4.0 km",
    available: true,
    responseTime: "Usually responds within 1 hour",
    skills: ["Furniture Making", "Repair", "Installation", "Custom Work"],
    verified: false,
  },
  {
    id: "s5",
    name: "Dawit Gebre",
    service: "Auto Mechanic",
    category: "mechanic",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.8,
    reviews: 201,
    completedJobs: 389,
    hourlyRate: 500,
    location: "Merkato, Addis Ababa",
    distance: "5.5 km",
    available: true,
    responseTime: "Usually responds within 30 min",
    skills: ["Engine Repair", "Diagnostics", "Maintenance", "AC Repair"],
    verified: true,
  },
]

export function ServicesModule() {
  const { setIsContactOpen, setContactTarget, searchQuery, addNotification, addOrder } = useApp()
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedProvider, setSelectedProvider] = useState<typeof serviceProviders[0] | null>(null)
  const [showBooking, setShowBooking] = useState(false)
  const [bookingConfirmed, setBookingConfirmed] = useState(false)
  const [bookingDetails, setBookingDetails] = useState<{date: string, time: string, provider: string} | null>(null)
  
  const contactProvider = (name: string, id: string) => {
    setContactTarget({ type: "service_provider", id, name })
    setIsContactOpen(true)
  }

  const handleBookService = (provider: typeof serviceProviders[0], date: string, time: string) => {
    addOrder({
      items: [{
        id: `service-${provider.id}-${Date.now()}`,
        name: `${provider.service} - ${provider.name}`,
        price: provider.hourlyRate,
        quantity: 1,
        module: "services",
      }],
      total: provider.hourlyRate,
      status: "pending",
      customerName: "User",
      customerPhone: "",
      paymentMethod: "Cash on Service",
      transactionRef: `SRV-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      module: "services",
    })
    
    addNotification({
      title: "Service Booked!",
      message: `Your ${provider.service} appointment with ${provider.name} on ${date} at ${time} has been booked.`,
      type: "success",
    })
    
    setBookingDetails({ date, time, provider: provider.name })
    setBookingConfirmed(true)
  }

  const filteredProviders = serviceProviders.filter(p => {
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory
    const matchesSearch = !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  if (selectedProvider) {
    return (
<ProviderDetail
  provider={selectedProvider}
  onBack={() => setSelectedProvider(null)}
  onBook={handleBookService}
  contactProvider={contactProvider}
      />
    )
  }

  return (
    <div className="pb-24">
      {/* Categories */}
      <div className="px-4 py-3 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2">
          {serviceCategories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "rounded-full whitespace-nowrap",
                selectedCategory === cat.id && "bg-services text-services-foreground hover:bg-services/90"
              )}
            >
              <cat.icon className="w-4 h-4 mr-2" />
              {cat.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-2">
        <Card className="border-0 bg-services/5">
          <CardContent className="p-4">
            <h3 className="font-semibold">Need urgent help?</h3>
            <p className="text-sm text-muted-foreground mt-1">Get connected with available service providers instantly</p>
            <Button className="mt-3 bg-services text-services-foreground hover:bg-services/90">
              <Phone className="w-4 h-4 mr-2" />
              Emergency Request
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Service Providers */}
      <div className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Available Providers</h2>
          <Badge variant="secondary">{filteredProviders.length} found</Badge>
        </div>
        <div className="space-y-3">
          {filteredProviders.map((provider) => (
            <Card 
              key={provider.id}
              className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedProvider(provider)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="w-14 h-14">
                      <AvatarImage src={provider.avatar} />
                      <AvatarFallback>{provider.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    {provider.available && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{provider.name}</h3>
                          {provider.verified && (
                            <CheckCircle className="w-4 h-4 text-services fill-services/20" />
                          )}
                        </div>
                        <p className="text-muted-foreground text-sm">{provider.service}</p>
                      </div>
                      <Badge className={cn(
                        "text-xs",
                        provider.available 
                          ? "bg-green-100 text-green-700" 
                          : "bg-gray-100 text-gray-600"
                      )}>
                        {provider.available ? "Available" : "Busy"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{provider.rating}</span>
                        <span className="text-muted-foreground">({provider.reviews})</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        <span>{provider.distance}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="font-bold text-services">{provider.hourlyRate} ETB/hr</span>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Phone className="w-4 h-4" />
                        </Button>
<Button variant="outline" size="sm" onClick={() => contactProvider(provider.name, provider.id)}>
<MessageCircle className="w-4 h-4" />
</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Services */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-semibold mb-3">Recent Services</h2>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 text-center text-muted-foreground">
            <Wrench className="w-12 h-12 mx-auto opacity-50" />
            <p className="mt-2">No recent services</p>
            <p className="text-sm">Your service history will appear here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function ProviderDetail({
  provider,
  onBack,
  onBook,
  contactProvider,
}: {
  provider: typeof serviceProviders[0]
  onBack: () => void
  onBook: (provider: typeof serviceProviders[0], date: string, time: string) => void
  contactProvider: (name: string, id: string) => void
}) {
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [showConfirmation, setShowConfirmation] = useState(false)

  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM"]

  const handleBookNow = () => {
    if (selectedDate && selectedTime) {
      onBook(provider, selectedDate, selectedTime)
      setShowConfirmation(true)
    }
  }

  if (showConfirmation) {
    return (
      <div className="pb-24 px-4 pt-8">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-services/10 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-services" />
            </div>
            <h2 className="text-xl font-bold mt-4">Booking Confirmed!</h2>
            <p className="text-muted-foreground mt-2">Your service has been booked successfully</p>
            
            <div className="mt-6 p-4 bg-muted rounded-lg text-left">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service</span>
                  <span className="font-medium">{provider.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Provider</span>
                  <span className="font-medium">{provider.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-medium">{selectedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time</span>
                  <span className="font-medium">{selectedTime}</span>
                </div>
                <div className="flex justify-between font-bold pt-2 border-t">
                  <span>Estimated Cost</span>
                  <span className="text-services">{provider.hourlyRate} ETB/hour</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              Booking reference: <span className="font-mono font-bold">SRV-{Math.random().toString(36).substring(2, 8).toUpperCase()}</span>
            </p>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => contactProvider(provider.name, provider.id)}>
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact
              </Button>
              <Button className="flex-1 bg-services text-services-foreground hover:bg-services/90" onClick={onBack}>
                Done
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="bg-services px-4 py-4">
        <Button variant="ghost" size="sm" className="text-services-foreground mb-2" onClick={onBack}>
          ← Back
        </Button>
      </div>

      <div className="px-4 -mt-4">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={provider.avatar} />
                  <AvatarFallback>{provider.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                </Avatar>
                {provider.available && (
                  <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold">{provider.name}</h1>
                  {provider.verified && (
                    <CheckCircle className="w-5 h-5 text-services fill-services/20" />
                  )}
                </div>
                <p className="text-muted-foreground">{provider.service}</p>
                <Badge className={cn(
                  "mt-1 text-xs",
                  provider.available 
                    ? "bg-green-100 text-green-700" 
                    : "bg-gray-100 text-gray-600"
                )}>
                  {provider.available ? "Available Now" : "Currently Busy"}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-xl font-bold text-services">{provider.rating}</p>
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-muted-foreground">Rating</span>
                </div>
              </div>
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-xl font-bold text-services">{provider.completedJobs}</p>
                <span className="text-xs text-muted-foreground">Jobs Done</span>
              </div>
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-xl font-bold text-services">{provider.hourlyRate}</p>
                <span className="text-xs text-muted-foreground">ETB/hour</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location */}
        <Card className="mt-4 border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-services/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-services" />
              </div>
              <div>
                <p className="font-medium">{provider.location}</p>
                <p className="text-sm text-muted-foreground">{provider.distance} away</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Response Time */}
        <Card className="mt-4 border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-services/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-services" />
              </div>
              <div>
                <p className="font-medium">Response Time</p>
                <p className="text-sm text-muted-foreground">{provider.responseTime}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card className="mt-4 border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Skills & Services</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {provider.skills.map((skill, i) => (
                <Badge key={i} variant="secondary">{skill}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Book Service */}
        <Card className="mt-4 border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Book Service</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-3 border rounded-lg"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Select Time</label>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      selectedTime === time && "bg-services text-services-foreground hover:bg-services/90"
                    )}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reviews */}
        <Card className="mt-4 border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Reviews ({provider.reviews})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Meron A.", rating: 5, comment: "Excellent work! Very professional and on time.", date: "2 days ago" },
              { name: "Yonas B.", rating: 4, comment: "Good service, would recommend.", date: "1 week ago" },
            ].map((review, i) => (
              <div key={i} className="pb-4 border-b last:border-0 last:pb-0">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{review.name}</span>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={cn(
                        "w-3 h-3",
                        j < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                      )}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-16 left-0 right-0 bg-card border-t p-4">
        <div className="flex gap-3">
<Button variant="outline" className="flex-1" onClick={() => contactProvider(provider.name, provider.id)}>
<MessageCircle className="w-5 h-5 mr-2" />
Chat
</Button>
          <Button 
            className="flex-1 bg-services text-services-foreground hover:bg-services/90"
            disabled={!provider.available || !selectedDate || !selectedTime}
            onClick={handleBookNow}
          >
            <Calendar className="w-5 h-5 mr-2" />
            Book Now
          </Button>
        </div>
      </div>
    </div>
  )
}
