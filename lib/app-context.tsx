"use client"

import { createContext, useContext, useState, ReactNode, useCallback } from "react"

export type Module = "home" | "food" | "market" | "transport" | "jobs" | "services" | "health" | "education" | "admin"
export type Page = "main" | "about" | "careers" | "press" | "blog" | "contact" | "help" | "safety" | "terms" | "privacy" | "cookies"

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
  source?: string
  module: Module
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  read: boolean
  timestamp: Date
}

// Message/Contact type
export interface Message {
  id: string
  senderName: string
  senderEmail: string
  senderPhone: string
  recipientType: "admin" | "seller" | "buyer" | "service_provider"
  recipientId?: string
  recipientName?: string
  subject: string
  message: string
  type: "general" | "support" | "inquiry" | "complaint" | "partnership"
  status: "unread" | "read" | "replied" | "resolved"
  createdAt: Date
  replies?: MessageReply[]
}

export interface MessageReply {
  id: string
  senderId: string
  senderName: string
  message: string
  createdAt: Date
}

// Order type for checkout
export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: "pending" | "approved" | "rejected" | "completed"
  customerName: string
  customerPhone: string
  paymentMethod: string
  transactionRef: string
  createdAt: Date
  updatedAt: Date
  module: Module
}

// Admin data types
export interface Restaurant {
  id: string
  name: string
  image: string
  cuisine: string
  rating: number
  deliveryTime: string
  deliveryFee: number
  featured: boolean
  status: "active" | "inactive"
}

export interface Product {
  id: string
  name: string
  image: string
  price: number
  category: string
  seller: string
  sellerId?: string
  stock: number
  status: "active" | "inactive"
}

export interface Route {
  id: string
  from: string
  to: string
  price: number
  duration: string
  vehicleType: "bus" | "minibus" | "car"
  departures: string[]
  status: "active" | "inactive"
}

export interface Job {
  id: string
  title: string
  company: string
  location: string
  salary: string
  type: "full-time" | "part-time" | "contract" | "freelance"
  category: string
  status: "active" | "inactive"
}

export interface ServiceProvider {
  id: string
  name: string
  image: string
  service: string
  rating: number
  hourlyRate: number
  location: string
  phone?: string
  status: "active" | "inactive"
}

export interface Doctor {
  id: string
  name: string
  image: string
  specialty: string
  hospital: string
  rating: number
  consultationFee: number
  availability: string[]
  status: "active" | "inactive"
}

export interface Course {
  id: string
  title: string
  image: string
  instructor: string
  category: string
  price: number
  duration: string
  enrolled: number
  status: "active" | "inactive"
}

// Bank account info for payments
export interface BankAccount {
  bankName: string
  accountNumber: string
  accountName: string
}

// Career/Job posting type
export interface CareerPosting {
  id: string
  title: string
  department: string
  location: string
  type: "full-time" | "part-time" | "contract"
  description: string
  requirements: string[]
  benefits: string[]
  status: "open" | "closed"
}

// Blog post type
export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  category: string
  image: string
  publishedAt: Date
}

// FAQ type
export interface FAQ {
  id: string
  question: string
  answer: string
  category: string
}

interface AppContextType {
  activeModule: Module
  setActiveModule: (module: Module) => void
  activePage: Page
  setActivePage: (page: Page) => void
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, "quantity">) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  cartTotal: number
  cartCount: number
  searchQuery: string
  setSearchQuery: (query: string) => void
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, "id" | "read" | "timestamp">) => void
  markNotificationRead: (id: string) => void
  unreadCount: number
  
  // Messages
  messages: Message[]
  addMessage: (message: Omit<Message, "id" | "status" | "createdAt" | "replies">) => void
  updateMessageStatus: (id: string, status: Message["status"]) => void
  addReply: (messageId: string, reply: Omit<MessageReply, "id" | "createdAt">) => void
  
  // Orders
  orders: Order[]
  addOrder: (order: Omit<Order, "id" | "createdAt" | "updatedAt">) => void
  updateOrderStatus: (id: string, status: Order["status"]) => void
  
  // Checkout modal
  isCheckoutOpen: boolean
  setIsCheckoutOpen: (open: boolean) => void
  
  // Contact modal
  isContactOpen: boolean
  setIsContactOpen: (open: boolean) => void
  contactTarget: { type: "admin" | "seller" | "buyer" | "service_provider"; id?: string; name?: string } | null
  setContactTarget: (target: { type: "admin" | "seller" | "buyer" | "service_provider"; id?: string; name?: string } | null) => void
  
  // Bank accounts for payment
  bankAccounts: BankAccount[]
  
  // Static content
  careerPostings: CareerPosting[]
  blogPosts: BlogPost[]
  faqs: FAQ[]
  
  // Admin data
  restaurants: Restaurant[]
  setRestaurants: React.Dispatch<React.SetStateAction<Restaurant[]>>
  products: Product[]
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>
  routes: Route[]
  setRoutes: React.Dispatch<React.SetStateAction<Route[]>>
  jobs: Job[]
  setJobs: React.Dispatch<React.SetStateAction<Job[]>>
  serviceProviders: ServiceProvider[]
  setServiceProviders: React.Dispatch<React.SetStateAction<ServiceProvider[]>>
  doctors: Doctor[]
  setDoctors: React.Dispatch<React.SetStateAction<Doctor[]>>
  courses: Course[]
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>
}

