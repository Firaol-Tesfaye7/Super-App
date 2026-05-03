"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare, Send, User, Mail, Phone, CheckCircle2 } from "lucide-react"

export function ContactModal() {
  const { isContactOpen, setIsContactOpen, contactTarget, setContactTarget, addMessage } = useApp()
  const [step, setStep] = useState<"form" | "success">("form")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    type: "inquiry" as "general" | "support" | "inquiry" | "complaint" | "partnership",
  })

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) return
    
    addMessage({
      senderName: formData.name,
      senderEmail: formData.email,
      senderPhone: formData.phone,
      recipientType: contactTarget?.type || "admin",
      recipientId: contactTarget?.id,
      recipientName: contactTarget?.name,
      subject: formData.subject || `Message to ${contactTarget?.name || "Support"}`,
      message: formData.message,
      type: formData.type,
    })
    
    setStep("success")
  }

  const handleClose = () => {
    setIsContactOpen(false)
    setContactTarget(null)
    setStep("form")
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      type: "inquiry",
    })
  }

  const getTitle = () => {
    if (!contactTarget) return "Contact Support"
    switch (contactTarget.type) {
      case "admin": return "Contact Support"
      case "seller": return `Contact ${contactTarget.name || "Seller"}`
      case "buyer": return `Contact ${contactTarget.name || "Buyer"}`
      case "service_provider": return `Contact ${contactTarget.name || "Service Provider"}`
      default: return "Send Message"
    }
  }

  return (
    <Dialog open={isContactOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        {step === "form" ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                {getTitle()}
              </DialogTitle>
              <DialogDescription className="sr-only">
                Send a message to get in touch
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              {contactTarget?.name && (
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <p className="text-sm">
                    <span className="text-muted-foreground">To: </span>
                    <span className="font-medium">{contactTarget.name}</span>
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    Your Name *
                  </Label>
                  <Input 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-1">
                    <Phone className="h-3 w-3" />
                    Phone
                  </Label>
                  <Input 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+251..."
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-1">
                  <Mail className="h-3 w-3" />
                  Email *
                </Label>
                <Input 
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                />
              </div>

              {!contactTarget?.name && (
                <div className="space-y-2">
                  <Label>Message Type</Label>
                  <Select 
                    value={formData.type} 
                    onValueChange={(value) => setFormData({ ...formData, type: value as typeof formData.type })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inquiry">Product Inquiry</SelectItem>
                      <SelectItem value="general">General Question</SelectItem>
                      <SelectItem value="support">Support Request</SelectItem>
                      <SelectItem value="complaint">Complaint</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-2">
                <Label>Subject</Label>
                <Input 
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="What's this about?"
                />
              </div>

              <div className="space-y-2">
                <Label>Message *</Label>
                <Textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message here..."
                  rows={4}
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={handleClose}>Cancel</Button>
              <Button onClick={handleSubmit} disabled={!formData.name || !formData.email || !formData.message}>
                <Send className="h-4 w-4 mr-2" />
                Send Message
              </Button>
            </DialogFooter>
          </>
        ) : (
          <div className="py-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-8 w-8 text-emerald-500" />
            </div>
            <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
            <p className="text-muted-foreground mb-6">
              {contactTarget?.name 
                ? `Your message has been sent to ${contactTarget.name}. They will respond soon.`
                : "Your message has been sent to our support team. We'll get back to you within 24 hours."
              }
            </p>
            <Button onClick={handleClose}>Done</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
