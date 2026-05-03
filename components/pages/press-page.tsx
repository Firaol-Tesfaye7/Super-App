"use client"

import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Download, ExternalLink, Calendar, Newspaper } from "lucide-react"

const pressReleases = [
  { id: 1, title: "SuperApp Raises $10M Series A to Expand Across Ethiopia", date: "January 15, 2024", category: "Funding" },
  { id: 2, title: "SuperApp Partners with Major Ethiopian Banks for Seamless Payments", date: "December 10, 2023", category: "Partnership" },
  { id: 3, title: "SuperApp Launches Health Services Module", date: "November 5, 2023", category: "Product" },
  { id: 4, title: "SuperApp Reaches 500,000 Active Users Milestone", date: "October 20, 2023", category: "Milestone" },
]

const mediaFeatures = [
  { outlet: "Ethiopian Reporter", title: "How SuperApp is Revolutionizing Digital Services", date: "January 2024" },
  { outlet: "Capital Ethiopia", title: "The Rise of Super Apps in East Africa", date: "December 2023" },
  { outlet: "Addis Fortune", title: "Tech Startup Transforming Urban Life", date: "November 2023" },
]

const brandAssets = [
  { name: "Logo Pack", description: "Primary and secondary logos in various formats", format: "ZIP" },
  { name: "Brand Guidelines", description: "Complete brand identity guidelines", format: "PDF" },
  { name: "Press Kit", description: "Company overview, fact sheet, and executive bios", format: "PDF" },
  { name: "Product Screenshots", description: "High-resolution app screenshots", format: "ZIP" },
]

export function PressPage() {
  const { setActivePage } = useApp()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setActivePage("main")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Press</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        {/* Hero */}
        <section className="text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Press & <span className="text-primary">Media</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get the latest news about SuperApp, download media assets, and find contact information for press inquiries.
          </p>
          <Button onClick={() => setActivePage("contact")}>
            Press Inquiries
          </Button>
        </section>

        {/* Press Releases */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold">Press Releases</h3>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {pressReleases.map((release) => (
              <Card 
                key={release.id}
                className="p-5 bg-card/50 border-border/50 hover:border-primary/50 transition-colors cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">{release.category}</Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {release.date}
                      </span>
                    </div>
                    <h4 className="font-semibold">{release.title}</h4>
                  </div>
                  <Button variant="ghost" size="sm">
                    Read More
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Media Coverage */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold">Media Coverage</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {mediaFeatures.map((feature, i) => (
              <Card key={i} className="p-5 bg-card/50 border-border/50 hover:border-primary/50 transition-colors">
                <Newspaper className="h-8 w-8 text-primary mb-3" />
                <p className="text-xs text-muted-foreground mb-1">{feature.outlet}</p>
                <h4 className="font-semibold mb-2 line-clamp-2">{feature.title}</h4>
                <p className="text-xs text-muted-foreground">{feature.date}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Brand Assets */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold">Brand Assets</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {brandAssets.map((asset, i) => (
              <Card key={i} className="p-5 bg-card/50 border-border/50 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{asset.name}</h4>
                  <p className="text-sm text-muted-foreground">{asset.description}</p>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-1" />
                  {asset.format}
                </Button>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="py-12 px-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Media Contact</h3>
            <p className="text-muted-foreground mb-6">
              For press inquiries, interviews, or additional information, please contact our communications team.
            </p>
            <div className="space-y-2 text-sm">
              <p><strong>Email:</strong> press@superapp.et</p>
              <p><strong>Phone:</strong> +251 911 000 001</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
