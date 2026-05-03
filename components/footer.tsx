"use client"

import { useApp, Module } from "@/lib/app-context"
import {
  UtensilsCrossed,
  ShoppingBag,
  Bus,
  Briefcase,
  Wrench,
  Heart,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Sparkles,
} from "lucide-react"

const services: { id: Module; label: string; icon: React.ElementType }[] = [
  { id: "food", label: "Food Delivery", icon: UtensilsCrossed },
  { id: "market", label: "Marketplace", icon: ShoppingBag },
  { id: "transport", label: "Transport", icon: Bus },
  { id: "jobs", label: "Jobs & Freelance", icon: Briefcase },
  { id: "services", label: "Local Services", icon: Wrench },
  { id: "health", label: "Health", icon: Heart },
  { id: "education", label: "Education", icon: GraduationCap },
]

import { Page } from "@/lib/app-context"

const company: { label: string; page: Page }[] = [
  { label: "About Us", page: "about" },
  { label: "Careers", page: "careers" },
  { label: "Press", page: "press" },
  { label: "Blog", page: "blog" },
  { label: "Contact", page: "contact" },
]

const support: { label: string; page: Page }[] = [
  { label: "Help Center", page: "help" },
  { label: "Safety", page: "safety" },
  { label: "Terms of Service", page: "terms" },
  { label: "Privacy Policy", page: "privacy" },
  { label: "Cookie Settings", page: "cookies" },
]

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  const { activeModule, setActiveModule, setActivePage } = useApp()

  if (activeModule === "admin") return null

  return (
    <footer className="bg-card/50 border-t border-border/50 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">SuperApp</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Ethiopia&apos;s leading super app bringing together all essential services in one powerful platform.
            </p>
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="mailto:hello@superapp.et" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="h-4 w-4" />
                hello@superapp.et
              </a>
              <a href="tel:+251911000000" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="h-4 w-4" />
                +251 911 000 000
              </a>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Bole Road, Addis Ababa, Ethiopia</span>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Services</h3>
            <ul className="space-y-2.5">
              {services.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => setActiveModule(service.id)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <service.icon className="h-3.5 w-3.5" />
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* More Services */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">More</h3>
            <ul className="space-y-2.5">
              {services.slice(4).map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => setActiveModule(service.id)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <service.icon className="h-3.5 w-3.5" />
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Company</h3>
            <ul className="space-y-2.5">
              {company.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => setActivePage(item.page)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Support</h3>
            <ul className="space-y-2.5">
              {support.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => setActivePage(item.page)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Download App Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 border-t border-border/50">
          <div>
            <h3 className="font-semibold mb-1">Download the App</h3>
            <p className="text-sm text-muted-foreground">Get the best experience on mobile</p>
          </div>
          <div className="flex gap-3">
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-2.5 bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <div className="text-left">
                <p className="text-[10px] leading-none opacity-80">Download on the</p>
                <p className="text-sm font-semibold leading-tight">App Store</p>
              </div>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-2.5 bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
              </svg>
              <div className="text-left">
                <p className="text-[10px] leading-none opacity-80">Get it on</p>
                <p className="text-sm font-semibold leading-tight">Google Play</p>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} SuperApp. All rights reserved.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-1">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
