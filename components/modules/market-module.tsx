"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"

// Helper to open contact modal for seller
const useContactSeller = () => {
  const { setIsContactOpen, setContactTarget } = useApp()
  return (sellerName: string, sellerId?: string) => {
    setContactTarget({ type: "seller", id: sellerId, name: sellerName })
    setIsContactOpen(true)
  }
}
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import {
  Star,
  MapPin,
  ShoppingCart,
  Heart,
  MessageCircle,
  ChevronLeft,
  Filter,
  Grid,
  List,
  Plus,
} from "lucide-react"

const categories = ["All", "Phones", "Electronics", "Fashion", "Home", "Beauty", "Sports"]

const products = [
  { 
    id: "p1", 
    name: "iPhone 14 Pro", 
    price: 85000, 
    originalPrice: 95000,
    image: "/placeholder.svg?height=200&width=200", 
    seller: "TechZone Ethiopia",
    rating: 4.8, 
    reviews: 124,
    location: "Bole, Addis Ababa",
    category: "Phones",
    inStock: true,
  },
  { 
    id: "p2", 
    name: "Samsung Galaxy S23", 
    price: 72000, 
    image: "/placeholder.svg?height=200&width=200", 
    seller: "Mobile World",
    rating: 4.6, 
    reviews: 89,
    location: "Piazza, Addis Ababa",
    category: "Phones",
    inStock: true,
  },
  { 
    id: "p3", 
    name: "Nike Air Max 90", 
    price: 4500, 
    originalPrice: 5500,
    image: "/placeholder.svg?height=200&width=200", 
    seller: "Sports Corner",
    rating: 4.5, 
    reviews: 67,
    location: "Mexico, Addis Ababa",
    category: "Fashion",
    inStock: true,
  },
  { 
    id: "p4", 
    name: "Sony WH-1000XM5", 
    price: 28000, 
    image: "/placeholder.svg?height=200&width=200", 
    seller: "Audio House",
    rating: 4.9, 
    reviews: 156,
    location: "Kazanchis, Addis Ababa",
    category: "Electronics",
    inStock: true,
  },
  { 
    id: "p5", 
    name: "MacBook Air M2", 
    price: 135000, 
    originalPrice: 145000,
    image: "/placeholder.svg?height=200&width=200", 
    seller: "Apple Store ET",
    rating: 4.7, 
    reviews: 203,
    location: "Bole, Addis Ababa",
    category: "Electronics",
    inStock: true,
  },
  { 
    id: "p6", 
    name: "Traditional Coffee Set", 
    price: 2500, 
    image: "/placeholder.svg?height=200&width=200", 
    seller: "Habesha Crafts",
    rating: 4.8, 
    reviews: 312,
    location: "Merkato, Addis Ababa",
    category: "Home",
    inStock: true,
  },
  { 
    id: "p7", 
    name: "Leather Messenger Bag", 
    price: 3200, 
    image: "/placeholder.svg?height=200&width=200", 
    seller: "Ethio Leather",
    rating: 4.4, 
    reviews: 78,
    location: "Shiro Meda, Addis Ababa",
    category: "Fashion",
    inStock: false,
  },
  { 
    id: "p8", 
    name: "Fitness Tracker Pro", 
    price: 4800, 
    originalPrice: 5500,
    image: "/placeholder.svg?height=200&width=200", 
    seller: "FitLife Store",
    rating: 4.3, 
    reviews: 45,
    location: "CMC, Addis Ababa",
    category: "Sports",
    inStock: true,
  },
]

