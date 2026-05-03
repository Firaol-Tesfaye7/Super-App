"use client"

import { useState, useEffect } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  Bus,
  Car,
  ChevronRight,
  ArrowRight,
  Check,
  CreditCard,
  Ticket,
} from "lucide-react"

const popularRoutes = [
  { from: "Addis Ababa", to: "Bahir Dar", duration: "8-10 hrs", price: 800 },
  { from: "Addis Ababa", to: "Hawassa", duration: "4-5 hrs", price: 400 },
  { from: "Addis Ababa", to: "Dire Dawa", duration: "6-8 hrs", price: 600 },
  { from: "Addis Ababa", to: "Mekelle", duration: "10-12 hrs", price: 1000 },
]

const trips = [
  { 
    id: "t1", 
    operator: "Selam Bus", 
    from: "Addis Ababa",
    to: "Bahir Dar",
    departure: "6:00 AM",
    arrival: "4:00 PM",
    duration: "10 hrs",
    price: 850,
    vehicleType: "bus",
    seats: 12,
    amenities: ["WiFi", "AC", "Toilet"],
    rating: 4.6,
  },
  { 
    id: "t2", 
    operator: "Sky Bus", 
    from: "Addis Ababa",
    to: "Bahir Dar",
    departure: "8:00 AM",
    arrival: "5:30 PM",
    duration: "9.5 hrs",
    price: 900,
    vehicleType: "bus",
    seats: 8,
    amenities: ["WiFi", "AC", "Toilet", "Snacks"],
    rating: 4.8,
  },
  { 
    id: "t3", 
    operator: "Express Mini", 
    from: "Addis Ababa",
    to: "Bahir Dar",
    departure: "7:00 AM",
    arrival: "3:00 PM",
    duration: "8 hrs",
    price: 1200,
    vehicleType: "minibus",
    seats: 4,
    amenities: ["AC"],
    rating: 4.4,
  },
  { 
    id: "t4", 
    operator: "VIP Transport", 
    from: "Addis Ababa",
    to: "Bahir Dar",
    departure: "5:30 AM",
    arrival: "2:00 PM",
    duration: "8.5 hrs",
    price: 2500,
    vehicleType: "car",
    seats: 3,
    amenities: ["WiFi", "AC", "Refreshments", "Leather Seats"],
    rating: 4.9,
  },
]

type Booking = {
  id: string
  trip: typeof trips[0]
  seats: number[]
  date: string
  totalPrice: number
  status: "confirmed" | "completed" | "cancelled"
  bookedAt: Date
}

