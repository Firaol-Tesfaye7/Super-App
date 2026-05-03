"use client"

import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, FileText } from "lucide-react"

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: "By accessing or using SuperApp services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. We reserve the right to modify these terms at any time, and your continued use of the platform constitutes acceptance of any changes."
  },
  {
    title: "2. User Accounts",
    content: "You must create an account to access certain features of SuperApp. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate and complete information when creating your account and keep it updated."
  },
  {
    title: "3. Services Description",
    content: "SuperApp provides a platform connecting users with various services including food delivery, marketplace, transportation, job listings, local services, healthcare appointments, and educational courses. We act as an intermediary and are not directly responsible for the quality of third-party services."
  },
  {
    title: "4. User Conduct",
    content: "Users must not: (a) violate any laws or regulations; (b) infringe on intellectual property rights; (c) transmit harmful or offensive content; (d) attempt to gain unauthorized access to our systems; (e) use the platform for fraudulent purposes; or (f) interfere with the proper functioning of the platform."
  },
  {
    title: "5. Payments and Refunds",
    content: "All payments are processed securely through our approved payment partners. Refund policies vary by service type and are subject to the specific terms of each service provider. SuperApp may charge service fees as disclosed at the time of transaction."
  },
  {
    title: "6. Intellectual Property",
    content: "All content, trademarks, and intellectual property on SuperApp are owned by SuperApp Ethiopia PLC or its licensors. Users may not copy, modify, distribute, or create derivative works without express written permission."
  },
  {
    title: "7. Limitation of Liability",
    content: "SuperApp is provided 'as is' without warranties of any kind. We are not liable for any indirect, incidental, or consequential damages arising from your use of the platform. Our total liability shall not exceed the amount you paid to us in the preceding 12 months."
  },
  {
    title: "8. Dispute Resolution",
    content: "Any disputes arising from these terms or your use of SuperApp shall be resolved through binding arbitration in Addis Ababa, Ethiopia, in accordance with Ethiopian law. You waive any right to participate in class action lawsuits."
  },
  {
    title: "9. Termination",
    content: "We may terminate or suspend your account at any time for violations of these terms or for any other reason at our sole discretion. Upon termination, your right to use the platform ceases immediately."
  },
  {
    title: "10. Contact Information",
    content: "For questions about these Terms of Service, please contact us at legal@superapp.et or write to: SuperApp Ethiopia PLC, Bole Road, Addis Ababa, Ethiopia."
  },
]

export function TermsPage() {
  const { setActivePage } = useApp()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setActivePage("main")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Terms of Service</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        <section className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <FileText className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold">Terms of Service</h2>
          <p className="text-muted-foreground">
            Last updated: January 15, 2024
          </p>
        </section>

        {/* Content */}
        <Card className="p-6 md:p-8 bg-card/50 border-border/50">
          <div className="prose prose-sm prose-invert max-w-none">
            <p className="text-muted-foreground mb-8">
              Welcome to SuperApp. These Terms of Service govern your use of our platform and services. Please read them carefully before using our services.
            </p>
            
            {sections.map((section) => (
              <div key={section.title} className="mb-8">
                <h3 className="text-lg font-semibold mb-3">{section.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button variant="outline" onClick={() => setActivePage("privacy")}>Privacy Policy</Button>
          <Button variant="outline" onClick={() => setActivePage("cookies")}>Cookie Settings</Button>
          <Button variant="outline" onClick={() => setActivePage("contact")}>Contact Us</Button>
        </div>
      </div>
    </div>
  )
}
