"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  BookOpen,
  FileText,
  Play,
  Download,
  Clock,
  Users,
  Star,
  ChevronRight,
  Laptop,
  Briefcase,
  Stethoscope,
  Scale,
  Building2,
  Calculator,
  CheckCircle,
  Award,
} from "lucide-react"

const departments = [
  { id: "cs", name: "Computer Science", icon: Laptop, courses: 45, color: "text-blue-500 bg-blue-500/10" },
  { id: "engineering", name: "Engineering", icon: Building2, courses: 38, color: "text-orange-500 bg-orange-500/10" },
  { id: "business", name: "Business", icon: Briefcase, courses: 32, color: "text-green-500 bg-green-500/10" },
  { id: "health", name: "Health Sciences", icon: Stethoscope, courses: 28, color: "text-red-500 bg-red-500/10" },
  { id: "law", name: "Law", icon: Scale, courses: 24, color: "text-amber-500 bg-amber-500/10" },
  { id: "accounting", name: "Accounting", icon: Calculator, courses: 20, color: "text-cyan-500 bg-cyan-500/10" },
]

const courses = [
  {
    id: "c1",
    title: "Introduction to Programming",
    department: "Computer Science",
    instructor: "Dr. Abebe Bekele",
    duration: "12 weeks",
    students: 1245,
    rating: 4.8,
    image: "/placeholder.svg?height=150&width=300",
    progress: 65,
    enrolled: true,
    lessons: 48,
    completedLessons: 31,
  },
  {
    id: "c2",
    title: "Data Structures & Algorithms",
    department: "Computer Science",
    instructor: "Dr. Sara Mekonnen",
    duration: "10 weeks",
    students: 892,
    rating: 4.9,
    image: "/placeholder.svg?height=150&width=300",
    progress: 0,
    enrolled: false,
    lessons: 36,
    completedLessons: 0,
  },
  {
    id: "c3",
    title: "Business Management",
    department: "Business",
    instructor: "Prof. Yohannes Tadesse",
    duration: "8 weeks",
    students: 678,
    rating: 4.6,
    image: "/placeholder.svg?height=150&width=300",
    progress: 30,
    enrolled: true,
    lessons: 24,
    completedLessons: 7,
  },
  {
    id: "c4",
    title: "Civil Engineering Basics",
    department: "Engineering",
    instructor: "Dr. Kebede Alemu",
    duration: "14 weeks",
    students: 456,
    rating: 4.7,
    image: "/placeholder.svg?height=150&width=300",
    progress: 0,
    enrolled: false,
    lessons: 52,
    completedLessons: 0,
  },
]

const materials = [
  { id: "mat1", title: "Python Programming Guide", type: "PDF", size: "2.4 MB", downloads: 3456, department: "Computer Science" },
  { id: "mat2", title: "Calculus Lecture Notes", type: "PDF", size: "5.1 MB", downloads: 2891, department: "Engineering" },
  { id: "mat3", title: "Accounting Principles", type: "PDF", size: "3.8 MB", downloads: 1567, department: "Accounting" },
  { id: "mat4", title: "Ethiopian Civil Code", type: "PDF", size: "8.2 MB", downloads: 987, department: "Law" },
  { id: "mat5", title: "Anatomy Basics", type: "PDF", size: "12.5 MB", downloads: 2134, department: "Health Sciences" },
  { id: "mat6", title: "Marketing Fundamentals", type: "PDF", size: "1.9 MB", downloads: 1876, department: "Business" },
]

const examPreps = [
  { id: "e1", title: "Exit Exam - Computer Science", questions: 150, duration: "3 hours", difficulty: "Hard" },
  { id: "e2", title: "Exit Exam - Engineering", questions: 120, duration: "2.5 hours", difficulty: "Hard" },
  { id: "e3", title: "National Exam Practice", questions: 200, duration: "4 hours", difficulty: "Medium" },
]

