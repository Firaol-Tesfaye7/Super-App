"use client"

import { useApp, Page } from "@/lib/app-context"
import { AboutPage } from "./about-page"
import { CareersPage } from "./careers-page"
import { PressPage } from "./press-page"
import { BlogPage } from "./blog-page"
import { ContactPage } from "./contact-page"
import { HelpPage } from "./help-page"
import { SafetyPage } from "./safety-page"
import { TermsPage } from "./terms-page"
import { PrivacyPage } from "./privacy-page"
import { CookiesPage } from "./cookies-page"

const pageComponents: Record<Exclude<Page, "main">, React.ComponentType> = {
  about: AboutPage,
  careers: CareersPage,
  press: PressPage,
  blog: BlogPage,
  contact: ContactPage,
  help: HelpPage,
  safety: SafetyPage,
  terms: TermsPage,
  privacy: PrivacyPage,
  cookies: CookiesPage,
}

export function PageRenderer() {
  const { activePage } = useApp()
  
  if (activePage === "main") return null
  
  const PageComponent = pageComponents[activePage]
  return PageComponent ? <PageComponent /> : null
}
