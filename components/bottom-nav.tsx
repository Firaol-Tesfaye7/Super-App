"use client"

import { useApp, Module } from "@/lib/app-context"
import { cn } from "@/lib/utils"
import {
  Home,
  UtensilsCrossed,
  ShoppingBag,
  Bus,
  Briefcase,
  Wrench,
  Heart,
  GraduationCap,
} from "lucide-react"

const modules: { id: Module; label: string; icon: React.ElementType }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "food", label: "Food", icon: UtensilsCrossed },
  { id: "market", label: "Shop", icon: ShoppingBag },
  { id: "transport", label: "Travel", icon: Bus },
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "services", label: "Services", icon: Wrench },
  { id: "health", label: "Health", icon: Heart },
  { id: "education", label: "Learn", icon: GraduationCap },
]

export function BottomNav() {
  const { activeModule, setActiveModule } = useApp()

  // Hide bottom nav on admin page
  if (activeModule === "admin") return null

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/80 backdrop-blur-xl">
      <div className="flex items-center justify-around px-2 py-1 max-w-lg mx-auto">
        {modules.map((module) => {
          const Icon = module.icon
          const isActive = activeModule === module.id
          return (
            <button
              key={module.id}
              onClick={() => setActiveModule(module.id)}
              className={cn(
                "flex flex-col items-center justify-center py-2 px-1.5 min-w-[48px] rounded-xl transition-all duration-200",
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div className={cn(
                "relative p-2 rounded-xl transition-all duration-200",
                isActive && "bg-primary/15"
              )}>
                <Icon className={cn("w-5 h-5 transition-transform", isActive && "scale-110")} />
                {isActive && (
                  <span className="absolute inset-0 rounded-xl bg-primary/10 animate-pulse" />
                )}
              </div>
              <span className={cn(
                "text-[10px] mt-1 font-medium transition-all",
                isActive ? "text-primary font-semibold" : "text-muted-foreground"
              )}>
                {module.label}
              </span>
            </button>
          )
        })}
      </div>
      {/* Safe area padding for mobile */}
      <div className="h-safe-area-inset-bottom bg-background" />
    </nav>
  )
}
