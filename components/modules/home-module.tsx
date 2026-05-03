"use client"

import { useApp, Module } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  UtensilsCrossed,
  ShoppingBag,
  Bus,
  Briefcase,
  Wrench,
  Heart,
  GraduationCap,
  ArrowRight,
  Clock,
  MapPin,
  Star,
  Sparkles,
  Zap,
  ChevronRight,
  Shield,
  Truck,
  Headphones,
  TrendingUp,
  Users,
  CheckCircle2,
} from "lucide-react"

const services: { id: Module; label: string; description: string; icon: React.ElementType; color: string; bgColor: string }[] = [
  { id: "food", label: "Food", description: "Order meals", icon: UtensilsCrossed, color: "text-orange-400", bgColor: "bg-orange-500/10 hover:bg-orange-500/20 border-orange-500/20" },
  { id: "market", label: "Shop", description: "Buy products", icon: ShoppingBag, color: "text-violet-400", bgColor: "bg-violet-500/10 hover:bg-violet-500/20 border-violet-500/20" },
  { id: "transport", label: "Travel", description: "Book trips", icon: Bus, color: "text-sky-400", bgColor: "bg-sky-500/10 hover:bg-sky-500/20 border-sky-500/20" },
  { id: "jobs", label: "Jobs", description: "Find work", icon: Briefcase, color: "text-emerald-400", bgColor: "bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/20" },
  { id: "services", label: "Services", description: "Hire pros", icon: Wrench, color: "text-amber-400", bgColor: "bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/20" },
  { id: "health", label: "Health", description: "See doctors", icon: Heart, color: "text-rose-400", bgColor: "bg-rose-500/10 hover:bg-rose-500/20 border-rose-500/20" },
  { id: "education", label: "Learn", description: "Take courses", icon: GraduationCap, color: "text-indigo-400", bgColor: "bg-indigo-500/10 hover:bg-indigo-500/20 border-indigo-500/20" },
]

const stats = [
  { label: "Active Users", value: "2M+", icon: Users },
  { label: "Orders Delivered", value: "10M+", icon: Truck },
  { label: "5-Star Reviews", value: "500K+", icon: Star },
  { label: "Cities Covered", value: "25+", icon: MapPin },
]

const features = [
  { icon: Truck, label: "Fast Delivery", description: "Average 30 min" },
  { icon: Shield, label: "Secure", description: "100% protected" },
  { icon: Headphones, label: "24/7 Support", description: "Always here" },
]

