"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import {
  Building2,
  User,
  Pill,
  MapPin,
  Clock,
  Phone,
  Star,
  Calendar,
  ChevronRight,
  Search,
  Heart,
  Stethoscope,
  Baby,
  Brain,
  Eye,
  Bone,
  Activity,
  CheckCircle,
} from "lucide-react"

const hospitals = [
  {
    id: "h1",
    name: "Black Lion Hospital",
    type: "General Hospital",
    image: "/placeholder.svg?height=100&width=200",
    rating: 4.5,
    reviews: 456,
    location: "Sidist Kilo, Addis Ababa",
    distance: "2.5 km",
    openHours: "24 Hours",
    emergency: true,
    services: ["Emergency", "Surgery", "Pediatrics", "Cardiology", "Neurology"],
    phone: "+251 11 155 1211",
  },
  {
    id: "h2",
    name: "St. Paul Hospital",
    type: "Teaching Hospital",
    image: "/placeholder.svg?height=100&width=200",
    rating: 4.3,
    reviews: 312,
    location: "Gulele, Addis Ababa",
    distance: "4.0 km",
    openHours: "24 Hours",
    emergency: true,
    services: ["Emergency", "Orthopedics", "Oncology", "Radiology"],
    phone: "+251 11 127 8699",
  },
  {
    id: "h3",
    name: "Bethzatha Hospital",
    type: "Private Hospital",
    image: "/placeholder.svg?height=100&width=200",
    rating: 4.7,
    reviews: 189,
    location: "Bole, Addis Ababa",
    distance: "1.5 km",
    openHours: "24 Hours",
    emergency: true,
    services: ["General", "Maternity", "Laboratory", "Pharmacy"],
    phone: "+251 11 661 8181",
  },
]

const specializations = [
  { id: "general", name: "General", icon: Stethoscope },
  { id: "cardiology", name: "Heart", icon: Heart },
  { id: "pediatrics", name: "Child", icon: Baby },
  { id: "neurology", name: "Brain", icon: Brain },
  { id: "ophthalmology", name: "Eye", icon: Eye },
  { id: "orthopedics", name: "Bone", icon: Bone },
]

const doctors = [
  {
    id: "d1",
    name: "Dr. Alemayehu Bekele",
    specialization: "Cardiologist",
    hospital: "Black Lion Hospital",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.9,
    reviews: 234,
    experience: "15 years",
    fee: 500,
    available: true,
    nextSlot: "Today, 3:00 PM",
  },
  {
    id: "d2",
    name: "Dr. Sara Mekonnen",
    specialization: "Pediatrician",
    hospital: "Bethzatha Hospital",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.8,
    reviews: 189,
    experience: "10 years",
    fee: 450,
    available: true,
    nextSlot: "Today, 4:30 PM",
  },
  {
    id: "d3",
    name: "Dr. Yohannes Tadesse",
    specialization: "Neurologist",
    hospital: "St. Paul Hospital",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.7,
    reviews: 156,
    experience: "12 years",
    fee: 600,
    available: false,
    nextSlot: "Tomorrow, 10:00 AM",
  },
]

const medicines = [
  { id: "m1", name: "Paracetamol 500mg", type: "Pain Relief", price: 25, stock: true, pharmacy: "Kenema Pharmacy" },
  { id: "m2", name: "Amoxicillin 250mg", type: "Antibiotic", price: 85, stock: true, pharmacy: "Zewditu Pharmacy", prescription: true },
  { id: "m3", name: "Omeprazole 20mg", type: "Antacid", price: 45, stock: true, pharmacy: "Gishen Pharmacy" },
  { id: "m4", name: "Metformin 500mg", type: "Diabetes", price: 120, stock: true, pharmacy: "Kenema Pharmacy", prescription: true },
  { id: "m5", name: "Vitamin C 1000mg", type: "Supplement", price: 35, stock: true, pharmacy: "Zewditu Pharmacy" },
]