export function EducationModule() {
  const { searchQuery, addNotification, addToCart, setIsCheckoutOpen } = useApp()
  const [activeTab, setActiveTab] = useState("courses")
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null)
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null)
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([])
  const [startedExams, setStartedExams] = useState<string[]>([])

  const handleEnrollCourse = (course: typeof courses[0]) => {
    if (course.price === 0) {
      setEnrolledCourses(prev => [...prev, course.id])
      addNotification({
        title: "Enrolled Successfully!",
        message: `You have been enrolled in ${course.title}. Start learning now!`,
        type: "success",
      })
    } else {
      addToCart({
        id: `course-${course.id}`,
        name: course.title,
        price: course.price,
        image: course.image,
        module: "education",
      })
      setIsCheckoutOpen(true)
    }
  }

  const handleStartExam = (exam: typeof examPreps[0]) => {
    setStartedExams(prev => [...prev, exam.id])
    addNotification({
      title: "Practice Test Started",
      message: `Good luck with your ${exam.title} practice test!`,
      type: "info",
    })
  }

  const handleDownloadMaterial = (material: typeof materials[0]) => {
    addNotification({
      title: "Download Started",
      message: `${material.title} is being downloaded.`,
      type: "success",
    })
  }

  const filteredCourses = courses.filter(c => {
    const matchesDepartment = !selectedDepartment || c.department === departments.find(d => d.id === selectedDepartment)?.name
    const matchesSearch = !searchQuery ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.department.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesDepartment && matchesSearch
  })

  const filteredMaterials = materials.filter(m =>
    !searchQuery ||
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.department.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredExams = examPreps.filter(e =>
    !searchQuery ||
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.difficulty.toLowerCase().includes(searchQuery.toLowerCase())
  )

if (selectedCourse) {
    return (
      <CourseDetail 
        course={selectedCourse} 
        onBack={() => setSelectedCourse(null)}
        onEnroll={handleEnrollCourse}
        isEnrolled={enrolledCourses.includes(selectedCourse.id)}
      />
    )
  }

  return (
    <div className="pb-24">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full px-4 py-2 bg-transparent justify-start gap-2 overflow-x-auto">
          <TabsTrigger value="courses" className="rounded-full data-[state=active]:bg-education data-[state=active]:text-education-foreground">
            <BookOpen className="w-4 h-4 mr-2" />
            Courses
          </TabsTrigger>
          <TabsTrigger value="materials" className="rounded-full data-[state=active]:bg-education data-[state=active]:text-education-foreground">
            <FileText className="w-4 h-4 mr-2" />
            Materials
          </TabsTrigger>
          <TabsTrigger value="exams" className="rounded-full data-[state=active]:bg-education data-[state=active]:text-education-foreground">
            <Award className="w-4 h-4 mr-2" />
            Exam Prep
          </TabsTrigger>
          <TabsTrigger value="mylearning" className="rounded-full data-[state=active]:bg-education data-[state=active]:text-education-foreground">
            <CheckCircle className="w-4 h-4 mr-2" />
            My Learning
          </TabsTrigger>
        </TabsList>

        {/* Courses Tab */}
        <TabsContent value="courses" className="px-4 mt-2">
          {/* Departments */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => setSelectedDepartment(selectedDepartment === dept.id ? null : dept.id)}
                className={cn(
                  "flex flex-col items-center p-3 rounded-xl transition-all",
                  selectedDepartment === dept.id 
                    ? "bg-education text-education-foreground" 
                    : dept.color
                )}
              >
                <dept.icon className={cn(
                  "w-6 h-6",
                  selectedDepartment === dept.id ? "text-education-foreground" : ""
                )} />
                <span className="text-xs font-medium mt-1 text-center line-clamp-1">{dept.name}</span>
                <span className={cn(
                  "text-[10px] mt-0.5",
                  selectedDepartment === dept.id ? "text-education-foreground/80" : "text-muted-foreground"
                )}>{dept.courses} courses</span>
              </button>
            ))}
          </div>

          {/* My Learning */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Continue Learning</h2>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {courses.filter(c => c.enrolled).map((course) => (
                <Card 
                  key={course.id}
                  className="min-w-[280px] border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedCourse(course)}
                >
                  <div className="relative h-32 bg-muted">
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                      <Progress value={course.progress} className="h-1.5" />
                      <span className="text-xs text-white mt-1 block">{course.progress}% complete</span>
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <h3 className="font-medium line-clamp-1">{course.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{course.instructor}</p>
                    <Button size="sm" className="w-full mt-2 bg-education text-education-foreground hover:bg-education/90">
                      <Play className="w-4 h-4 mr-2" />
                      Continue
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* All Courses */}
          <h2 className="text-lg font-semibold mb-3">
            {selectedDepartment 
              ? `${departments.find(d => d.id === selectedDepartment)?.name} Courses`
              : "All Courses"
            }
          </h2>
          <div className="space-y-3">
            {filteredCourses.map((course) => (
              <Card 
                key={course.id}
                className="border-0 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setSelectedCourse(course)}
              >
                <CardContent className="p-0">
                  <div className="flex gap-3">
                    <div className="w-24 h-24 bg-muted flex-shrink-0 overflow-hidden rounded-l-lg">
                      <img 
                        src={course.image} 
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 py-2 pr-3">
                      <h3 className="font-medium line-clamp-1">{course.title}</h3>
                      <p className="text-xs text-muted-foreground">{course.instructor}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span>{course.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Users className="w-3 h-3" />
                          <span>{course.students}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{course.duration}</span>
                        </div>
                      </div>
                      {course.enrolled && (
                        <Progress value={course.progress} className="h-1 mt-2" />
                      )}
                    </div>
                    <div className="flex items-center pr-3">
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Materials Tab */}
        <TabsContent value="materials" className="px-4 mt-2">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-4">
            {["All", ...departments.map(d => d.name)].map((cat) => (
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
            {filteredMaterials.map((material) => (
              <Card key={material.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-education/10 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-education" />
                      </div>
                      <div>
                        <h3 className="font-medium">{material.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{material.department}</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span>{material.type}</span>
                          <span>{material.size}</span>
                          <span>{material.downloads.toLocaleString()} downloads</span>
                        </div>
                      </div>
                    </div>
                    <Button size="icon" variant="outline" onClick={() => handleDownloadMaterial(material)}>
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Upload Section */}
          <Card className="mt-6 border-0 bg-education/5">
            <CardContent className="p-4">
              <h3 className="font-semibold">Share Study Materials</h3>
              <p className="text-sm text-muted-foreground mt-1">Help other students by sharing your notes and materials</p>
              <Button className="mt-3 bg-education text-education-foreground hover:bg-education/90">
                Upload Material
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Exam Prep Tab */}
        <TabsContent value="exams" className="px-4 mt-2">
          <Card className="border-0 bg-education/10 mb-4">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-education/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-education" />
                </div>
                <div>
                  <h3 className="font-semibold">Your Progress</h3>
                  <p className="text-sm text-muted-foreground">3 practice tests completed this week</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <h2 className="text-lg font-semibold mb-3">Practice Tests</h2>
          <div className="space-y-3">
            {examPreps.map((exam) => (
              <Card key={exam.id} className="border-0 shadow-md">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{exam.title}</h3>
                      <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                        <span>{exam.questions} questions</span>
                        <span>{exam.duration}</span>
                        <Badge variant="outline" className={cn(
                          exam.difficulty === "Hard" ? "border-red-500 text-red-500" : "border-yellow-500 text-yellow-500"
                        )}>
                          {exam.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Button 
                    className="w-full mt-3 bg-education text-education-foreground hover:bg-education/90"
                    onClick={() => handleStartExam(exam)}
                    disabled={startedExams.includes(exam.id)}
                  >
                    {startedExams.includes(exam.id) ? "Test in Progress" : "Start Practice Test"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Study Groups */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-3">Study Groups</h2>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center text-muted-foreground">
                <Users className="w-12 h-12 mx-auto opacity-50" />
                <p className="mt-2">Join a study group</p>
                <p className="text-sm">Connect with other students preparing for exams</p>
                <Button variant="outline" className="mt-3">
                  Find Study Groups
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* My Learning Tab */}
        <TabsContent value="mylearning" className="px-4 mt-2">
          <h2 className="text-lg font-semibold mb-3">Enrolled Courses</h2>
          {enrolledCourses.length === 0 ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="p-8 text-center text-muted-foreground">
                <BookOpen className="w-16 h-16 mx-auto opacity-50" />
                <p className="mt-4 font-medium">No courses enrolled yet</p>
                <p className="text-sm mt-1">Browse courses and start learning today!</p>
                <Button 
                  className="mt-4 bg-education text-education-foreground hover:bg-education/90"
                  onClick={() => setActiveTab("courses")}
                >
                  Browse Courses
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {courses.filter(c => enrolledCourses.includes(c.id)).map((course) => (
                <Card key={course.id} className="border-0 shadow-md">
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <div className="w-20 h-14 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{course.title}</h3>
                        <p className="text-xs text-muted-foreground">{course.instructor}</p>
                        <div className="mt-2">
                          <Progress value={course.progress || 0} className="h-1.5" />
                          <p className="text-xs text-muted-foreground mt-1">{course.progress || 0}% complete</p>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        className="bg-education text-education-foreground hover:bg-education/90"
                        onClick={() => setSelectedCourse(course)}
                      >
                        <Play className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Completed Exams */}
          {startedExams.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-3">Practice Tests In Progress</h2>
              <div className="space-y-2">
                {examPreps.filter(e => startedExams.includes(e.id)).map((exam) => (
                  <Card key={exam.id} className="border-0 shadow-sm">
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{exam.title}</h4>
                          <p className="text-xs text-muted-foreground">{exam.questions} questions</p>
                        </div>
                        <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/30">
                          In Progress
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Certificates */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-3">My Certificates</h2>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center text-muted-foreground">
                <Award className="w-12 h-12 mx-auto opacity-50" />
                <p className="mt-2">No certificates yet</p>
                <p className="text-sm">Complete courses to earn certificates</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function CourseDetail({ 
  course, 
  onBack,
  onEnroll,
  isEnrolled,
}: { 
  course: typeof courses[0]
  onBack: () => void
  onEnroll: (course: typeof courses[0]) => void
  isEnrolled: boolean
}) {
  const [showEnrolled, setShowEnrolled] = useState(false)
  
  const handleEnroll = () => {
    onEnroll(course)
    setShowEnrolled(true)
  }

  const lessons = [
    { id: "l1", title: "Introduction to the Course", duration: "15 min", completed: true },
    { id: "l2", title: "Setting Up Your Environment", duration: "25 min", completed: true },
    { id: "l3", title: "Basic Concepts", duration: "45 min", completed: true },
    { id: "l4", title: "Variables and Data Types", duration: "35 min", completed: false },
    { id: "l5", title: "Control Flow", duration: "40 min", completed: false },
    { id: "l6", title: "Functions", duration: "50 min", completed: false },
  ]

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="relative h-48 bg-muted">
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <Button
          variant="ghost"
          className="absolute top-4 left-4 text-white hover:bg-white/20"
          onClick={onBack}
        >
          ← Back
        </Button>
        <div className="absolute bottom-4 left-4 right-4">
          <Badge className="bg-education text-education-foreground mb-2">{course.department}</Badge>
          <h1 className="text-xl font-bold text-white">{course.title}</h1>
          <p className="text-white/80 text-sm">{course.instructor}</p>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-2 text-center">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mx-auto" />
              <p className="text-sm font-bold mt-1">{course.rating}</p>
              <p className="text-[10px] text-muted-foreground">Rating</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-2 text-center">
              <Users className="w-4 h-4 text-education mx-auto" />
              <p className="text-sm font-bold mt-1">{course.students}</p>
              <p className="text-[10px] text-muted-foreground">Students</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-2 text-center">
              <BookOpen className="w-4 h-4 text-education mx-auto" />
              <p className="text-sm font-bold mt-1">{course.lessons}</p>
              <p className="text-[10px] text-muted-foreground">Lessons</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-2 text-center">
              <Clock className="w-4 h-4 text-education mx-auto" />
              <p className="text-sm font-bold mt-1">{course.duration}</p>
              <p className="text-[10px] text-muted-foreground">Duration</p>
            </CardContent>
          </Card>
        </div>

        {/* Progress */}
        {course.enrolled && (
          <Card className="mt-4 border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Your Progress</span>
                <span className="text-sm text-education font-bold">{course.progress}%</span>
              </div>
              <Progress value={course.progress} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">
                {course.completedLessons} of {course.lessons} lessons completed
              </p>
            </CardContent>
          </Card>
        )}

        {/* Course Content */}
        <Card className="mt-4 border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Course Content</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {lessons.map((lesson, i) => (
              <div
                key={lesson.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg transition-colors",
                  lesson.completed ? "bg-education/5" : "hover:bg-muted"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                  lesson.completed 
                    ? "bg-education text-education-foreground" 
                    : "bg-muted text-muted-foreground"
                )}>
                  {lesson.completed ? <CheckCircle className="w-4 h-4" /> : i + 1}
                </div>
                <div className="flex-1">
                  <p className={cn(
                    "font-medium text-sm",
                    lesson.completed && "text-muted-foreground"
                  )}>{lesson.title}</p>
                  <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                </div>
                {!lesson.completed && (
                  <Play className="w-5 h-5 text-education" />
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {showEnrolled && (
        <Card className="mx-4 mb-4 border-0 shadow-lg bg-education/5">
          <CardContent className="p-4 text-center">
            <CheckCircle className="w-12 h-12 text-education mx-auto mb-2" />
            <h3 className="font-bold text-lg">Enrolled Successfully!</h3>
            <p className="text-sm text-muted-foreground mt-1">
              You can now access all course materials.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-16 left-0 right-0 bg-card border-t p-4">
        <Button 
          className="w-full bg-education text-education-foreground hover:bg-education/90" 
          size="lg"
          onClick={handleEnroll}
          disabled={isEnrolled || showEnrolled}
        >
          {isEnrolled || showEnrolled ? (
            <>
              <Play className="w-5 h-5 mr-2" />
              Continue Learning
            </>
          ) : (
            <>
              <BookOpen className="w-5 h-5 mr-2" />
              Enroll Now - {course.price > 0 ? `${course.price} ETB` : "Free"}
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