export function HomeModule() {
  const { setActiveModule, restaurants, products, searchQuery } = useApp()

  // Filter services based on search
  const filteredServices = services.filter(s =>
    !searchQuery ||
    s.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Filter restaurants based on search
  const filteredRestaurants = restaurants.filter(r =>
    !searchQuery ||
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Filter products based on search
  const filteredProducts = products.filter(p =>
    !searchQuery ||
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-10 pb-8">
      {/* Hero Section */}
      <section className="relative -mx-4 -mt-4 px-4 pt-8 pb-12 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-violet-500/5" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-violet-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10">
          <Badge className="mb-5 bg-primary/15 text-primary border-0 px-3 py-1.5">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Ethiopia&apos;s #1 Super App
          </Badge>
          
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.15] tracking-tight mb-5">
            All Your Daily
            <br />
            <span className="gradient-text">Services in One App</span>
          </h1>
          
          <p className="text-muted-foreground text-lg max-w-md mb-8 leading-relaxed">
            Order food, shop online, book travel, find jobs, and much more - all seamlessly connected.
          </p>
          
          <div className="flex flex-wrap gap-3">
            <Button 
              onClick={() => setActiveModule("food")} 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 h-12 px-6"
            >
              <Zap className="mr-2 h-4 w-4" />
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-border/60 hover:bg-accent h-12 px-6"
              onClick={() => setActiveModule("market")}
            >
              Explore Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Services</h2>
            <p className="text-sm text-muted-foreground mt-1">Everything you need</p>
          </div>
        </div>
        
        <div className="grid grid-cols-4 md:grid-cols-7 gap-3">
          {filteredServices.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveModule(service.id)}
              className={`group flex flex-col items-center gap-3 p-4 rounded-2xl border transition-all duration-200 ${service.bgColor}`}
            >
              <div className={`w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center ${service.color}`}>
                <service.icon className="h-6 w-6" />
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-sm">{service.label}</h3>
                <p className="text-[11px] text-muted-foreground hidden md:block mt-0.5">
                  {service.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div 
            key={stat.label} 
            className="flex items-center gap-4 p-4 rounded-2xl bg-card/50 border border-border/40"
          >
            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <stat.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Quick Actions - Two Featured Cards */}
      <section className="grid md:grid-cols-2 gap-4">
        <button
          onClick={() => setActiveModule("food")}
          className="group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300 bg-gradient-to-br from-orange-500/10 via-orange-500/5 to-transparent border border-orange-500/20 hover:border-orange-500/40"
        >
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl group-hover:bg-orange-500/30 transition-colors" />
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-4">
              <UtensilsCrossed className="h-7 w-7 text-orange-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Hungry?</h3>
            <p className="text-muted-foreground mb-4">Order from 500+ restaurants with fast delivery</p>
            <span className="inline-flex items-center font-semibold text-orange-400 group-hover:gap-2 transition-all">
              Order Now <ArrowRight className="h-4 w-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </button>
        
        <button
          onClick={() => setActiveModule("transport")}
          className="group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300 bg-gradient-to-br from-sky-500/10 via-sky-500/5 to-transparent border border-sky-500/20 hover:border-sky-500/40"
        >
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-sky-500/20 rounded-full blur-3xl group-hover:bg-sky-500/30 transition-colors" />
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-sky-500/20 flex items-center justify-center mb-4">
              <Bus className="h-7 w-7 text-sky-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Traveling?</h3>
            <p className="text-muted-foreground mb-4">Book inter-city trips to 25+ destinations</p>
            <span className="inline-flex items-center font-semibold text-sky-400 group-hover:gap-2 transition-all">
              Book Trip <ArrowRight className="h-4 w-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </button>
      </section>

      {/* Featured Restaurants */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Popular Restaurants</h2>
            <p className="text-sm text-muted-foreground mt-1">Top-rated places near you</p>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-muted-foreground hover:text-foreground" 
            onClick={() => setActiveModule("food")}
          >
            View All
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar -mx-4 px-4">
          {restaurants.filter(r => r.featured).slice(0, 6).map((restaurant) => (
            <Card 
              key={restaurant.id} 
              className="flex-shrink-0 w-72 overflow-hidden bg-card border-border/50 cursor-pointer card-hover group"
              onClick={() => setActiveModule("food")}
            >
              <div className="relative h-40 bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <UtensilsCrossed className="h-14 w-14 text-muted-foreground/30" />
                </div>
                {restaurant.featured && (
                  <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-semibold">
                    Featured
                  </Badge>
                )}
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-background/90 backdrop-blur-sm">
                  <span className="flex items-center gap-1 text-xs font-semibold">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {restaurant.rating}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-base mb-1.5 group-hover:text-primary transition-colors">{restaurant.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{restaurant.cuisine}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {restaurant.deliveryTime}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {restaurant.distance}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold">Trending Products</h2>
              <Badge variant="secondary" className="text-[10px] bg-primary/10 text-primary border-0">
                <TrendingUp className="h-3 w-3 mr-1" />
                Hot
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">Best deals today</p>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-muted-foreground hover:text-foreground" 
            onClick={() => setActiveModule("market")}
          >
            Shop Now
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(0, 4).map((product) => (
            <Card 
              key={product.id} 
              className="overflow-hidden bg-card border-border/50 cursor-pointer card-hover group"
              onClick={() => setActiveModule("market")}
            >
              <div className="relative aspect-square bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <ShoppingBag className="h-12 w-12 text-muted-foreground/30 group-hover:scale-110 transition-transform duration-300" />
                </div>
                {product.discount && (
                  <Badge className="absolute top-2.5 left-2.5 bg-rose-500 text-white text-[10px] font-bold">
                    -{product.discount}%
                  </Badge>
                )}
              </div>
              <div className="p-4">
                <p className="text-[11px] text-muted-foreground uppercase tracking-wide mb-1">{product.category}</p>
                <h3 className="font-medium text-sm mb-3 line-clamp-2 leading-snug group-hover:text-primary transition-colors">{product.name}</h3>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-lg font-bold text-primary">
                      {product.price.toLocaleString()}
                      <span className="text-xs font-normal text-muted-foreground ml-1">ETB</span>
                    </p>
                    {product.originalPrice && (
                      <p className="text-xs text-muted-foreground line-through">
                        {product.originalPrice.toLocaleString()} ETB
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-medium">{product.rating}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Trust Features */}
      <section className="grid md:grid-cols-3 gap-4">
        {features.map((feature) => (
          <div 
            key={feature.label} 
            className="flex items-center gap-4 p-5 rounded-2xl bg-card/50 border border-border/40"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <feature.icon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">{feature.label}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary/90 via-primary to-violet-600/90 p-8 md:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 text-center max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-white text-sm mb-5">
            <CheckCircle2 className="h-4 w-4" />
            Join 2 million+ users
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-balance">
            Ready to Simplify Your Life?
          </h2>
          <p className="text-white/80 mb-8 leading-relaxed">
            Download the app and get access to all services with exclusive offers and faster experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 h-12 px-6 font-semibold shadow-lg">
              Download App
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 h-12 px-6">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
