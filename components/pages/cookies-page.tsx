"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Cookie, CheckCircle2 } from "lucide-react"

const cookieCategories = [
  {
    id: "essential",
    name: "Essential Cookies",
    description: "Required for the platform to function properly. These cannot be disabled.",
    required: true,
  },
  {
    id: "analytics",
    name: "Analytics Cookies",
    description: "Help us understand how users interact with our platform to improve our services.",
    required: false,
  },
  {
    id: "marketing",
    name: "Marketing Cookies",
    description: "Used to deliver personalized advertisements and measure ad campaign effectiveness.",
    required: false,
  },
  {
    id: "preferences",
    name: "Preference Cookies",
    description: "Remember your settings and preferences for a better experience.",
    required: false,
  },
]

export function CookiesPage() {
  const { setActivePage, addNotification } = useApp()
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: true,
    marketing: false,
    preferences: true,
  })
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    addNotification({
      title: "Settings Saved",
      message: "Your cookie preferences have been updated.",
      type: "success"
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleAcceptAll = () => {
    setPreferences({
      essential: true,
      analytics: true,
      marketing: true,
      preferences: true,
    })
    handleSave()
  }

  const handleRejectAll = () => {
    setPreferences({
      essential: true,
      analytics: false,
      marketing: false,
      preferences: false,
    })
    handleSave()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setActivePage("main")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Cookie Settings</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        <section className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Cookie className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold">Cookie Settings</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We use cookies to enhance your experience. Manage your preferences below to control which cookies we use.
          </p>
        </section>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button onClick={handleAcceptAll}>Accept All</Button>
          <Button variant="outline" onClick={handleRejectAll}>Reject Optional</Button>
        </div>

        {/* Cookie Categories */}
        <Card className="divide-y divide-border bg-card/50 border-border/50">
          {cookieCategories.map((category) => (
            <div key={category.id} className="p-5 flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold">{category.name}</h4>
                  {category.required && (
                    <span className="text-xs text-primary">Required</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </div>
              <Switch
                checked={preferences[category.id as keyof typeof preferences]}
                onCheckedChange={(checked) => 
                  !category.required && setPreferences({ ...preferences, [category.id]: checked })
                }
                disabled={category.required}
              />
            </div>
          ))}
        </Card>

        {/* Save Button */}
        <div className="flex justify-center">
          <Button size="lg" onClick={handleSave} className="min-w-[200px]">
            {saved ? (
              <>
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Saved!
              </>
            ) : (
              "Save Preferences"
            )}
          </Button>
        </div>

        {/* Info */}
        <Card className="p-6 bg-card/50 border-border/50">
          <h3 className="font-semibold mb-4">About Cookies</h3>
          <div className="space-y-4 text-sm text-muted-foreground">
            <p>
              Cookies are small text files stored on your device when you visit our platform. They help us provide you with a better experience by remembering your preferences and understanding how you use our services.
            </p>
            <p>
              You can change your cookie preferences at any time by returning to this page. Note that disabling certain cookies may affect the functionality of our platform.
            </p>
            <p>
              For more information about how we use cookies and handle your data, please review our{" "}
              <button onClick={() => setActivePage("privacy")} className="text-primary hover:underline">
                Privacy Policy
              </button>.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