const AppContext = createContext<AppContextType | undefined>(undefined)

// Sample data
const initialRestaurants: Restaurant[] = [
  { id: "r1", name: "Yod Abyssinia", image: "/api/placeholder/300/200", cuisine: "Ethiopian", rating: 4.8, deliveryTime: "25-35 min", deliveryFee: 50, featured: true, status: "active" },
  { id: "r2", name: "Kategna Restaurant", image: "/api/placeholder/300/200", cuisine: "Ethiopian", rating: 4.6, deliveryTime: "30-40 min", deliveryFee: 40, featured: true, status: "active" },
  { id: "r3", name: "Tomoca Coffee", image: "/api/placeholder/300/200", cuisine: "Coffee & Snacks", rating: 4.9, deliveryTime: "15-25 min", deliveryFee: 30, featured: false, status: "active" },
  { id: "r4", name: "Lucy Lounge", image: "/api/placeholder/300/200", cuisine: "International", rating: 4.5, deliveryTime: "35-45 min", deliveryFee: 60, featured: false, status: "active" },
]

const initialProducts: Product[] = [
  { id: "p1", name: "iPhone 15 Pro", image: "/api/placeholder/300/300", price: 45000, category: "Electronics", seller: "Tech Hub", sellerId: "seller1", stock: 25, status: "active" },
  { id: "p2", name: "Samsung Galaxy S24", image: "/api/placeholder/300/300", price: 38000, category: "Electronics", seller: "Mobile World", sellerId: "seller2", stock: 18, status: "active" },
  { id: "p3", name: "Nike Air Max", image: "/api/placeholder/300/300", price: 4500, category: "Fashion", seller: "Shoe Palace", sellerId: "seller3", stock: 42, status: "active" },
  { id: "p4", name: "Traditional Dress", image: "/api/placeholder/300/300", price: 3200, category: "Fashion", seller: "Habesha Style", sellerId: "seller4", stock: 15, status: "active" },
]

const initialRoutes: Route[] = [
  { id: "t1", from: "Addis Ababa", to: "Bahir Dar", price: 800, duration: "8h", vehicleType: "bus", departures: ["06:00", "14:00", "22:00"], status: "active" },
  { id: "t2", from: "Addis Ababa", to: "Hawassa", price: 400, duration: "4h", vehicleType: "bus", departures: ["07:00", "10:00", "13:00", "16:00"], status: "active" },
  { id: "t3", from: "Addis Ababa", to: "Dire Dawa", price: 600, duration: "6h", vehicleType: "minibus", departures: ["05:30", "08:00", "12:00"], status: "active" },
]

const initialJobs: Job[] = [
  { id: "j1", title: "Senior Software Engineer", company: "Safaricom Ethiopia", location: "Addis Ababa", salary: "80,000 - 120,000 ETB", type: "full-time", category: "Technology", status: "active" },
  { id: "j2", title: "Marketing Manager", company: "BGI Ethiopia", location: "Addis Ababa", salary: "60,000 - 90,000 ETB", type: "full-time", category: "Marketing", status: "active" },
  { id: "j3", title: "Freelance Graphic Designer", company: "Various", location: "Remote", salary: "Per Project", type: "freelance", category: "Design", status: "active" },
]

