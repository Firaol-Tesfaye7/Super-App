"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Building2,
  User,
  Hammer,
  ChevronRight,
  Star,
  Calendar,
  CheckCircle,
  Send,
  Upload,
  FileText,
  Phone,
  Mail,
  ArrowLeft,
  X,
} from "lucide-react"

const companyJobs = [
  { 
    id: "j1",
    title: "Software Engineer",
    company: "Ethio Telecom",
    logo: "/placeholder.svg?height=50&width=50",
    location: "Addis Ababa",
    type: "Full-time",
    salary: "25,000 - 35,000 ETB",
    posted: "2 days ago",
    applicants: 45,
    description: "We are looking for an experienced software engineer to join our team...",
    requirements: ["5+ years experience", "React/Node.js", "Cloud platforms"],
  },
  { 
    id: "j2",
    title: "Marketing Manager",
    company: "Awash Bank",
    logo: "/placeholder.svg?height=50&width=50",
    location: "Addis Ababa",
    type: "Full-time",
    salary: "30,000 - 40,000 ETB",
    posted: "1 day ago",
    applicants: 32,
    description: "Lead our marketing initiatives and brand strategy...",
    requirements: ["Marketing degree", "5+ years experience", "Team leadership"],
  },
  { 
    id: "j3",
    title: "Accountant",
    company: "Ethiopian Airlines",
    logo: "/placeholder.svg?height=50&width=50",
    location: "Addis Ababa",
    type: "Full-time",
    salary: "20,000 - 28,000 ETB",
    posted: "3 days ago",
    applicants: 78,
    description: "Handle financial reporting and accounting tasks...",
    requirements: ["Accounting degree", "CPA preferred", "QuickBooks"],
  },
]

const freelancers = [
  { 
    id: "f1",
    name: "Abebe Bekele",
    title: "Full Stack Developer",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.9,
    reviews: 56,
    hourlyRate: 500,
    skills: ["React", "Node.js", "Python", "AWS"],
    completedJobs: 89,
    description: "Experienced developer with 7+ years in web and mobile development.",
  },
  { 
    id: "f2",
    name: "Sara Mekonnen",
    title: "Graphic Designer",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.8,
    reviews: 42,
    hourlyRate: 350,
    skills: ["Photoshop", "Illustrator", "UI/UX", "Branding"],
    completedJobs: 65,
    description: "Creative designer specializing in brand identity and digital design.",
  },
  { 
    id: "f3",
    name: "Dawit Haile",
    title: "Content Writer",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 4.7,
    reviews: 38,
    hourlyRate: 250,
    skills: ["Copywriting", "SEO", "Blog Writing", "Technical Writing"],
    completedJobs: 120,
    description: "Professional writer delivering engaging content for various industries.",
  },
]

const dailyJobs = [
  { 
    id: "d1",
    title: "Construction Helper",
    location: "Bole, Addis Ababa",
    payment: "800 ETB/day",
    duration: "1 day",
    urgency: "Today",
    employer: "ABC Construction",
    spots: 5,
  },
  { 
    id: "d2",
    title: "Farm Worker",
    location: "Bishoftu",
    payment: "600 ETB/day",
    duration: "3 days",
    urgency: "Tomorrow",
    employer: "Green Farms Ltd",
    spots: 10,
  },
  { 
    id: "d3",
    title: "Moving Helper",
    location: "Kazanchis, Addis Ababa",
    payment: "700 ETB/day",
    duration: "1 day",
    urgency: "Today",
    employer: "Quick Movers",
    spots: 3,
  },
  { 
    id: "d4",
    title: "Event Staff",
    location: "Meskel Square",
    payment: "1000 ETB/day",
    duration: "1 day",
    urgency: "This Weekend",
    employer: "Events Ethiopia",
    spots: 20,
  },
]

type Application = {
  jobId: string
  jobTitle: string
  company: string
  fullName: string
  email: string
  phone: string
  coverLetter: string
  resumeName: string
  appliedAt: Date
  status: "pending" | "reviewed" | "shortlisted" | "rejected"
}

