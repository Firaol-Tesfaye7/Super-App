"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import {
  Star,
  Clock,
  MapPin,
  Plus,
  Minus,
  ShoppingCart,
  ChevronLeft,
  Bike,
  Heart,
} from "lucide-react"

const categories = ["All", "Ethiopian", "Fast Food", "Pizza", "Burger", "Coffee", "Healthy"]

const restaurants = [
  { 
    id: "1", 
    name: "Habesha Traditional", 
    image: "/placeholder.svg?height=200&width=300", 
    rating: 4.8, 
    reviews: 234, 
    deliveryTime: "25-35 min",
    deliveryFee: 50,
    category: "Ethiopian",
    distance: "1.2 km",
    featured: true,
  },
  { 
    id: "2", 
    name: "Yod Abyssinia", 
    image: "/placeholder.svg?height=200&width=300", 
    rating: 4.6, 
    reviews: 189, 
    deliveryTime: "30-40 min",
    deliveryFee: 60,
    category: "Ethiopian",
    distance: "2.5 km",
  },
  { 
    id: "3", 
    name: "Burger House", 
    image: "/placeholder.svg?height=200&width=300", 
    rating: 4.4, 
    reviews: 156, 
    deliveryTime: "20-30 min",
    deliveryFee: 40,
    category: "Burger",
    distance: "0.8 km",
  },
  { 
    id: "4", 
    name: "Pizza Roma", 
    image: "/placeholder.svg?height=200&width=300", 
    rating: 4.5, 
    reviews: 201, 
    deliveryTime: "25-35 min",
    deliveryFee: 55,
    category: "Pizza",
    distance: "1.5 km",
    featured: true,
  },
  { 
    id: "5", 
    name: "Kaldis Coffee", 
    image: "/placeholder.svg?height=200&width=300", 
    rating: 4.7, 
    reviews: 312, 
    deliveryTime: "15-20 min",
    deliveryFee: 30,
    category: "Coffee",
    distance: "0.5 km",
  },
  { 
    id: "6", 
    name: "Healthy Bites", 
    image: "/placeholder.svg?height=200&width=300", 
    rating: 4.3, 
    reviews: 98, 
    deliveryTime: "20-30 min",
    deliveryFee: 45,
    category: "Healthy",
    distance: "1.8 km",
  },
]

const menuItems = [
  { id: "m1", name: "Doro Wot", description: "Spicy chicken stew with berbere", price: 280, image: "/placeholder.svg?height=100&width=100", category: "Main" },
  { id: "m2", name: "Kitfo", description: "Minced raw beef with mitmita", price: 320, image: "/placeholder.svg?height=100&width=100", category: "Main" },
  { id: "m3", name: "Tibs", description: "Sautéed beef with vegetables", price: 260, image: "/placeholder.svg?height=100&width=100", category: "Main" },
  { id: "m4", name: "Shiro", description: "Chickpea stew", price: 150, image: "/placeholder.svg?height=100&width=100", category: "Vegetarian" },
  { id: "m5", name: "Beyaynetu", description: "Combination platter", price: 220, image: "/placeholder.svg?height=100&width=100", category: "Vegetarian" },
  { id: "m6", name: "Tej", description: "Honey wine", price: 80, image: "/placeholder.svg?height=100&width=100", category: "Drinks" },
  { id: "m7", name: "Ethiopian Coffee", description: "Traditional coffee ceremony", price: 60, image: "/placeholder.svg?height=100&width=100", category: "Drinks" },
  { id: "m8", name: "Injera Extra", description: "Additional injera bread", price: 30, image: "/placeholder.svg?height=100&width=100", category: "Sides" },
]