const initialServiceProviders: ServiceProvider[] = [
  { id: "s1", name: "Abebe Plumbing", image: "/api/placeholder/150/150", service: "Plumbing", rating: 4.7, hourlyRate: 200, location: "Bole", phone: "0911234567", status: "active" },
  { id: "s2", name: "Mekdes Cleaning", image: "/api/placeholder/150/150", service: "House Cleaning", rating: 4.9, hourlyRate: 150, location: "Kazanchis", phone: "0922345678", status: "active" },
  { id: "s3", name: "Solomon Electric", image: "/api/placeholder/150/150", service: "Electrical", rating: 4.6, hourlyRate: 250, location: "Megenagna", phone: "0933456789", status: "active" },
]

const initialDoctors: Doctor[] = [
  { id: "d1", name: "Dr. Tigist Alemayehu", image: "/api/placeholder/150/150", specialty: "General Medicine", hospital: "Black Lion Hospital", rating: 4.9, consultationFee: 500, availability: ["Mon", "Wed", "Fri"], status: "active" },
  { id: "d2", name: "Dr. Yohannes Bekele", image: "/api/placeholder/150/150", specialty: "Cardiology", hospital: "St. Paul Hospital", rating: 4.8, consultationFee: 800, availability: ["Tue", "Thu", "Sat"], status: "active" },
  { id: "d3", name: "Dr. Sara Tadesse", image: "/api/placeholder/150/150", specialty: "Pediatrics", hospital: "Yekatit 12 Hospital", rating: 4.7, consultationFee: 400, availability: ["Mon", "Tue", "Wed", "Thu", "Fri"], status: "active" },
]

const initialCourses: Course[] = [
  { id: "c1", title: "Full Stack Web Development", image: "/api/placeholder/400/200", instructor: "Dawit Mekonnen", category: "Technology", price: 5000, duration: "12 weeks", enrolled: 245, status: "active" },
  { id: "c2", title: "Business Management", image: "/api/placeholder/400/200", instructor: "Helen Gebre", category: "Business", price: 3500, duration: "8 weeks", enrolled: 180, status: "active" },
  { id: "c3", title: "Amharic Literature", image: "/api/placeholder/400/200", instructor: "Prof. Kebede", category: "Language", price: 2000, duration: "6 weeks", enrolled: 120, status: "active" },
]

// Bank accounts for payment
const bankAccounts: BankAccount[] = [
  { bankName: "Commercial Bank of Ethiopia (CBE)", accountNumber: "1000123456789", accountName: "SuperApp Ethiopia PLC" },
  { bankName: "Awash Bank", accountNumber: "01234567890123", accountName: "SuperApp Ethiopia PLC" },
  { bankName: "Dashen Bank", accountNumber: "0012345678901", accountName: "SuperApp Ethiopia PLC" },
  { bankName: "Telebirr", accountNumber: "0911223344", accountName: "SuperApp Ethiopia" },
]

// Career postings
const careerPostings: CareerPosting[] = [
  { id: "cp1", title: "Senior Full Stack Developer", department: "Engineering", location: "Addis Ababa", type: "full-time", description: "We are looking for an experienced Full Stack Developer to join our growing team.", requirements: ["5+ years of experience", "React, Node.js, TypeScript", "Database design", "API development"], benefits: ["Competitive salary", "Health insurance", "Remote work options", "Professional development"], status: "open" },
  { id: "cp2", title: "Product Manager", department: "Product", location: "Addis Ababa", type: "full-time", description: "Lead product strategy and development for our super app platform.", requirements: ["3+ years PM experience", "Agile methodology", "Data-driven decision making", "Excellent communication"], benefits: ["Competitive salary", "Stock options", "Flexible hours", "Team events"], status: "open" },
  { id: "cp3", title: "Customer Support Lead", department: "Operations", location: "Addis Ababa", type: "full-time", description: "Manage and grow our customer support team to deliver exceptional service.", requirements: ["2+ years support experience", "Team management", "Problem-solving skills", "Amharic & English fluency"], benefits: ["Competitive salary", "Growth opportunities", "Training programs"], status: "open" },
  { id: "cp4", title: "Marketing Coordinator", department: "Marketing", location: "Hybrid", type: "full-time", description: "Execute marketing campaigns and manage social media presence.", requirements: ["Marketing degree or experience", "Social media expertise", "Content creation", "Analytics"], benefits: ["Competitive salary", "Creative environment", "Career growth"], status: "open" },
]

