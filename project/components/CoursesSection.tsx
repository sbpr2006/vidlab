import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Clock, Users, Award, CheckCircle2, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const courses = [
  {
    title: "Professional Video Editing Mastery",
    duration: "6 Months",
    level: "Beginner to Advanced",
    students: "50+ Enrolled",
    image: "https://images.unsplash.com/photo-1612539466946-88599e8858a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGZpbG0lMjBwcm9kdWN0aW9ufGVufDF8fHx8MTc2MTE1MDQ2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    highlights: [
      "Adobe Premiere Pro & After Effects",
      "DaVinci Resolve Color Grading",
      "10+ Real Client Projects",
      "Portfolio Development",
      "Job Interview Prep"
    ],
    price: "₹85,000",
    tag: "Most Popular"
  },
  {
    title: "Advanced Color Grading & VFX",
    duration: "3 Months",
    level: "Intermediate",
    students: "30+ Enrolled",
    image: "https://images.unsplash.com/photo-1723396612574-961649793bb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjBwcm9kdWN0aW9ufGVufDF8fHx8MTc2MTA3MDE0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    highlights: [
      "Hollywood-grade Color Correction",
      "Visual Effects Fundamentals",
      "Industry-standard Workflows",
      "Showreel Creation",
      "Networking Events"
    ],
    price: "₹55,000",
    tag: "Specialist Track"
  },
  {
    title: "YouTube & Social Media Editing",
    duration: "2 Months",
    level: "Beginner Friendly",
    students: "70+ Enrolled",
    image: "https://images.unsplash.com/photo-1575320854760-bfffc3550640?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYxMTEyOTkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    highlights: [
      "Fast-paced Content Creation",
      "Trending Styles & Effects",
      "Engagement Optimization",
      "5+ Live Projects",
      "Freelance Business Setup"
    ],
    price: "₹35,000",
    tag: "Quick Start"
  }
];

export function CoursesSection() {
  return (
    <section id="courses" className="py-24 bg-gradient-to-b from-black via-gray-950 to-black relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-purple-500/20 text-purple-400 border-purple-500/50">
            Structured Learning Path
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Industry-Ready <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Courses</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Unlike self-paced tutorials, our structured programs include mentorship, deadlines, and real projects
          </p>
        </div>

        {/* Comparison callout */}
        <div className="max-w-4xl mx-auto mb-16 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg p-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg mb-3 text-red-400">❌ Self-Paced Tutorials</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• No accountability or deadlines</li>
                <li>• Generic feedback</li>
                <li>• Limited real-world practice</li>
                <li>• No career guidance</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg mb-3 text-cyan-400">✓ vid labs Structured Program</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• <strong>Structured curriculum</strong> with milestones</li>
                <li>• <strong>Personalized 1-on-1 feedback</strong></li>
                <li>• <strong>10+ hands-on projects</strong></li>
                <li>• <strong>Job placement support</strong></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Card key={index} className="bg-white/5 border-white/10 overflow-hidden hover:border-cyan-500/50 transition-all duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <Badge className="absolute top-4 right-4 bg-cyan-500 text-black">
                  {course.tag}
                </Badge>
              </div>

              <div className="p-6">
                <h3 className="text-xl mb-4 text-white">{course.title}</h3>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {course.students}
                  </div>
                </div>

                <div className="mb-4">
                  <Badge variant="outline" className="border-purple-500/50 text-purple-400">
                    {course.level}
                  </Badge>
                </div>

                <ul className="space-y-2 mb-6">
                  {course.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <div className="text-2xl text-white">{course.price}</div>
                    <div className="text-xs text-gray-500">One-time payment</div>
                  </div>
                  <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700">
                    Enroll
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Learning Path Visualization */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h3 className="text-2xl text-center mb-10 text-white">
            Your <span className="text-cyan-400">Structured Learning Journey</span>
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            {["Fundamentals", "Advanced Techniques", "Real Projects", "Career Launch"].map((step, i) => (
              <div key={i} className="relative">
                <div className="bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-lg p-6 text-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center mx-auto mb-3 text-white">
                    {i + 1}
                  </div>
                  <div className="text-sm text-gray-300">{step}</div>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-600" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