export function FoodModule() {
  const { addToCart, cart, cartTotal, searchQuery, addNotification } = useApp()
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedRestaurant, setSelectedRestaurant] = useState<typeof restaurants[0] | null>(null)
  const [favorites, setFavorites] = useState<string[]>([])

  const handleAddToCart = (item: { id: string; name: string; price: number; image?: string; source?: string }) => {
    addToCart({ ...item, module: "food" })
    addNotification({
      title: "Added to Cart",
      message: `${item.name} has been added to your cart.`,
      type: "success",
    })
  }

  const filteredRestaurants = restaurants.filter(r => {
    const matchesCategory = selectedCategory === "All" || r.category === selectedCategory
    const matchesSearch = !searchQuery || 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  if (selectedRestaurant) {
    return (
      <RestaurantDetail 
        restaurant={selectedRestaurant}
        onBack={() => setSelectedRestaurant(null)}
        addToCart={handleAddToCart}
        cart={cart}
        cartTotal={cartTotal}
        cartCount={cartCount}
      />
    )
  }

  return (
    <div className="pb-24">
      {/* Categories */}
      <div className="px-4 py-3 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-full whitespace-nowrap",
                selectedCategory === cat && "bg-food text-food-foreground hover:bg-food/90"
              )}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Featured Restaurants */}
      <div className="px-4 mt-2">
        <h2 className="text-lg font-semibold mb-3">Featured Restaurants</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {restaurants.filter(r => r.featured).map((restaurant) => (
            <Card 
              key={restaurant.id}
              className="min-w-[280px] overflow-hidden cursor-pointer hover:shadow-lg transition-shadow border-0 shadow-md"
              onClick={() => setSelectedRestaurant(restaurant)}
            >
              <div className="relative h-32 bg-muted">
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(restaurant.id) }}
                >
                  <Heart className={cn("w-4 h-4", favorites.includes(restaurant.id) ? "fill-health text-health" : "")} />
                </Button>
                <Badge className="absolute bottom-2 left-2 bg-food text-food-foreground">
                  Featured
                </Badge>
              </div>
              <CardContent className="p-3">
                <h3 className="font-semibold">{restaurant.name}</h3>
                <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{restaurant.rating}</span>
                  </div>
                  <span>•</span>
                  <span>{restaurant.deliveryTime}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* All Restaurants */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-semibold mb-3">All Restaurants</h2>
        <div className="space-y-3">
          {filteredRestaurants.map((restaurant) => (
            <Card 
              key={restaurant.id}
              className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow border-0 shadow-sm"
              onClick={() => setSelectedRestaurant(restaurant)}
            >
              <CardContent className="p-0">
                <div className="flex gap-3">
                  <div className="relative w-24 h-24 bg-muted flex-shrink-0">
                    <img 
                      src={restaurant.image} 
                      alt={restaurant.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 py-2 pr-3">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold">{restaurant.name}</h3>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 -mt-1"
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(restaurant.id) }}
                      >
                        <Heart className={cn("w-4 h-4", favorites.includes(restaurant.id) ? "fill-health text-health" : "")} />
                      </Button>
                    </div>
                    <Badge variant="secondary" className="mt-1 text-xs">
                      {restaurant.category}
                    </Badge>
                    <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>{restaurant.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{restaurant.deliveryTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{restaurant.distance}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <Sheet>
          <SheetTrigger asChild>
            <Button 
              className="fixed bottom-20 right-4 rounded-full h-14 px-6 bg-food text-food-foreground hover:bg-food/90 shadow-lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              <span className="font-semibold">{cartCount} items</span>
              <span className="mx-2">•</span>
              <span className="font-bold">{cartTotal} ETB</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh]">
            <SheetHeader>
              <SheetTitle>Your Cart</SheetTitle>
            </SheetHeader>
            <CartView />
          </SheetContent>
        </Sheet>
      )}
    </div>
  )
}

