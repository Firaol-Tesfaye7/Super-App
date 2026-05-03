"use client"

import { AppProvider, useApp } from "@/lib/app-context"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { HomeModule } from "@/components/modules/home-module"
import { FoodModule } from "@/components/modules/food-module"
import { MarketModule } from "@/components/modules/market-module"
import { TransportModule } from "@/components/modules/transport-module"
import { JobsModule } from "@/components/modules/jobs-module"
import { ServicesModule } from "@/components/modules/services-module"
import { HealthModule } from "@/components/modules/health-module"
import { EducationModule } from "@/components/modules/education-module"
import { AdminModule } from "@/components/modules/admin-module"
import { Footer } from "@/components/footer"
import { CheckoutModal } from "@/components/checkout-modal"
import { ContactModal } from "@/components/contact-modal"
import { PageRenderer } from "@/components/pages"

function AppContent() {
  const { activeModule, activePage } = useApp()

  // Show static pages when active
  if (activePage !== "main") {
    return (
      <div className="min-h-screen bg-background">
        <PageRenderer />
        <ContactModal />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className={activeModule === "admin" ? "px-4 py-4" : "px-4 py-4 pb-24"}>
        {activeModule === "home" && <HomeModule />}
        {activeModule === "food" && <FoodModule />}
        {activeModule === "market" && <MarketModule />}
        {activeModule === "transport" && <TransportModule />}
        {activeModule === "jobs" && <JobsModule />}
        {activeModule === "services" && <ServicesModule />}
        {activeModule === "health" && <HealthModule />}
        {activeModule === "education" && <EducationModule />}
        {activeModule === "admin" && <AdminModule />}
      </main>
      <Footer />
      <BottomNav />
      <CheckoutModal />
      <ContactModal />
    </div>
  )
}

export default function Home() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