export function HealthModule() {
  const { searchQuery, addNotification, addToCart, setIsCheckoutOpen } = useApp()
  const [activeTab, setActiveTab] = useState("hospitals")
  const [selectedHospital, setSelectedHospital] = useState<typeof hospitals[0] | null>(null)
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null)
  const [medicineSearch, setMedicineSearch] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [appointmentConfirmed, setAppointmentConfirmed] = useState(false)

  const handleBookAppointment = () => {
    if (selectedDoctor && selectedTime) {
      addNotification({
        title: "Appointment Booked!",
        message: `Your appointment with ${selectedDoctor.name} at ${selectedTime} has been confirmed.`,
        type: "success",
      })
      setAppointmentConfirmed(true)
    }
  }

  const handleAddMedicineToCart = (medicine: typeof medicines[0]) => {
    addToCart({
      id: `med-${medicine.id}`,
      name: medicine.name,
      price: medicine.price,
      image: medicine.image,
      module: "health",
    })
    addNotification({
      title: "Added to Cart",
      message: `${medicine.name} has been added to your cart.`,
      type: "success",
    })
  }

  const handleOrderMedicine = (medicine: typeof medicines[0]) => {
    addToCart({
      id: `med-${medicine.id}`,
      name: medicine.name,
      price: medicine.price,
      image: medicine.image,
      module: "health",
    })
    setIsCheckoutOpen(true)
  }

  const filteredHospitals = hospitals.filter(h =>
    !searchQuery ||
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredDoctors = doctors.filter(d =>
    !searchQuery ||
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.hospital.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredMedicines = medicines.filter(m => {
    const matchesLocal = m.name.toLowerCase().includes(medicineSearch.toLowerCase()) ||
      m.type.toLowerCase().includes(medicineSearch.toLowerCase())
    const matchesGlobal = !searchQuery ||
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.type.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesLocal && matchesGlobal
  })

  return (
    <div className="pb-24">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full px-4 py-2 bg-transparent justify-start gap-2 overflow-x-auto">
          <TabsTrigger value="hospitals" className="rounded-full data-[state=active]:bg-health data-[state=active]:text-health-foreground">
            <Building2 className="w-4 h-4 mr-2" />
            Hospitals
          </TabsTrigger>
          <TabsTrigger value="doctors" className="rounded-full data-[state=active]:bg-health data-[state=active]:text-health-foreground">
            <User className="w-4 h-4 mr-2" />
            Doctors
          </TabsTrigger>
          <TabsTrigger value="medicine" className="rounded-full data-[state=active]:bg-health data-[state=active]:text-health-foreground">
            <Pill className="w-4 h-4 mr-2" />
            Medicine
          </TabsTrigger>
        </TabsList>

        {/* Hospitals Tab */}
        <TabsContent value="hospitals" className="px-4 mt-2">
          {/* Emergency Banner */}
          <Card className="border-0 bg-health/10 mb-4">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-health">Emergency?</h3>
                <p className="text-sm text-muted-foreground">Call emergency services immediately</p>
              </div>
              <Button className="bg-health text-health-foreground hover:bg-health/90">
                <Phone className="w-4 h-4 mr-2" />
                Call 911
              </Button>
            </CardContent>
          </Card>

          <h2 className="text-lg font-semibold mb-3">Nearby Hospitals</h2>
          <div className="space-y-3">
            {filteredHospitals.map((hospital) => (
              <Card 
                key={hospital.id}
                className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setSelectedHospital(hospital)}
              >
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <div className="w-20 h-20 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                      <img 
                        src={hospital.image} 
                        alt={hospital.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{hospital.name}</h3>
                          <p className="text-sm text-muted-foreground">{hospital.type}</p>
                        </div>
                        {hospital.emergency && (
                          <Badge className="bg-health text-health-foreground text-xs">24/7</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span>{hospital.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span>{hospital.distance}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {hospital.services.slice(0, 3).map((service, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                        {hospital.services.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{hospital.services.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Doctors Tab */}
        <TabsContent value="doctors" className="px-4 mt-2">
          {/* Specializations */}
          <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide">
            {specializations.map((spec) => (
              <button
                key={spec.id}
                className="flex flex-col items-center gap-1 min-w-[60px]"
              >
                <div className="w-12 h-12 rounded-full bg-health/10 flex items-center justify-center">
                  <spec.icon className="w-5 h-5 text-health" />
                </div>
                <span className="text-xs">{spec.name}</span>
              </button>
            ))}
          </div>

          <h2 className="text-lg font-semibold mb-3 mt-4">Available Doctors</h2>
          <div className="space-y-3">
            {filteredDoctors.map((doctor) => (
              <Card 
                key={doctor.id}
                className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setSelectedDoctor(doctor)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-14 h-14">
                      <AvatarImage src={doctor.avatar} />
                      <AvatarFallback>{doctor.name.split(" ").slice(1).map(n => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{doctor.name}</h3>
                          <p className="text-sm text-health">{doctor.specialization}</p>
                          <p className="text-xs text-muted-foreground">{doctor.hospital}</p>
                        </div>
                        <Badge className={cn(
                          "text-xs",
                          doctor.available 
                            ? "bg-green-100 text-green-700" 
                            : "bg-gray-100 text-gray-600"
                        )}>
                          {doctor.available ? "Available" : "Busy"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 mt-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span>{doctor.rating}</span>
                        </div>
                        <span className="text-muted-foreground">{doctor.experience}</span>
                        <span className="font-semibold text-health">{doctor.fee} ETB</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>Next: {doctor.nextSlot}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Medicine Tab */}
        <TabsContent value="medicine" className="px-4 mt-2">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search medicines..."
              value={medicineSearch}
              onChange={(e) => setMedicineSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="space-y-3">
            {filteredMedicines.map((medicine) => (
              <Card key={medicine.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{medicine.name}</h3>
                        {medicine.prescription && (
                          <Badge variant="outline" className="text-xs border-health text-health">Rx</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{medicine.type}</p>
                      <p className="text-xs text-muted-foreground mt-1">{medicine.pharmacy}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-health">{medicine.price} ETB</p>
                      <Badge className={cn(
                        "mt-1 text-xs",
                        medicine.stock 
                          ? "bg-green-100 text-green-700" 
                          : "bg-red-100 text-red-700"
                      )}>
                        {medicine.stock ? "In Stock" : "Out of Stock"}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      disabled={!medicine.stock}
                      onClick={() => handleAddMedicineToCart(medicine)}
                    >
                      Add to Cart
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-health text-health-foreground hover:bg-health/90"
                      disabled={!medicine.stock}
                      onClick={() => handleOrderMedicine(medicine)}
                    >
                      Order Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Prescription Upload */}
          <Card className="mt-6 border-0 bg-health/5">
            <CardContent className="p-4">
              <h3 className="font-semibold">Have a prescription?</h3>
              <p className="text-sm text-muted-foreground mt-1">Upload your prescription and we&apos;ll prepare your medicines</p>
              <Button className="mt-3 bg-health text-health-foreground hover:bg-health/90">
                Upload Prescription
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Hospital Detail Sheet */}
      {selectedHospital && (
        <div className="fixed inset-0 bg-background z-50 overflow-y-auto">
          <div className="p-4">
            <Button variant="ghost" onClick={() => setSelectedHospital(null)} className="mb-4">
              ← Back
            </Button>
            <div className="w-full h-40 rounded-lg bg-muted overflow-hidden">
              <img 
                src={selectedHospital.image} 
                alt={selectedHospital.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-xl font-bold mt-4">{selectedHospital.name}</h1>
            <p className="text-muted-foreground">{selectedHospital.type}</p>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-3 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-health" />
                  <div>
                    <p className="text-sm font-medium">{selectedHospital.distance}</p>
                    <p className="text-xs text-muted-foreground">Distance</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-sm">
                <CardContent className="p-3 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-health" />
                  <div>
                    <p className="text-sm font-medium">{selectedHospital.openHours}</p>
                    <p className="text-xs text-muted-foreground">Open</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-4 border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {selectedHospital.services.map((service, i) => (
                    <Badge key={i} variant="secondary">{service}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-4 border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <span>{selectedHospital.location}</span>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1">
                <Phone className="w-4 h-4 mr-2" />
                Call
              </Button>
              <Button className="flex-1 bg-health text-health-foreground hover:bg-health/90">
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Doctor Detail Sheet */}
      {selectedDoctor && (
        <div className="fixed inset-0 bg-background z-50 overflow-y-auto">
          <div className="p-4 pb-32">
            <Button variant="ghost" onClick={() => setSelectedDoctor(null)} className="mb-4">
              ← Back
            </Button>
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src={selectedDoctor.avatar} />
                <AvatarFallback>{selectedDoctor.name.split(" ").slice(1).map(n => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-bold">{selectedDoctor.name}</h1>
                <p className="text-health">{selectedDoctor.specialization}</p>
                <p className="text-sm text-muted-foreground">{selectedDoctor.hospital}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-6">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-3 text-center">
                  <p className="text-xl font-bold text-health">{selectedDoctor.rating}</p>
                  <p className="text-xs text-muted-foreground">Rating</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-sm">
                <CardContent className="p-3 text-center">
                  <p className="text-xl font-bold text-health">{selectedDoctor.reviews}</p>
                  <p className="text-xs text-muted-foreground">Reviews</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-sm">
                <CardContent className="p-3 text-center">
                  <p className="text-xl font-bold text-health">{selectedDoctor.experience}</p>
                  <p className="text-xs text-muted-foreground">Experience</p>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-4 border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Consultation Fee</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-health">{selectedDoctor.fee} ETB</p>
              </CardContent>
            </Card>

            <Card className="mt-4 border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Next Available Slot</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{selectedDoctor.nextSlot}</p>
              </CardContent>
            </Card>

            <Card className="mt-4 border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Select Appointment Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  {["10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"].map((time) => (
                    <Button 
                      key={time} 
                      variant={selectedTime === time ? "default" : "outline"} 
                      size="sm"
                      onClick={() => setSelectedTime(time)}
                      className={selectedTime === time ? "bg-health text-health-foreground" : ""}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {appointmentConfirmed && (
              <Card className="mt-4 border-0 shadow-lg bg-health/5">
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-12 h-12 text-health mx-auto mb-2" />
                  <h3 className="font-bold text-lg">Appointment Confirmed!</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your appointment with {selectedDoctor.name} at {selectedTime} has been booked.
                  </p>
                  <p className="text-sm font-mono mt-2">
                    Ref: APT-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Fixed Bottom Action */}
          <div className="fixed bottom-0 left-0 right-0 bg-card border-t p-4">
            <Button 
              className="w-full bg-health text-health-foreground hover:bg-health/90" 
              size="lg"
              disabled={!selectedTime || appointmentConfirmed}
              onClick={handleBookAppointment}
            >
              <Calendar className="w-5 h-5 mr-2" />
              {appointmentConfirmed ? "Appointment Booked" : `Book Appointment - ${selectedDoctor.fee} ETB`}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