// Blog posts
const blogPosts: BlogPost[] = [
  { id: "bp1", title: "Introducing SuperApp: Ethiopia's First Super App", excerpt: "We're excited to announce the launch of SuperApp, bringing together all essential services in one platform.", content: "Full content here...", author: "SuperApp Team", category: "Announcements", image: "/api/placeholder/800/400", publishedAt: new Date("2024-01-15") },
  { id: "bp2", title: "How to Get the Best Food Delivery Experience", excerpt: "Tips and tricks to make your food ordering seamless and enjoyable.", content: "Full content here...", author: "Food Team", category: "Tips", image: "/api/placeholder/800/400", publishedAt: new Date("2024-01-10") },
  { id: "bp3", title: "Supporting Local Businesses Through Technology", excerpt: "How we're helping Ethiopian businesses reach more customers.", content: "Full content here...", author: "Business Team", category: "Community", image: "/api/placeholder/800/400", publishedAt: new Date("2024-01-05") },
  { id: "bp4", title: "New Transport Routes Added", excerpt: "We've expanded our transport network to cover more cities across Ethiopia.", content: "Full content here...", author: "Transport Team", category: "Updates", image: "/api/placeholder/800/400", publishedAt: new Date("2024-01-01") },
]

// FAQs
const faqs: FAQ[] = [
  { id: "f1", question: "How do I create an account?", answer: "Download the SuperApp and tap 'Sign Up'. Enter your phone number and follow the verification process.", category: "Account" },
  { id: "f2", question: "How can I track my order?", answer: "Go to 'My Orders' in your profile. You'll see real-time status updates for all your orders.", category: "Orders" },
  { id: "f3", question: "What payment methods are accepted?", answer: "We accept CBE, Awash Bank, Dashen Bank, and Telebirr. More options coming soon!", category: "Payments" },
  { id: "f4", question: "How do I contact a seller?", answer: "On any product page, click 'Contact Seller' to send them a direct message.", category: "Marketplace" },
  { id: "f5", question: "Can I cancel my order?", answer: "Yes, you can cancel within 5 minutes of placing the order. After that, contact support for assistance.", category: "Orders" },
  { id: "f6", question: "How do I become a seller?", answer: "Go to your profile, tap 'Become a Seller', and complete the registration process with your business details.", category: "Marketplace" },
  { id: "f7", question: "Is my payment information secure?", answer: "Yes, we use industry-standard encryption and never store your full payment details.", category: "Security" },
  { id: "f8", question: "How do I report an issue?", answer: "Use the 'Contact Support' option in the Help Center or email us at support@superapp.et", category: "Support" },
]

// Sample orders
const initialOrders: Order[] = [
  {
    id: "ord1",
    items: [{ id: "f1", name: "Doro Wat Combo", price: 350, quantity: 2, module: "food" }],
    total: 750,
    status: "pending",
    customerName: "Abebe Kebede",
    customerPhone: "0911234567",
    paymentMethod: "CBE",
    transactionRef: "TXN123456",
    createdAt: new Date(Date.now() - 3600000),
    updatedAt: new Date(Date.now() - 3600000),
    module: "food"
  },
  {
    id: "ord2",
    items: [{ id: "p1", name: "iPhone 15 Pro", price: 45000, quantity: 1, module: "market" }],
    total: 45000,
    status: "pending",
    customerName: "Sara Tadesse",
    customerPhone: "0922345678",
    paymentMethod: "Telebirr",
    transactionRef: "TXN789012",
    createdAt: new Date(Date.now() - 7200000),
    updatedAt: new Date(Date.now() - 7200000),
    module: "market"
  },
]

