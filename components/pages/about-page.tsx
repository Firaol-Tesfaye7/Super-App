"use client"

import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Target, Eye, Heart, Users, Sparkles, Globe, Shield, Zap } from "lucide-react"

const stats = [
  { label: "Active Users", value: "500K+" },
  { label: "Partner Businesses", value: "10K+" },
  { label: "Cities Covered", value: "50+" },
  { label: "Daily Orders", value: "100K+" },
]

const values = [
  { icon: Heart, title: "Customer First", description: "Every decision we make starts with our customers' needs and ends with their satisfaction." },
  { icon: Shield, title: "Trust & Safety", description: "We maintain the highest standards of security and reliability in all our services." },
  { icon: Zap, title: "Innovation", description: "We continuously evolve our platform to deliver cutting-edge solutions." },
  { icon: Globe, title: "Local Impact", description: "We're committed to empowering Ethiopian businesses and communities." },
]

const team = [
  { name: "Kidus Alemayehu", role: "CEO & Founder", image: "/api/placeholder/150/150" },
  { name: "Meron Tadesse", role: "CTO", image: "/api/placeholder/150/150" },
  { name: "Dawit Bekele", role: "COO", image: "/api/placeholder/150/150" },
  { name: "Helen Gebre", role: "Head of Marketing", image: "/api/placeholder/150/150" },
]

export function AboutPage() {
  const { setActivePage } = useApp()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setActivePage("main")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">About Us</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-16">
        {/* Hero */}
        <section className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            Ethiopia&apos;s Leading Super App
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Transforming How Ethiopia
            <span className="text-primary"> Connects & Transacts</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            SuperApp brings together food delivery, marketplace, transport, jobs, local services, healthcare, and education into one powerful platform, making everyday life easier for millions of Ethiopians.
          </p>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6 text-center bg-card/50 border-border/50">
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </Card>
          ))}
        </section>

        {/* Mission & Vision */}
        <section className="grid md:grid-cols-2 gap-6">
          <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-primary/20">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Our Mission</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              To empower every Ethiopian with seamless access to essential services through innovative technology, creating opportunities for businesses and convenience for consumers.
            </p>
          </Card>
          <Card className="p-8 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-emerald-500/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-emerald-500/20">
                <Eye className="h-6 w-6 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold">Our Vision</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              To become Africa&apos;s most trusted super app, setting the standard for digital services and creating a connected ecosystem that drives economic growth across the continent.
            </p>
          </Card>
        </section>

        {/* Values */}
        <section className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">Our Core Values</h3>
            <p className="text-muted-foreground">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((value) => (
              <Card key={value.title} className="p-6 bg-card/50 border-border/50 hover:border-primary/50 transition-colors">
                <value.icon className="h-8 w-8 text-primary mb-4" />
                <h4 className="font-semibold mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">Leadership Team</h3>
            <p className="text-muted-foreground">The people driving our vision forward</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4">
                  <Users className="h-10 w-10 text-primary/50" />
                </div>
                <h4 className="font-semibold">{member.name}</h4>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-12 px-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20">
          <h3 className="text-2xl font-bold mb-4">Join Our Journey</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Be part of Ethiopia&apos;s digital transformation. Whether you&apos;re a customer, business partner, or job seeker, there&apos;s a place for you at SuperApp.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button onClick={() => setActivePage("careers")}>View Careers</Button>
            <Button variant="outline" onClick={() => setActivePage("contact")}>Contact Us</Button>
          </div>
        </section>
      </div>
    </div>
  )
}