export function MarketModule() {
  const { addToCart, cart, cartTotal, searchQuery, addNotification, setIsCheckoutOpen } = useApp()
  const contactSeller = useContactSeller()
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null)
  const [favorites, setFavorites] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({ 
      id: product.id, 
      name: product.name, 
      price: product.price, 
      image: product.image, 
      source: product.seller, 
      module: "market" 
    })
    addNotification({
      title: "Added to Cart",
      message: `${product.name} has been added to your cart.`,
      type: "success",
    })
  }

  const handleBuyNow = (product: typeof products[0]) => {
    addToCart({ 
      id: product.id, 
      name: product.name, 
      price: product.price, 
      image: product.image, 
      source: product.seller, 
      module: "market" 
    })
    setIsCheckoutOpen(true)
  }

  const handleToggleFavorite = (id: string, name: string) => {
    const isCurrentlyFavorite = favorites.includes(id)
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
    addNotification({
      title: isCurrentlyFavorite ? "Removed from Wishlist" : "Added to Wishlist",
      message: isCurrentlyFavorite ? `${name} removed from your wishlist.` : `${name} has been saved to your wishlist.`,
      type: isCurrentlyFavorite ? "info" : "success",
    })
  }

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory
    const matchesSearch = !searchQuery || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.seller.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const toggleFavorite = (id: string, name: string = "") => {
    handleToggleFavorite(id, name)
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  if (selectedProduct) {
    return (
      <ProductDetail 
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
        addToCart={handleAddToCart}
        buyNow={handleBuyNow}
        toggleFavorite={(id) => toggleFavorite(id, selectedProduct.name)}
        isFavorite={favorites.includes(selectedProduct.id)}
        contactSeller={contactSeller}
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
                selectedCategory === cat && "bg-market text-market-foreground hover:bg-market/90"
              )}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="px-4 py-2 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{filteredProducts.length} products</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8">
            <Filter className="w-4 h-4" />
          </Button>
          <Button 
            variant={viewMode === "grid" ? "default" : "outline"} 
            size="icon" 
            className="h-8 w-8"
            onClick={() => setViewMode("grid")}
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button 
            variant={viewMode === "list" ? "default" : "outline"} 
            size="icon" 
            className="h-8 w-8"
            onClick={() => setViewMode("list")}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Products Grid/List */}
      <div className="px-4">
        {viewMode === "grid" ? (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <Card 
                key={product.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow border-0 shadow-md"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative aspect-square bg-muted">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white h-8 w-8"
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(product.id) }}
                  >
                    <Heart className={cn("w-4 h-4", favorites.includes(product.id) ? "fill-health text-health" : "")} />
                  </Button>
                  {product.originalPrice && (
                    <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground text-xs">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </Badge>
                  )}
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Badge variant="secondary">Out of Stock</Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-3">
                  <h3 className="font-medium text-sm line-clamp-2">{product.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{product.seller}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-bold text-market">{product.price.toLocaleString()} ETB</span>
                    {product.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">{product.originalPrice.toLocaleString()}</span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProducts.map((product) => (
              <Card 
                key={product.id}
                className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow border-0 shadow-sm"
                onClick={() => setSelectedProduct(product)}
              >
                <CardContent className="p-0">
                  <div className="flex gap-3">
                    <div className="relative w-28 h-28 bg-muted flex-shrink-0">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      {product.originalPrice && (
                        <Badge className="absolute top-1 left-1 bg-accent text-accent-foreground text-[10px] px-1">
                          -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                        </Badge>
                      )}
                    </div>
                    <div className="flex-1 py-2 pr-3">
                      <div className="flex items-start justify-between">
                        <h3 className="font-medium text-sm">{product.name}</h3>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 -mt-1"
                          onClick={(e) => { e.stopPropagation(); toggleFavorite(product.id) }}
                        >
                          <Heart className={cn("w-4 h-4", favorites.includes(product.id) ? "fill-health text-health" : "")} />
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground">{product.seller}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs">{product.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate">{product.location.split(",")[0]}</span>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="font-bold text-market">{product.price.toLocaleString()} ETB</span>
                        {product.originalPrice && (
                          <span className="text-xs text-muted-foreground line-through">{product.originalPrice.toLocaleString()}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <Sheet>
          <SheetTrigger asChild>
            <Button 
              className="fixed bottom-20 right-4 rounded-full h-14 px-6 bg-market text-market-foreground hover:bg-market/90 shadow-lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              <span className="font-semibold">{cartCount}</span>
              <span className="mx-2">•</span>
              <span className="font-bold">{cartTotal.toLocaleString()} ETB</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[70vh]">
            <SheetHeader>
              <SheetTitle>Your Cart</SheetTitle>
            </SheetHeader>
            <MarketCartView />
          </SheetContent>
        </Sheet>
      )}
    </div>
  )
}

function ProductDetail({ 
  product, 
  onBack,
  addToCart,
  buyNow,
  toggleFavorite,
  isFavorite,
  contactSeller,
}: { 
  product: typeof products[0]
  onBack: () => void
  addToCart: (product: typeof products[0]) => void
  buyNow: (product: typeof products[0]) => void
  toggleFavorite: (id: string) => void
  isFavorite: boolean
  contactSeller: (name: string, id?: string) => void
}) {
  const [addedToCart, setAddedToCart] = useState(false)

  const handleAddToCart = () => {
    addToCart(product)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }
  return (
    <div className="pb-32">
      {/* Header Image */}
      <div className="relative aspect-square bg-muted">
        <img 
          src={product.image} 
          alt={product.name}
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
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 bg-white/80 hover:bg-white"
          onClick={() => toggleFavorite(product.id)}
        >
          <Heart className={cn("w-5 h-5", isFavorite ? "fill-health text-health" : "")} />
        </Button>
        {product.originalPrice && (
          <Badge className="absolute bottom-4 left-4 bg-accent text-accent-foreground">
            {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
          </Badge>
        )}
      </div>

      {/* Product Info */}
      <div className="px-4 py-4 bg-card -mt-4 rounded-t-3xl relative">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold">{product.name}</h1>
            <p className="text-muted-foreground mt-1">{product.seller}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-market">{product.price.toLocaleString()} ETB</p>
            {product.originalPrice && (
              <p className="text-sm text-muted-foreground line-through">{product.originalPrice.toLocaleString()} ETB</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{product.rating}</span>
            <span className="text-muted-foreground">({product.reviews} reviews)</span>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{product.location}</span>
        </div>

        <Badge variant={product.inStock ? "default" : "secondary"} className={cn("mt-3", product.inStock && "bg-market text-market-foreground")}>
          {product.inStock ? "In Stock" : "Out of Stock"}
        </Badge>

        {/* Seller Info */}
        <Card className="mt-6 border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-market/10 flex items-center justify-center">
                  <span className="font-bold text-market">{product.seller.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="font-semibold">{product.seller}</h3>
                  <p className="text-sm text-muted-foreground">Verified Seller</p>
                </div>
              </div>
<Button variant="outline" size="sm" onClick={() => contactSeller(product.seller, product.id)}>
<MessageCircle className="w-4 h-4 mr-2" />
Chat
</Button>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <div className="mt-6">
          <h2 className="font-semibold mb-2">Description</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            High-quality product from a verified seller. Contact the seller for more details about specifications, warranty, and delivery options. All products are guaranteed authentic.
          </p>
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-16 left-0 right-0 bg-card border-t p-4">
        <div className="flex gap-3">
<Button variant="outline" className="flex-1" size="lg" onClick={() => contactSeller(product.seller, product.id)}>
<MessageCircle className="w-5 h-5 mr-2" />
Contact Seller
</Button>
          <Button 
            variant="outline"
            size="lg"
            disabled={!product.inStock || addedToCart}
            onClick={handleAddToCart}
          >
            <Plus className="w-5 h-5 mr-2" />
            {addedToCart ? "Added!" : "Add to Cart"}
          </Button>
          <Button 
            className="flex-1 bg-market text-market-foreground hover:bg-market/90" 
            size="lg"
            disabled={!product.inStock}
            onClick={() => buyNow(product)}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  )
}

function MarketCartView() {
  const { cart, updateQuantity, cartTotal } = useApp()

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
            <p className="text-sm text-muted-foreground">{item.seller}</p>
            <p className="font-semibold text-market mt-1">{item.price.toLocaleString()} ETB</p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              size="icon" 
              variant="outline" 
              className="h-8 w-8"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
            >
              -
            </Button>
            <span className="font-semibold w-6 text-center">{item.quantity}</span>
            <Button 
              size="icon" 
              className="h-8 w-8 bg-market text-market-foreground hover:bg-market/90"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              +
            </Button>
          </div>
        </div>
      ))}

      <div className="pt-4 space-y-2">
        <div className="flex justify-between font-bold text-lg pt-2 border-t">
          <span>Total</span>
          <span>{cartTotal.toLocaleString()} ETB</span>
        </div>
      </div>

      <Button className="w-full h-12 bg-market text-market-foreground hover:bg-market/90 text-lg">
        Proceed to Checkout
      </Button>
    </div>
  )
}
