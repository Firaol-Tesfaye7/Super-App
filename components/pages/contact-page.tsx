"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from "lucide-react"

const contactMethods = [
  { icon: Mail, title: "Email", value: "hello@superapp.et", description: "We'll respond within 24 hours" },
  { icon: Phone, title: "Phone", value: "+251 911 000 000", description: "Mon-Sat, 8AM - 8PM" },
  { icon: MapPin, title: "Office", value: "Bole Road, Addis Ababa", description: "Visit us anytime" },
  { icon: Clock, title: "Support Hours", value: "24/7", description: "Always here to help" },
]

export function ContactPage() {
  const { setActivePage, addMessage } = useApp()
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    type: "general",
    subject: "",
    message: "",
  })

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.subject || !formData.message) return
    
    addMessage({
      senderName: formData.name,
      senderEmail: formData.email,
      senderPhone: formData.phone,
      recipientType: "admin",
      subject: formData.subject,
      message: formData.message,
      type: formData.type as "general" | "support" | "inquiry" | "complaint" | "partnership",
    })
    
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setActivePage("main")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold">Contact Us</h1>
          </div>
        </div>
        <div className="max-w-lg mx-auto px-4 py-24 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Message Sent!</h2>
          <p className="text-muted-foreground mb-8">
            Thank you for contacting us. Our team will review your message and get back to you within 24 hours.
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="outline" onClick={() => setActivePage("main")}>Go Home</Button>
            <Button onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", phone: "", type: "general", subject: "", message: "" }); }}>
              Send Another
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setActivePage("main")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Contact Us</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        {/* Hero */}
        <section className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a question, feedback, or partnership inquiry? We&apos;d love to hear from you.
          </p>
        </section>

        {/* Contact Methods */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {contactMethods.map((method) => (
            <Card key={method.title} className="p-5 bg-card/50 border-border/50 text-center">
              <method.icon className="h-8 w-8 text-primary mx-auto mb-3" />
              <h4 className="font-semibold text-sm mb-1">{method.title}</h4>
              <p className="text-sm font-medium">{method.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{method.description}</p>
            </Card>
          ))}
        </div>

        {/* Contact Form */}
        <div className="grid md:grid-cols-5 gap-8">
          <Card className="md:col-span-3 p-6 md:p-8 bg-card/50 border-border/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10">
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Send us a Message</h3>
                <p className="text-sm text-muted-foreground">Fill out the form below</p>
              </div>
            </div>
            
            <div className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name *</Label>
                  <Input 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email *</Label>
                  <Input 
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+251 9XX XXX XXX"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Inquiry Type</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="support">Support Request</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                      <SelectItem value="complaint">Complaint</SelectItem>
                      <SelectItem value="inquiry">Product Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Subject *</Label>
                <Input 
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="What is this about?"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Message *</Label>
                <Textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us more about your inquiry..."
                  rows={5}
                />
              </div>
              
              <Button className="w-full" size="lg" onClick={handleSubmit}>
                <Send className="h-4 w-4 mr-2" />
                Send Message
              </Button>
            </div>
          </Card>

          {/* Map / Info */}
          <div className="md:col-span-2 space-y-4">
            <Card className="aspect-square bg-card/50 border-border/50 flex items-center justify-center">
              <div className="text-center p-6">
                <MapPin className="h-12 w-12 text-primary/30 mx-auto mb-4" />
                <p className="font-semibold">Bole Road</p>
                <p className="text-sm text-muted-foreground">Addis Ababa, Ethiopia</p>
              </div>
            </Card>
            <Card className="p-5 bg-card/50 border-border/50">
              <h4 className="font-semibold mb-3">Business Hours</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span>8:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