function RestaurantDetail({ 
  restaurant, 
  onBack, 
  addToCart,
  cart,
  cartTotal,
  cartCount
}: { 
  restaurant: typeof restaurants[0]
  onBack: () => void
  addToCart: (item: { id: string; name: string; price: number; image?: string; source?: string }) => void
  cart: { id: string; quantity: number }[]
  cartTotal: number
  cartCount: number
}) {
  const [selectedTab, setSelectedTab] = useState("Main")
  const menuCategories = [...new Set(menuItems.map(item => item.category))]
  
  const getItemQuantity = (id: string) => {
    const item = cart.find(i => i.id === id)
    return item?.quantity || 0
  }

  return (
    <div className="pb-24">
      {/* Header Image */}
      <div className="relative h-48 bg-muted">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 bg-white/80 hover:bg-white"
          onClick={onBack}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
      </div>

      {/* Restaurant Info */}
      <div className="px-4 py-4 bg-card -mt-4 rounded-t-3xl relative">
        <h1 className="text-xl font-bold">{restaurant.name}</h1>
        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-foreground">{restaurant.rating}</span>
            <span>({restaurant.reviews} reviews)</span>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-2 text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Bike className="w-4 h-4" />
            <span>{restaurant.deliveryFee} ETB delivery</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{restaurant.distance}</span>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 mt-4">
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="w-full justify-start overflow-x-auto">
            {menuCategories.map((cat) => (
              <TabsTrigger key={cat} value={cat}>{cat}</TabsTrigger>
            ))}
          </TabsList>
          {menuCategories.map((cat) => (
            <TabsContent key={cat} value={cat} className="mt-4 space-y-3">
              {menuItems.filter(item => item.category === cat).map((item) => (
                <Card key={item.id} className="border-0 shadow-sm">
                  <CardContent className="p-3">
                    <div className="flex gap-3">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-20 h-20 rounded-lg object-cover bg-muted"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-bold text-food">{item.price} ETB</span>
                          {getItemQuantity(item.id) > 0 ? (
                            <div className="flex items-center gap-2">
                              <Button 
                                size="icon" 
                                variant="outline" 
                                className="h-8 w-8"
                                onClick={() => addToCart({ ...item, source: restaurant.name })}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="font-semibold w-6 text-center">{getItemQuantity(item.id)}</span>
                              <Button 
                                size="icon" 
                                className="h-8 w-8 bg-food text-food-foreground hover:bg-food/90"
                                onClick={() => addToCart({ ...item, source: restaurant.name })}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button 
                              size="sm" 
                              className="bg-food text-food-foreground hover:bg-food/90"
                              onClick={() => addToCart({ ...item, source: restaurant.name })}
                            >
                              <Plus className="w-4 h-4 mr-1" />
                              Add
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <Sheet>
          <SheetTrigger asChild>
            <Button 
              className="fixed bottom-20 left-4 right-4 rounded-full h-14 bg-food text-food-foreground hover:bg-food/90 shadow-lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              <span className="font-semibold">{cartCount} items</span>
              <span className="mx-2">•</span>
              <span className="font-bold">{cartTotal} ETB</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh]">
            <SheetHeader>
              <SheetTitle>Your Cart</SheetTitle>
            </SheetHeader>
            <CartView />
          </SheetContent>
        </Sheet>
      )}
    </div>
  )
}

function CartView() {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart, setIsCheckoutOpen } = useApp()

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <ShoppingCart className="w-16 h-16 text-muted-foreground" />
        <p className="mt-4 text-muted-foreground">Your cart is empty</p>
      </div>
    )
  }

  return (
    <div className="mt-4 space-y-4">
      {cart.map((item) => (
        <div key={item.id} className="flex items-center gap-3 pb-4 border-b">
          <div className="flex-1">
            <h4 className="font-medium">{item.name}</h4>
            <p className="text-sm text-muted-foreground">{item.restaurant}</p>
            <p className="font-semibold text-food mt-1">{item.price} ETB</p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              size="icon" 
              variant="outline" 
              className="h-8 w-8"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="font-semibold w-6 text-center">{item.quantity}</span>
            <Button 
              size="icon" 
              className="h-8 w-8 bg-food text-food-foreground hover:bg-food/90"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}

      <div className="pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>{cartTotal} ETB</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Delivery Fee</span>
          <span>50 ETB</span>
        </div>
        <div className="flex justify-between font-bold text-lg pt-2 border-t">
          <span>Total</span>
          <span>{cartTotal + 50} ETB</span>
        </div>
      </div>

      <Button 
        className="w-full h-12 bg-food text-food-foreground hover:bg-food/90 text-lg"
        onClick={() => setIsCheckoutOpen(true)}
      >
        Proceed to Checkout
      </Button>
    </div>
  )
}
