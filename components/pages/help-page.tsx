"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, ChevronDown, ChevronUp, HelpCircle, ShoppingBag, CreditCard, Truck, Shield, User, MessageSquare } from "lucide-react"

const categories = [
  { id: "all", label: "All Topics", icon: HelpCircle },
  { id: "Account", label: "Account", icon: User },
  { id: "Orders", label: "Orders", icon: ShoppingBag },
  { id: "Payments", label: "Payments", icon: CreditCard },
  { id: "Marketplace", label: "Marketplace", icon: Truck },
  { id: "Security", label: "Security", icon: Shield },
  { id: "Support", label: "Support", icon: MessageSquare },
]

export function HelpPage() {
  const { setActivePage, faqs } = useApp()
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory
    const matchesSearch = searchQuery === "" || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setActivePage("main")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Help Center</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        <section className="text-center space-y-6 py-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            How can we <span className="text-primary">help</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Search our help center or browse categories below to find the answers you need.
          </p>
          
          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for help..."
              className="pl-12 h-12 text-lg"
            />
          </div>
        </section>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category.id)}
              className="gap-2"
            >
              <category.icon className="h-4 w-4" />
              {category.label}
            </Button>
          ))}
        </div>

        {/* FAQs */}
        <section className="space-y-4">
          <h3 className="text-xl font-semibold">
            Frequently Asked Questions
            <span className="text-muted-foreground font-normal text-sm ml-2">
              ({filteredFaqs.length} results)
            </span>
          </h3>
          
          {filteredFaqs.length === 0 ? (
            <Card className="p-8 text-center bg-card/50 border-border/50">
              <HelpCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h4 className="font-semibold mb-2">No results found</h4>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search or browse different categories.
              </p>
              <Button variant="outline" onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}>
                Clear Filters
              </Button>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq) => (
                <Card 
                  key={faq.id}
                  className="bg-card/50 border-border/50 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                    className="w-full p-5 flex items-start justify-between gap-4 text-left hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="text-xs text-primary mb-1">{faq.category}</p>
                      <h4 className="font-semibold">{faq.question}</h4>
                    </div>
                    {expandedFaq === faq.id ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === faq.id && (
                    <div className="px-5 pb-5 pt-0">
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* Still Need Help */}
        <section className="py-12 px-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20 text-center">
          <h3 className="text-2xl font-bold mb-4">Still Need Help?</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Can&apos;t find what you&apos;re looking for? Our support team is ready to assist you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button onClick={() => setActivePage("contact")}>Contact Support</Button>
            <Button variant="outline">
              <MessageSquare className="h-4 w-4 mr-2" />
              Live Chat
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
