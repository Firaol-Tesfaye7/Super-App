"use client"

import { useState } from "react"
import { useApp, CareerPosting } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { ArrowLeft, Briefcase, MapPin, Clock, Check, Upload, Sparkles, Heart, Zap, Users } from "lucide-react"

const benefits = [
  { icon: Heart, title: "Health Insurance", description: "Comprehensive medical coverage for you and your family" },
  { icon: Zap, title: "Growth Opportunities", description: "Clear career paths and continuous learning programs" },
  { icon: Users, title: "Great Culture", description: "Collaborative environment with talented colleagues" },
  { icon: Sparkles, title: "Flexible Work", description: "Remote options and flexible working hours" },
]

export function CareersPage() {
  const { setActivePage, careerPostings, addNotification } = useApp()
  const [selectedJob, setSelectedJob] = useState<CareerPosting | null>(null)
  const [isApplyOpen, setIsApplyOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    coverLetter: "",
  })

  const handleApply = () => {
    if (!formData.name || !formData.email || !formData.phone) return
    addNotification({
      title: "Application Submitted",
      message: `Your application for ${selectedJob?.title} has been submitted successfully.`,
      type: "success"
    })
    setIsApplyOpen(false)
    setFormData({ name: "", email: "", phone: "", coverLetter: "" })
    setSelectedJob(null)
  }

  const openJobs = careerPostings.filter(job => job.status === "open")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setActivePage("main")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Careers</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        {/* Hero */}
        <section className="text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Build the Future of
            <span className="text-primary"> Ethiopia&apos;s Digital Economy</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our team of innovators, problem-solvers, and dreamers working to transform how millions of Ethiopians access essential services.
          </p>
          <Badge variant="secondary" className="text-base px-4 py-2">
            {openJobs.length} Open Positions
          </Badge>
        </section>

        {/* Benefits */}
        <section className="grid md:grid-cols-4 gap-4">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="p-5 bg-card/50 border-border/50 text-center">
              <benefit.icon className="h-8 w-8 text-primary mx-auto mb-3" />
              <h4 className="font-semibold mb-1">{benefit.title}</h4>
              <p className="text-xs text-muted-foreground">{benefit.description}</p>
            </Card>
          ))}
        </section>

        {/* Job Listings */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold">Open Positions</h3>
          <div className="space-y-4">
            {openJobs.map((job) => (
              <Card 
                key={job.id} 
                className="p-6 bg-card/50 border-border/50 hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => setSelectedJob(job)}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold">{job.title}</h4>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <Button>View Details</Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-12 px-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20">
          <h3 className="text-2xl font-bold mb-4">Don&apos;t See a Perfect Fit?</h3>
          <p className="text-muted-foreground mb-6">
            We&apos;re always looking for talented individuals. Send us your resume and we&apos;ll keep you in mind for future opportunities.
          </p>
          <Button variant="outline" onClick={() => setActivePage("contact")}>Contact Us</Button>
        </section>
      </div>

      {/* Job Detail Dialog */}
      <Dialog open={!!selectedJob && !isApplyOpen} onOpenChange={(open) => !open && setSelectedJob(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedJob && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedJob.title}</DialogTitle>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Badge variant="secondary">{selectedJob.department}</Badge>
                  <Badge variant="outline">{selectedJob.location}</Badge>
                  <Badge variant="outline">{selectedJob.type}</Badge>
                </div>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div>
                  <h4 className="font-semibold mb-2">About the Role</h4>
                  <p className="text-muted-foreground">{selectedJob.description}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Requirements</h4>
                  <ul className="space-y-2">
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Benefits</h4>
                  <ul className="space-y-2">
                    {selectedJob.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <Check className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedJob(null)}>Close</Button>
                <Button onClick={() => setIsApplyOpen(true)}>Apply Now</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Apply Dialog */}
      <Dialog open={isApplyOpen} onOpenChange={setIsApplyOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Apply for {selectedJob?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Full Name *</Label>
              <Input 
                value={formData.name} 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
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
            <div className="space-y-2">
              <Label>Phone *</Label>
              <Input 
                value={formData.phone} 
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+251 9XX XXX XXX"
              />
            </div>
            <div className="space-y-2">
              <Label>Resume/CV</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary/50 transition-colors">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground mt-1">PDF, DOC up to 5MB</p>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Cover Letter (Optional)</Label>
              <Textarea 
                value={formData.coverLetter} 
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                placeholder="Tell us why you'd be a great fit..."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsApplyOpen(false)}>Cancel</Button>
            <Button onClick={handleApply}>Submit Application</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