export function JobsModule() {
  const { searchQuery, addNotification, setIsContactOpen, setContactTarget, addOrder } = useApp()
  const [activeTab, setActiveTab] = useState("company")
  const [selectedJob, setSelectedJob] = useState<typeof companyJobs[0] | null>(null)
  const [selectedFreelancer, setSelectedFreelancer] = useState<typeof freelancers[0] | null>(null)
  const [savedJobs, setSavedJobs] = useState<string[]>([])
  const [appliedJobs, setAppliedJobs] = useState<string[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [applicationData, setApplicationData] = useState({
    fullName: "",
    email: "",
    phone: "",
    coverLetter: "",
    resumeName: "",
  })

  const handleSaveJob = (jobId: string) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(prev => prev.filter(id => id !== jobId))
      addNotification({
        title: "Job Removed",
        message: "Job has been removed from your saved jobs.",
        type: "info",
      })
    } else {
      setSavedJobs(prev => [...prev, jobId])
      addNotification({
        title: "Job Saved",
        message: "Job has been saved to your profile.",
        type: "success",
      })
    }
  }

  const handleApplyJob = () => {
    setShowApplicationForm(true)
  }

  const handleSubmitApplication = (job: typeof companyJobs[0]) => {
    if (!applicationData.fullName || !applicationData.email || !applicationData.phone) {
      addNotification({
        title: "Missing Information",
        message: "Please fill in all required fields.",
        type: "error",
      })
      return
    }

    const newApplication: Application = {
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      fullName: applicationData.fullName,
      email: applicationData.email,
      phone: applicationData.phone,
      coverLetter: applicationData.coverLetter,
      resumeName: applicationData.resumeName || "No resume uploaded",
      appliedAt: new Date(),
      status: "pending",
    }

    setApplications(prev => [...prev, newApplication])
    setAppliedJobs(prev => [...prev, job.id])
    setShowApplicationForm(false)
    setApplicationData({
      fullName: "",
      email: "",
      phone: "",
      coverLetter: "",
      resumeName: "",
    })

    addNotification({
      title: "Application Submitted!",
      message: `Your application for ${job.title} at ${job.company} has been submitted successfully.`,
      type: "success",
    })
  }

  const handleHireFreelancer = (freelancer: typeof freelancers[0]) => {
    setContactTarget({ type: "service_provider", id: freelancer.id, name: freelancer.name })
    setIsContactOpen(true)
  }

  const handleApplyDailyJob = (job: typeof dailyJobs[0]) => {
    addNotification({
      title: "Application Sent!",
      message: `You have applied for ${job.title}. The employer will contact you soon.`,
      type: "success",
    })
  }

  const filteredCompanyJobs = companyJobs.filter(job =>
    !searchQuery ||
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.type.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredFreelancers = freelancers.filter(f =>
    !searchQuery ||
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const filteredDailyJobs = dailyJobs.filter(job =>
    !searchQuery ||
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="pb-24">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full px-4 py-2 bg-transparent justify-start gap-2">
          <TabsTrigger value="company" className="rounded-full data-[state=active]:bg-jobs data-[state=active]:text-jobs-foreground">
            <Building2 className="w-4 h-4 mr-2" />
            Company Jobs
          </TabsTrigger>
          <TabsTrigger value="freelance" className="rounded-full data-[state=active]:bg-jobs data-[state=active]:text-jobs-foreground">
            <User className="w-4 h-4 mr-2" />
            Freelance
          </TabsTrigger>
          <TabsTrigger value="daily" className="rounded-full data-[state=active]:bg-jobs data-[state=active]:text-jobs-foreground">
            <Hammer className="w-4 h-4 mr-2" />
            Daily Labor
          </TabsTrigger>
          <TabsTrigger value="applications" className="rounded-full data-[state=active]:bg-jobs data-[state=active]:text-jobs-foreground">
            <FileText className="w-4 h-4 mr-2" />
            My Applications
          </TabsTrigger>
        </TabsList>

        {/* Company Jobs */}
        <TabsContent value="company" className="px-4 mt-2">
          <div className="space-y-3">
            {filteredCompanyJobs.map((job) => (
              <Card 
                key={job.id}
                className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setSelectedJob(job)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <img 
                      src={job.logo} 
                      alt={job.company}
                      className="w-12 h-12 rounded-lg bg-muted"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{job.title}</h3>
                      <p className="text-muted-foreground text-sm">{job.company}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge variant="secondary" className="text-xs">
                          <MapPin className="w-3 h-3 mr-1" />
                          {job.location}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          <Briefcase className="w-3 h-3 mr-1" />
                          {job.type}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="font-semibold text-jobs">{job.salary}</span>
                        <span className="text-xs text-muted-foreground">{job.posted}</span>
                      </div>
                      <div className="flex gap-2 mt-3 pt-3 border-t">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedJob(job)
                          }}
                        >
                          View Details
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-jobs text-jobs-foreground hover:bg-jobs/90"
                          disabled={appliedJobs.includes(job.id)}
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedJob(job)
                            setShowApplicationForm(true)
                          }}
                        >
                          <Send className="w-3 h-3 mr-1" />
                          {appliedJobs.includes(job.id) ? "Applied" : "Apply Now"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* My Applications */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-3">My Applications</h2>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center text-muted-foreground">
                <Briefcase className="w-12 h-12 mx-auto opacity-50" />
                <p className="mt-2">No applications yet</p>
                <p className="text-sm">Start applying to jobs above</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Freelance */}
        <TabsContent value="freelance" className="px-4 mt-2">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-4">
            {["All", "Developers", "Designers", "Writers", "Marketing", "Video"].map((cat) => (
              <Button
                key={cat}
                variant="outline"
                size="sm"
                className="rounded-full whitespace-nowrap"
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredFreelancers.map((freelancer) => (
              <Card 
                key={freelancer.id}
                className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setSelectedFreelancer(freelancer)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-14 h-14">
                      <AvatarImage src={freelancer.avatar} />
                      <AvatarFallback>{freelancer.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{freelancer.name}</h3>
                          <p className="text-muted-foreground text-sm">{freelancer.title}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-jobs">{freelancer.hourlyRate} ETB/hr</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 mt-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{freelancer.rating}</span>
                          <span className="text-muted-foreground">({freelancer.reviews})</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <CheckCircle className="w-4 h-4" />
                          <span>{freelancer.completedJobs} jobs</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {freelancer.skills.slice(0, 4).map((skill, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Post a Job */}
          <Card className="mt-6 border-0 bg-jobs/5">
            <CardContent className="p-4">
              <h3 className="font-semibold">Need to hire a freelancer?</h3>
              <p className="text-sm text-muted-foreground mt-1">Post a job and get proposals from skilled professionals</p>
              <Button className="mt-3 bg-jobs text-jobs-foreground hover:bg-jobs/90">
                Post a Job
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Daily Labor */}
        <TabsContent value="daily" className="px-4 mt-2">
          <div className="space-y-3">
            {filteredDailyJobs.map((job) => (
              <Card 
                key={job.id}
                className="border-0 shadow-md hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-jobs/10 flex items-center justify-center">
                        <Hammer className="w-5 h-5 text-jobs" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{job.title}</h3>
                        <p className="text-muted-foreground text-sm">{job.employer}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Badge variant="secondary" className="text-xs">
                            <MapPin className="w-3 h-3 mr-1" />
                            {job.location}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            <Clock className="w-3 h-3 mr-1" />
                            {job.duration}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Badge className={cn(
                      "text-xs",
                      job.urgency === "Today" && "bg-accent text-accent-foreground"
                    )}>
                      {job.urgency}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t">
                    <div>
                      <span className="font-bold text-jobs">{job.payment}</span>
                      <span className="text-sm text-muted-foreground ml-2">{job.spots} spots left</span>
                    </div>
                    <Button 
                      size="sm" 
                      className="bg-jobs text-jobs-foreground hover:bg-jobs/90"
                      disabled={appliedJobs.includes(job.id)}
                      onClick={() => handleApplyDailyJob(job)}
                    >
                      <Send className="w-3 h-3 mr-1" />
                      {appliedJobs.includes(job.id) ? "Applied" : "Submit Application"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Become a Worker */}
          <Card className="mt-6 border-0 bg-jobs/5">
            <CardContent className="p-4">
              <h3 className="font-semibold">Looking for daily work?</h3>
              <p className="text-sm text-muted-foreground mt-1">Create a worker profile and get matched with jobs instantly</p>
              <Button className="mt-3 bg-jobs text-jobs-foreground hover:bg-jobs/90">
                Create Worker Profile
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* My Applications Tab */}
        <TabsContent value="applications" className="px-4 mt-2">
          <h2 className="text-lg font-semibold mb-3">My Job Applications</h2>
          {applications.length === 0 ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8 text-center text-muted-foreground">
                <FileText className="w-16 h-16 mx-auto opacity-50" />
                <p className="mt-4 font-medium">No applications yet</p>
                <p className="text-sm mt-1">Start applying to jobs to track your applications here</p>
                <Button 
                  className="mt-4 bg-jobs text-jobs-foreground hover:bg-jobs/90"
                  onClick={() => setActiveTab("company")}
                >
                  Browse Jobs
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {applications.map((app) => (
                <Card key={app.jobId + app.appliedAt.toString()} className="border-0 shadow-md">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{app.jobTitle}</h3>
                        <p className="text-sm text-muted-foreground">{app.company}</p>
                      </div>
                      <Badge className={cn(
                        "text-xs",
                        app.status === "pending" ? "bg-yellow-500/10 text-yellow-600 border-yellow-500/30" :
                        app.status === "reviewed" ? "bg-blue-500/10 text-blue-600 border-blue-500/30" :
                        app.status === "shortlisted" ? "bg-green-500/10 text-green-600 border-green-500/30" :
                        "bg-red-500/10 text-red-600 border-red-500/30"
                      )}>
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </Badge>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span>{app.fullName}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{app.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{app.phone}</span>
                      </div>
                      {app.resumeName && (
                        <div className="flex items-center gap-2 text-sm">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                          <span>{app.resumeName}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                      <span>Applied {app.appliedAt.toLocaleDateString()}</span>
                      <span>Ref: APP-{app.jobId.toUpperCase()}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Application Tips */}
          <Card className="mt-6 border-0 bg-jobs/5">
            <CardContent className="p-4">
              <h3 className="font-semibold">Tips for Better Applications</h3>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                <li>• Tailor your cover letter to each job</li>
                <li>• Keep your resume up to date</li>
                <li>• Follow up after 1-2 weeks if no response</li>
                <li>• Research the company before applying</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Job Detail Sheet */}
      {selectedJob && (
        <div className="fixed inset-0 bg-background z-50 overflow-y-auto">
          <div className="p-4">
            <Button variant="ghost" onClick={() => setSelectedJob(null)} className="mb-4">
              ← Back
            </Button>
            <div className="flex items-start gap-3">
              <img 
                src={selectedJob.logo} 
                alt={selectedJob.company}
                className="w-16 h-16 rounded-lg bg-muted"
              />
              <div>
                <h1 className="text-xl font-bold">{selectedJob.title}</h1>
                <p className="text-muted-foreground">{selectedJob.company}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="secondary">
                <MapPin className="w-3 h-3 mr-1" />
                {selectedJob.location}
              </Badge>
              <Badge variant="secondary">
                <Briefcase className="w-3 h-3 mr-1" />
                {selectedJob.type}
              </Badge>
              <Badge variant="secondary">
                <DollarSign className="w-3 h-3 mr-1" />
                {selectedJob.salary}
              </Badge>
            </div>

            <Card className="mt-6 border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Job Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{selectedJob.description}</p>
              </CardContent>
            </Card>

            <Card className="mt-4 border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {selectedJob.requirements.map((req, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-jobs" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {!showApplicationForm ? (
              <>
                <div className="mt-6 flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => handleSaveJob(selectedJob.id)}
                  >
                    {savedJobs.includes(selectedJob.id) ? "Saved" : "Save Job"}
                  </Button>
                  <Button 
                    className="flex-1 bg-jobs text-jobs-foreground hover:bg-jobs/90"
                    disabled={appliedJobs.includes(selectedJob.id)}
                    onClick={handleApplyJob}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {appliedJobs.includes(selectedJob.id) ? "Applied" : "Apply Now"}
                  </Button>
                </div>

                {appliedJobs.includes(selectedJob.id) && (
                  <Card className="mt-4 border-0 bg-jobs/5">
                    <CardContent className="p-4 text-center">
                      <CheckCircle className="w-10 h-10 text-jobs mx-auto mb-2" />
                      <p className="font-semibold">Application Submitted!</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        The employer will review your application and contact you soon.
                      </p>
                      <Button 
                        variant="link" 
                        className="mt-2 text-jobs"
                        onClick={() => setActiveTab("applications")}
                      >
                        View My Applications
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              /* Application Form */
              <Card className="mt-6 border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Apply for {selectedJob.title}</CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => setShowApplicationForm(false)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedJob.company}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      placeholder="Enter your full name"
                      value={applicationData.fullName}
                      onChange={(e) => setApplicationData(prev => ({ ...prev, fullName: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        className="pl-10"
                        value={applicationData.email}
                        onChange={(e) => setApplicationData(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+251 9XX XXX XXX"
                        className="pl-10"
                        value={applicationData.phone}
                        onChange={(e) => setApplicationData(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="resume">Resume/CV</Label>
                    <div 
                      className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:border-jobs/50 transition-colors"
                      onClick={() => {
                        setApplicationData(prev => ({ ...prev, resumeName: "My_Resume.pdf" }))
                        addNotification({
                          title: "Resume Uploaded",
                          message: "Your resume has been uploaded successfully.",
                          type: "success",
                        })
                      }}
                    >
                      {applicationData.resumeName ? (
                        <div className="flex items-center justify-center gap-2">
                          <FileText className="w-5 h-5 text-jobs" />
                          <span className="font-medium">{applicationData.resumeName}</span>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              setApplicationData(prev => ({ ...prev, resumeName: "" }))
                            }}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
                          <p className="text-sm text-muted-foreground mt-2">
                            Click to upload your resume (PDF, DOC, DOCX)
                          </p>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
                    <Textarea
                      id="coverLetter"
                      placeholder="Tell the employer why you're the perfect fit for this role..."
                      rows={4}
                      value={applicationData.coverLetter}
                      onChange={(e) => setApplicationData(prev => ({ ...prev, coverLetter: e.target.value }))}
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setShowApplicationForm(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      className="flex-1 bg-jobs text-jobs-foreground hover:bg-jobs/90"
                      onClick={() => handleSubmitApplication(selectedJob)}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Submit Application
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Freelancer Detail Sheet */}
      {selectedFreelancer && (
        <div className="fixed inset-0 bg-background z-50 overflow-y-auto">
          <div className="p-4">
            <Button variant="ghost" onClick={() => setSelectedFreelancer(null)} className="mb-4">
              ← Back
            </Button>
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src={selectedFreelancer.avatar} />
                <AvatarFallback>{selectedFreelancer.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-bold">{selectedFreelancer.name}</h1>
                <p className="text-muted-foreground">{selectedFreelancer.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{selectedFreelancer.rating}</span>
                  <span className="text-muted-foreground">({selectedFreelancer.reviews} reviews)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-jobs">{selectedFreelancer.hourlyRate}</p>
                  <p className="text-sm text-muted-foreground">ETB/hour</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-sm">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-jobs">{selectedFreelancer.completedJobs}</p>
                  <p className="text-sm text-muted-foreground">Jobs Done</p>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-4 border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{selectedFreelancer.description}</p>
              </CardContent>
            </Card>

            <Card className="mt-4 border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {selectedFreelancer.skills.map((skill, i) => (
                    <Badge key={i} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 flex gap-3">
              <Button variant="outline" className="flex-1">
                View Portfolio
              </Button>
<Button 
    className="flex-1 bg-jobs text-jobs-foreground hover:bg-jobs/90"
    onClick={() => handleHireFreelancer(selectedFreelancer)}
  >
    <Send className="w-4 h-4 mr-2" />
    Hire Now
  </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