// Sample messages
const initialMessages: Message[] = [
  {
    id: "msg1",
    senderName: "Abebe Kebede",
    senderEmail: "abebe@example.com",
    senderPhone: "0911234567",
    recipientType: "admin",
    subject: "Partnership Inquiry",
    message: "I would like to discuss a potential partnership opportunity for our restaurant chain.",
    type: "partnership",
    status: "unread",
    createdAt: new Date(Date.now() - 86400000),
  },
  {
    id: "msg2",
    senderName: "Sara Tadesse",
    senderEmail: "sara@example.com",
    senderPhone: "0922345678",
    recipientType: "seller",
    recipientId: "seller1",
    recipientName: "Tech Hub",
    subject: "Product Inquiry",
    message: "Is the iPhone 15 Pro still available? I would like to know more about warranty options.",
    type: "inquiry",
    status: "unread",
    createdAt: new Date(Date.now() - 43200000),
  },
]

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeModule, setActiveModule] = useState<Module>("home")
  const [activePage, setActivePage] = useState<Page>("main")
  const [cart, setCart] = useState<CartItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: "n1", title: "Welcome!", message: "Welcome to SuperApp. Explore all our services.", type: "info", read: false, timestamp: new Date() },
  ])
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [contactTarget, setContactTarget] = useState<{ type: "admin" | "seller" | "buyer" | "service_provider"; id?: string; name?: string } | null>(null)
  
  // Admin data states
  const [restaurants, setRestaurants] = useState<Restaurant[]>(initialRestaurants)
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [routes, setRoutes] = useState<Route[]>(initialRoutes)
  const [jobs, setJobs] = useState<Job[]>(initialJobs)
  const [serviceProviders, setServiceProviders] = useState<ServiceProvider[]>(initialServiceProviders)
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors)
  const [courses, setCourses] = useState<Course[]>(initialCourses)

  const addToCart = useCallback((item: Omit<CartItem, "quantity">) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }, [])

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(i => i.id !== id))
      return
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity } : i))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const addNotification = useCallback((notification: Omit<Notification, "id" | "read" | "timestamp">) => {
    const newNotification: Notification = {
      ...notification,
      id: `n${Date.now()}`,
      read: false,
      timestamp: new Date(),
    }
    setNotifications(prev => [newNotification, ...prev])
  }, [])

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }, [])

  const unreadCount = notifications.filter(n => !n.read).length

  const addMessage = useCallback((message: Omit<Message, "id" | "status" | "createdAt" | "replies">) => {
    const newMessage: Message = {
      ...message,
      id: `msg${Date.now()}`,
      status: "unread",
      createdAt: new Date(),
      replies: [],
    }
    setMessages(prev => [newMessage, ...prev])
    addNotification({
      title: "Message Sent",
      message: "Your message has been sent successfully.",
      type: "success"
    })
  }, [addNotification])

  const updateMessageStatus = useCallback((id: string, status: Message["status"]) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m))
  }, [])

  const addReply = useCallback((messageId: string, reply: Omit<MessageReply, "id" | "createdAt">) => {
    setMessages(prev => prev.map(m => {
      if (m.id === messageId) {
        const newReply: MessageReply = {
          ...reply,
          id: `reply${Date.now()}`,
          createdAt: new Date(),
        }
        return { ...m, replies: [...(m.replies || []), newReply], status: "replied" as const }
      }
      return m
    }))
  }, [])

  const addOrder = useCallback((order: Omit<Order, "id" | "createdAt" | "updatedAt">) => {
    const newOrder: Order = {
      ...order,
      id: `ord${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setOrders(prev => [newOrder, ...prev])
    addNotification({
      title: "Order Placed",
      message: "Your order has been placed and is pending approval.",
      type: "success"
    })
  }, [addNotification])

  const updateOrderStatus = useCallback((id: string, status: Order["status"]) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status, updatedAt: new Date() } : o))
  }, [])

  return (
    <AppContext.Provider value={{
      activeModule,
      setActiveModule,
      activePage,
      setActivePage,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      searchQuery,
      setSearchQuery,
      notifications,
      addNotification,
      markNotificationRead,
      unreadCount,
      messages,
      addMessage,
      updateMessageStatus,
      addReply,
      orders,
      addOrder,
      updateOrderStatus,
      isCheckoutOpen,
      setIsCheckoutOpen,
      isContactOpen,
      setIsContactOpen,
      contactTarget,
      setContactTarget,
      bankAccounts,
      careerPostings,
      blogPosts,
      faqs,
      restaurants,
      setRestaurants,
      products,
      setProducts,
      routes,
      setRoutes,
      jobs,
      setJobs,
      serviceProviders,
      setServiceProviders,
      doctors,
      setDoctors,
      courses,
      setCourses,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within AppProvider")
  }
  return context
}
