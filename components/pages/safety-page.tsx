"use client"

import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Shield, Lock, Eye, AlertTriangle, CheckCircle2, Phone, Mail } from "lucide-react"

const safetyFeatures = [
  { icon: Shield, title: "Verified Partners", description: "All merchants and service providers undergo thorough verification before joining our platform." },
  { icon: Lock, title: "Secure Payments", description: "Your payment information is protected with bank-level encryption and never stored on our servers." },
  { icon: Eye, title: "Privacy First", description: "We never share your personal information with third parties without your explicit consent." },
  { icon: CheckCircle2, title: "24/7 Monitoring", description: "Our security team continuously monitors for suspicious activities to keep you safe." },
]

const safetyTips = [
  "Never share your password or OTP with anyone, including SuperApp employees.",
  "Always verify seller ratings and reviews before making purchases.",
  "Use secure payment methods provided within the app.",
  "Report suspicious activities immediately through our support channels.",
  "Keep your app updated to benefit from the latest security features.",
  "Be cautious of phishing attempts - we never ask for sensitive info via email.",
]

export function SafetyPage() {
  const { setActivePage } = useApp()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setActivePage("main")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Safety</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        {/* Hero */}
        <section className="text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
            <Shield className="h-10 w-10 text-emerald-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Your Safety is Our <span className="text-emerald-500">Priority</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;ve built SuperApp with multiple layers of security to ensure you have a safe and trusted experience.
          </p>
        </section>

        {/* Safety Features */}
        <section className="grid md:grid-cols-2 gap-4">
          {safetyFeatures.map((feature) => (
            <Card key={feature.title} className="p-6 bg-card/50 border-border/50">
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/10 h-fit">
                  <feature.icon className="h-6 w-6 text-emerald-500" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </section>

        {/* Safety Tips */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold text-center">Safety Tips</h3>
          <Card className="p-6 md:p-8 bg-card/50 border-border/50">
            <div className="space-y-4">
              {safetyTips.map((tip, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">{tip}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* Report Issue */}
        <section className="py-12 px-8 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-amber-500/10 border border-amber-500/20">
          <div className="max-w-2xl mx-auto text-center">
            <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Report a Safety Concern</h3>
            <p className="text-muted-foreground mb-6">
              If you encounter any suspicious activity or feel unsafe, please report it immediately. Our safety team is available 24/7.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Card className="px-6 py-4 bg-background/50 flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Emergency Line</p>
                  <p className="font-semibold">+251 911 000 911</p>
                </div>
              </Card>
              <Card className="px-6 py-4 bg-background/50 flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Safety Email</p>
                  <p className="font-semibold">safety@superapp.et</p>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