export function TransportModule() {
  const { searchQuery, addNotification, addOrder } = useApp()
  const [step, setStep] = useState<"search" | "results" | "booking" | "myBookings">("search")
  const [fromCity, setFromCity] = useState("Addis Ababa")
  const [toCity, setToCity] = useState("")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState(1)
  const [selectedTrip, setSelectedTrip] = useState<typeof trips[0] | null>(null)
  const [selectedSeats, setSelectedSeats] = useState<number[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])

  const handleBookingComplete = (trip: typeof trips[0], seats: number[], totalPrice: number, bookingRef: string) => {
    const newBooking: Booking = {
      id: bookingRef,
      trip,
      seats,
      date,
      totalPrice,
      status: "confirmed",
      bookedAt: new Date(),
    }
    setBookings(prev => [newBooking, ...prev])
    
    addOrder({
      items: [{
        id: `transport-${bookingRef}`,
        name: `${trip.operator}: ${trip.from} → ${trip.to}`,
        price: totalPrice,
        quantity: 1,
        module: "transport",
      }],
      total: totalPrice,
      status: "pending",
      customerName: "User",
      customerPhone: "",
      paymentMethod: "Bank Transfer",
      transactionRef: bookingRef,
      module: "transport",
    })
    
    addNotification({
      title: "Booking Confirmed!",
      message: `Your trip from ${trip.from} to ${trip.to} has been booked. Reference: ${bookingRef}`,
      type: "success",
    })
  }

  // Filter routes based on search
  const filteredRoutes = popularRoutes.filter(route => 
    !searchQuery || 
    route.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
    route.to.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredTrips = trips.filter(trip =>
    !searchQuery ||
    trip.operator.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trip.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trip.to.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSearch = () => {
    if (toCity && date) {
      setStep("results")
    }
  }

  const handleSelectTrip = (trip: typeof trips[0]) => {
    setSelectedTrip(trip)
    setStep("booking")
  }

  const handleQuickRoute = (route: typeof popularRoutes[0]) => {
    setFromCity(route.from)
    setToCity(route.to)
  }

  if (step === "myBookings") {
    return (
      <MyBookingsView 
        bookings={bookings}
        onBack={() => setStep("search")}
        onCancelBooking={(id) => {
          setBookings(prev => prev.map(b => b.id === id ? { ...b, status: "cancelled" as const } : b))
          addNotification({
            title: "Booking Cancelled",
            message: "Your booking has been cancelled. Refund will be processed within 3-5 business days.",
            type: "info",
          })
        }}
      />
    )
  }

  if (step === "booking" && selectedTrip) {
    return (
      <BookingView 
        trip={selectedTrip}
        passengers={passengers}
        date={date}
        selectedSeats={selectedSeats}
        setSelectedSeats={setSelectedSeats}
        onBack={() => setStep("results")}
        onComplete={handleBookingComplete}
      />
    )
  }

  if (step === "results") {
    return (
      <ResultsView 
        fromCity={fromCity}
        toCity={toCity}
        date={date}
        passengers={passengers}
        onSelectTrip={handleSelectTrip}
        onBack={() => setStep("search")}
      />
    )
  }

  return (
    <div className="pb-24">
      {/* Search Form */}
      <div className="px-4 py-4">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">From</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-transport" />
                <Input 
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="pl-10"
                  placeholder="Departure city"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-8 h-8 rounded-full bg-transport/10 flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-transport rotate-90" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">To</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-transport" />
                <Input 
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  className="pl-10"
                  placeholder="Destination city"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Passengers</Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    type="number"
                    min={1}
                    max={10}
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            <Button 
              className="w-full bg-transport text-transport-foreground hover:bg-transport/90"
              size="lg"
              onClick={handleSearch}
            >
              Search Trips
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Popular Routes */}
      <div className="px-4 mt-4">
        <h2 className="text-lg font-semibold mb-3">Popular Routes</h2>
        <div className="space-y-2">
          {filteredRoutes.map((route, i) => (
            <Card 
              key={i}
              className="border-0 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleQuickRoute(route)}
            >
              <CardContent className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-transport/10 flex items-center justify-center">
                    <Bus className="w-5 h-5 text-transport" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{route.from}</span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{route.to}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{route.duration}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-transport">From {route.price} ETB</p>
                  <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="px-4 mt-6">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-semibold">My Bookings</h2>
          {bookings.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setStep("myBookings")}>
              View All
            </Button>
          )}
        </div>
        {bookings.length === 0 ? (
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center text-muted-foreground">
              <Bus className="w-12 h-12 mx-auto opacity-50" />
              <p className="mt-2">No bookings yet</p>
              <p className="text-sm">Your booking history will appear here</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {bookings.slice(0, 3).map((booking) => (
              <Card key={booking.id} className="border-0 shadow-sm">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        booking.status === "confirmed" ? "bg-transport/10 text-transport" : 
                        booking.status === "completed" ? "bg-green-500/10 text-green-500" : 
                        "bg-red-500/10 text-red-500"
                      )}>
                        <Bus className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{booking.trip.from}</span>
                          <ArrowRight className="w-3 h-3 text-muted-foreground" />
                          <span className="font-medium text-sm">{booking.trip.to}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {booking.date} • {booking.trip.departure}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={cn(
                        "text-xs",
                        booking.status === "confirmed" ? "bg-transport/10 text-transport border-transport/30" :
                        booking.status === "completed" ? "bg-green-500/10 text-green-500 border-green-500/30" :
                        "bg-red-500/10 text-red-500 border-red-500/30"
                      )}>
                        {booking.status}
                      </Badge>
                      <p className="text-xs font-mono text-muted-foreground mt-1">{booking.id}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ResultsView({ 
  fromCity, 
  toCity, 
  date, 
  passengers,
  onSelectTrip,
  onBack 
}: { 
  fromCity: string
  toCity: string
  date: string
  passengers: number
  onSelectTrip: (trip: typeof trips[0]) => void
  onBack: () => void
}) {
  const [vehicleFilter, setVehicleFilter] = useState<"all" | "bus" | "minibus" | "car">("all")

  const filteredTrips = vehicleFilter === "all" 
    ? trips 
    : trips.filter(t => t.vehicleType === vehicleFilter)

  const VehicleIcon = ({ type }: { type: string }) => {
    switch (type) {
      case "bus": return <Bus className="w-5 h-5" />
      case "minibus": return <Bus className="w-5 h-5" />
      case "car": return <Car className="w-5 h-5" />
      default: return <Bus className="w-5 h-5" />
    }
  }

  return (
    <div className="pb-24">
      {/* Route Header */}
      <div className="bg-transport px-4 py-4">
        <Button variant="ghost" size="sm" className="text-transport-foreground mb-2" onClick={onBack}>
          ← Back to search
        </Button>
        <div className="flex items-center gap-2 text-transport-foreground">
          <span className="font-semibold">{fromCity}</span>
          <ArrowRight className="w-4 h-4" />
          <span className="font-semibold">{toCity}</span>
        </div>
        <p className="text-transport-foreground/80 text-sm mt-1">
          {new Date(date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} • {passengers} passenger{passengers > 1 ? "s" : ""}
        </p>
      </div>

      {/* Vehicle Filter */}
      <div className="px-4 py-3 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2">
          {(["all", "bus", "minibus", "car"] as const).map((type) => (
            <Button
              key={type}
              variant={vehicleFilter === type ? "default" : "outline"}
              size="sm"
              onClick={() => setVehicleFilter(type)}
              className={cn(
                "rounded-full capitalize",
                vehicleFilter === type && "bg-transport text-transport-foreground hover:bg-transport/90"
              )}
            >
              {type === "all" ? "All Vehicles" : type}
            </Button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="px-4 space-y-3">
        <p className="text-sm text-muted-foreground">{filteredTrips.length} trips available</p>
        {filteredTrips.map((trip) => (
          <Card 
            key={trip.id}
            className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onSelectTrip(trip)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center",
                    "bg-transport/10 text-transport"
                  )}>
                    <VehicleIcon type={trip.vehicleType} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{trip.operator}</h3>
                    <Badge variant="secondary" className="mt-1 text-xs capitalize">
                      {trip.vehicleType}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-transport">{trip.price} ETB</p>
                  <p className="text-xs text-muted-foreground">per seat</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="text-center">
                  <p className="text-lg font-semibold">{trip.departure}</p>
                  <p className="text-sm text-muted-foreground">{fromCity}</p>
                </div>
                <div className="flex-1 px-4">
                  <div className="relative">
                    <div className="border-t border-dashed border-muted-foreground" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2">
                      <span className="text-xs text-muted-foreground">{trip.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold">{trip.arrival}</p>
                  <p className="text-sm text-muted-foreground">{toCity}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{trip.seats} seats left</span>
                </div>
                <div className="flex gap-1">
                  {trip.amenities.slice(0, 3).map((amenity, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                  {trip.amenities.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{trip.amenities.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function BookingView({ 
  trip,
  passengers,
  date,
  selectedSeats,
  setSelectedSeats,
  onBack,
  onComplete,
}: { 
  trip: typeof trips[0]
  passengers: number
  date: string
  selectedSeats: number[]
  setSelectedSeats: (seats: number[]) => void
  onBack: () => void
  onComplete: (trip: typeof trips[0], seats: number[], totalPrice: number, bookingRef: string) => void
}) {
  const [step, setStep] = useState<"seats" | "payment" | "confirmation">("seats")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [transactionRef, setTransactionRef] = useState("")
  const [bookingRef, setBookingRef] = useState("")
  const totalSeats = 40
  const bookedSeats = [1, 5, 8, 12, 15, 20, 25, 30, 35]

  const bankAccounts = [
    { bank: "Commercial Bank of Ethiopia (CBE)", account: "1000456789123", name: "SuperApp Transport" },
    { bank: "Awash Bank", account: "01234567891234", name: "SuperApp Transport" },
    { bank: "Telebirr", account: "0911234567", name: "SuperApp" },
  ]

  const toggleSeat = (seat: number) => {
    if (bookedSeats.includes(seat)) return
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat))
    } else if (selectedSeats.length < passengers) {
      setSelectedSeats([...selectedSeats, seat])
    }
  }

  const totalPrice = trip.price * selectedSeats.length

  const handleProceedToPayment = () => {
    if (selectedSeats.length === passengers) {
      setStep("payment")
    }
  }

  const handleConfirmPayment = () => {
    if (transactionRef.trim()) {
      const ref = `TRN-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
      setBookingRef(ref)
      onComplete(trip, selectedSeats, totalPrice, ref)
      setStep("confirmation")
    }
  }

  // Payment Step
  if (step === "payment") {
    return (
      <div className="pb-24">
        <div className="bg-transport px-4 py-4">
          <Button variant="ghost" size="sm" className="text-transport-foreground mb-2" onClick={() => setStep("seats")}>
            ← Back to seats
          </Button>
          <h1 className="text-xl font-bold text-transport-foreground">Payment</h1>
          <p className="text-transport-foreground/80 text-sm">Complete your booking</p>
        </div>

        <div className="px-4 py-4 space-y-4">
          {/* Booking Summary */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Route</span>
                <span>{trip.from} → {trip.to}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date</span>
                <span>{date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Departure</span>
                <span>{trip.departure}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Seats</span>
                <span>{selectedSeats.join(", ")}</span>
              </div>
              <div className="flex justify-between font-bold pt-2 border-t">
                <span>Total Amount</span>
                <span className="text-transport">{totalPrice} ETB</span>
              </div>
            </CardContent>
          </Card>

          {/* Bank Account Details */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Transfer Payment To</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {bankAccounts.map((bank, i) => (
                <div 
                  key={i}
                  className={cn(
                    "p-3 rounded-lg border cursor-pointer transition-all",
                    paymentMethod === bank.bank ? "border-transport bg-transport/5" : "border-border hover:border-transport/50"
                  )}
                  onClick={() => setPaymentMethod(bank.bank)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{bank.bank}</p>
                      <p className="text-xs text-muted-foreground">Account: {bank.account}</p>
                      <p className="text-xs text-muted-foreground">Name: {bank.name}</p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        navigator.clipboard.writeText(bank.account)
                      }}
                    >
                      Copy
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Transaction Reference */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Enter Transaction Reference</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                After making the transfer, enter your transaction reference number below.
              </p>
              <Input 
                placeholder="Enter transaction reference"
                value={transactionRef}
                onChange={(e) => setTransactionRef(e.target.value)}
              />
            </CardContent>
          </Card>
        </div>

        {/* Fixed Bottom Action */}
        <div className="fixed bottom-16 left-0 right-0 bg-card border-t p-4">
          <Button 
            className="w-full bg-transport text-transport-foreground hover:bg-transport/90" 
            size="lg"
            disabled={!paymentMethod || !transactionRef.trim()}
            onClick={handleConfirmPayment}
          >
            <CreditCard className="w-5 h-5 mr-2" />
            Confirm Payment
          </Button>
      </div>
    </div>
  )
}

// My Bookings View
function MyBookingsView({ 
  bookings, 
  onBack, 
  onCancelBooking 
}: { 
  bookings: Booking[]
  onBack: () => void
  onCancelBooking: (id: string) => void
}) {
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)

  if (selectedBooking) {
    return (
      <div className="pb-24">
        <div className="bg-transport px-4 py-4">
          <Button variant="ghost" size="sm" className="text-transport-foreground mb-2" onClick={() => setSelectedBooking(null)}>
            ← Back to bookings
          </Button>
          <h1 className="text-xl font-bold text-transport-foreground">Booking Details</h1>
        </div>

        <div className="px-4 py-4">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">{selectedBooking.trip.operator}</h2>
                <Badge className={cn(
                  "text-sm",
                  selectedBooking.status === "confirmed" ? "bg-transport/10 text-transport border-transport/30" :
                  selectedBooking.status === "completed" ? "bg-green-500/10 text-green-500 border-green-500/30" :
                  "bg-red-500/10 text-red-500 border-red-500/30"
                )}>
                  {selectedBooking.status}
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Booking Reference</span>
                  <span className="font-mono font-bold">{selectedBooking.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Route</span>
                  <span>{selectedBooking.trip.from} → {selectedBooking.trip.to}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Travel Date</span>
                  <span>{selectedBooking.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Departure Time</span>
                  <span>{selectedBooking.trip.departure}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Arrival Time</span>
                  <span>{selectedBooking.trip.arrival}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Seats</span>
                  <span>{selectedBooking.seats.join(", ")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Booked On</span>
                  <span>{new Date(selectedBooking.bookedAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between font-bold pt-3 border-t">
                  <span>Total Amount</span>
                  <span className="text-transport">{selectedBooking.totalPrice} ETB</span>
                </div>
              </div>

              {selectedBooking.status === "confirmed" && (
                <div className="flex gap-3 mt-6">
                  <Button 
                    variant="outline" 
                    className="flex-1 border-red-500/50 text-red-500 hover:bg-red-500/10"
                    onClick={() => {
                      onCancelBooking(selectedBooking.id)
                      setSelectedBooking(null)
                    }}
                  >
                    Cancel Booking
                  </Button>
                  <Button className="flex-1 bg-transport text-transport-foreground hover:bg-transport/90">
                    Download Ticket
                  </Button>
                </div>
              )}

              {selectedBooking.status === "cancelled" && (
                <div className="mt-6 p-3 bg-red-500/5 border border-red-500/20 rounded-lg">
                  <p className="text-sm text-red-500 text-center">
                    This booking has been cancelled. Refund will be processed within 3-5 business days.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-24">
      <div className="bg-transport px-4 py-4">
        <Button variant="ghost" size="sm" className="text-transport-foreground mb-2" onClick={onBack}>
          ← Back to search
        </Button>
        <h1 className="text-xl font-bold text-transport-foreground">My Bookings</h1>
        <p className="text-transport-foreground/80 text-sm">{bookings.length} booking{bookings.length !== 1 ? "s" : ""}</p>
      </div>

      <div className="px-4 py-4 space-y-3">
        {bookings.length === 0 ? (
          <Card className="border-0 shadow-sm">
            <CardContent className="p-8 text-center text-muted-foreground">
              <Bus className="w-16 h-16 mx-auto opacity-50" />
              <p className="mt-4 font-medium">No bookings yet</p>
              <p className="text-sm mt-1">Your booking history will appear here</p>
              <Button className="mt-4 bg-transport text-transport-foreground hover:bg-transport/90" onClick={onBack}>
                Book a Trip
              </Button>
            </CardContent>
          </Card>
        ) : (
          bookings.map((booking) => (
            <Card 
              key={booking.id} 
              className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedBooking(booking)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      booking.status === "confirmed" ? "bg-transport/10 text-transport" : 
                      booking.status === "completed" ? "bg-green-500/10 text-green-500" : 
                      "bg-red-500/10 text-red-500"
                    )}>
                      <Bus className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{booking.trip.operator}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{booking.trip.from}</span>
                        <ArrowRight className="w-3 h-3" />
                        <span>{booking.trip.to}</span>
                      </div>
                    </div>
                  </div>
                  <Badge className={cn(
                    "text-xs",
                    booking.status === "confirmed" ? "bg-transport/10 text-transport border-transport/30" :
                    booking.status === "completed" ? "bg-green-500/10 text-green-500 border-green-500/30" :
                    "bg-red-500/10 text-red-500 border-red-500/30"
                  )}>
                    {booking.status}
                  </Badge>
                </div>

                <div className="mt-3 flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{booking.trip.departure}</span>
                    </div>
                  </div>
                  <span className="font-bold text-transport">{booking.totalPrice} ETB</span>
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-foreground">{booking.id}</span>
                  <span className="text-xs text-muted-foreground">Seats: {booking.seats.join(", ")}</span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

  // Confirmation Step
  if (step === "confirmation") {
    return (
      <div className="pb-24 px-4">
        <Card className="mt-8 border-0 shadow-lg">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-transport/10 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-transport" />
            </div>
            <h2 className="text-xl font-bold mt-4">Booking Confirmed!</h2>
            <p className="text-muted-foreground mt-2">Your tickets have been booked successfully</p>
            
            <div className="mt-6 p-4 bg-muted rounded-lg text-left">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Operator</span>
                  <span className="font-medium">{trip.operator}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Route</span>
                  <span className="font-medium">{trip.from} → {trip.to}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-medium">{date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Departure</span>
                  <span className="font-medium">{trip.departure}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Seats</span>
                  <span className="font-medium">{selectedSeats.join(", ")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Method</span>
                  <span className="font-medium">{paymentMethod}</span>
                </div>
                <div className="flex justify-between font-bold pt-2 border-t">
                  <span>Total Paid</span>
                  <span className="text-transport">{totalPrice} ETB</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              Booking reference: <span className="font-mono font-bold">{bookingRef}</span>
            </p>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={onBack}>
                Book Another
              </Button>
              <Button className="flex-1 bg-transport text-transport-foreground hover:bg-transport/90">
                Download Ticket
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="pb-24">
      <div className="bg-transport px-4 py-4">
        <Button variant="ghost" size="sm" className="text-transport-foreground mb-2" onClick={onBack}>
          ← Back to results
        </Button>
        <h1 className="text-xl font-bold text-transport-foreground">{trip.operator}</h1>
        <p className="text-transport-foreground/80 text-sm">{trip.from} → {trip.to} • {trip.departure}</p>
      </div>

      {/* Seat Selection */}
      <div className="px-4 py-4">
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Select Your Seats</CardTitle>
            <p className="text-sm text-muted-foreground">Select {passengers} seat{passengers > 1 ? "s" : ""}</p>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center gap-4 mb-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-muted border" />
                <span>Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-transport" />
                <span>Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-muted-foreground/30" />
                <span>Booked</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
              {Array.from({ length: totalSeats }, (_, i) => i + 1).map((seat) => (
                <button
                  key={seat}
                  onClick={() => toggleSeat(seat)}
                  disabled={bookedSeats.includes(seat)}
                  className={cn(
                    "w-10 h-10 rounded text-sm font-medium transition-all",
                    bookedSeats.includes(seat) && "bg-muted-foreground/30 cursor-not-allowed",
                    selectedSeats.includes(seat) && "bg-transport text-transport-foreground",
                    !bookedSeats.includes(seat) && !selectedSeats.includes(seat) && "bg-muted border hover:border-transport"
                  )}
                >
                  {seat}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Trip Summary */}
        <Card className="mt-4 border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Trip Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Route</span>
              <span>{trip.from} → {trip.to}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Time</span>
              <span>{trip.departure} - {trip.arrival}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Selected Seats</span>
              <span>{selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Price per seat</span>
              <span>{trip.price} ETB</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-3 border-t">
              <span>Total</span>
              <span className="text-transport">{totalPrice} ETB</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-16 left-0 right-0 bg-card border-t p-4">
        <Button 
          className="w-full bg-transport text-transport-foreground hover:bg-transport/90" 
          size="lg"
          disabled={selectedSeats.length !== passengers}
          onClick={handleProceedToPayment}
        >
          <CreditCard className="w-5 h-5 mr-2" />
          Proceed to Payment - {totalPrice} ETB
        </Button>
      </div>
    </div>
  )
}
