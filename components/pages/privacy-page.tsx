"use client"

import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Lock, Eye, Database, Share2, Shield, Bell } from "lucide-react"

const dataCategories = [
  { icon: Eye, title: "Personal Information", items: ["Name and contact details", "Profile information", "Account credentials"] },
  { icon: Database, title: "Usage Data", items: ["Service interactions", "Search history", "Device information"] },
  { icon: Share2, title: "Transaction Data", items: ["Order history", "Payment information", "Delivery addresses"] },
]

const sections = [
  {
    title: "Information We Collect",
    content: "We collect information you provide directly (such as account details and preferences), information collected automatically (such as device data and usage patterns), and information from third parties (such as payment processors and service providers)."
  },
  {
    title: "How We Use Your Information",
    content: "We use your information to: provide and improve our services; process transactions; communicate with you; personalize your experience; ensure safety and security; comply with legal obligations; and for analytics and research."
  },
  {
    title: "Information Sharing",
    content: "We may share your information with: service providers who assist our operations; merchants and service providers you interact with; payment processors; law enforcement when required; and in connection with business transfers."
  },
  {
    title: "Data Security",
    content: "We implement industry-standard security measures including encryption, access controls, and regular security audits. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security."
  },
  {
    title: "Your Rights",
    content: "You have the right to: access your personal data; request correction of inaccurate data; request deletion of your data; object to processing; data portability; and withdraw consent at any time."
  },
  {
    title: "Data Retention",
    content: "We retain your personal data for as long as necessary to provide our services and comply with legal obligations. When data is no longer needed, we securely delete or anonymize it."
  },
  {
    title: "Children's Privacy",
    content: "SuperApp is not intended for children under 13. We do not knowingly collect personal information from children under 13. If we learn we have collected such information, we will delete it promptly."
  },
  {
    title: "International Data Transfers",
    content: "Your data may be transferred to and processed in countries other than Ethiopia. We ensure appropriate safeguards are in place for such transfers in compliance with applicable data protection laws."
  },
]

export function PrivacyPage() {
  const { setActivePage } = useApp()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setActivePage("main")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Privacy Policy</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        <section className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Lock className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold">Privacy Policy</h2>
          <p className="text-muted-foreground">
            Last updated: January 15, 2024
          </p>
        </section>

        {/* Data Categories */}
        <div className="grid md:grid-cols-3 gap-4">
          {dataCategories.map((category) => (
            <Card key={category.title} className="p-5 bg-card/50 border-border/50">
              <category.icon className="h-8 w-8 text-primary mb-3" />
              <h4 className="font-semibold mb-2">{category.title}</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Content */}
        <Card className="p-6 md:p-8 bg-card/50 border-border/50">
          <div className="prose prose-sm prose-invert max-w-none">
            <p className="text-muted-foreground mb-8">
              At SuperApp, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, and safeguard your data.
            </p>
            
            {sections.map((section) => (
              <div key={section.title} className="mb-8">
                <h3 className="text-lg font-semibold mb-3">{section.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Privacy Controls */}
        <section className="py-8 px-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="p-4 rounded-xl bg-primary/20">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold mb-2">Manage Your Privacy</h3>
              <p className="text-muted-foreground">
                You can control your privacy settings and data preferences in your account settings.
              </p>
            </div>
            <Button>Privacy Settings</Button>
          </div>
        </section>

        {/* Contact */}
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Questions about our privacy practices?
          </p>
          <Button variant="outline" onClick={() => setActivePage("contact")}>
            <Bell className="h-4 w-4 mr-2" />
            Contact Our Privacy Team
          </Button>
        </div>
      </div>
    </div>
  )
}
