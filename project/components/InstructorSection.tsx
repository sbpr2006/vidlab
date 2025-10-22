import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Award, Film, Linkedin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const instructors = [
  {
    name: "Vikram Malhotra",
    title: "Lead Instructor & Founder",
    image: "https://images.unsplash.com/photo-1511629091441-ee46146481b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbnN0cnVjdG9yJTIwdGVhY2hpbmd8ZW58MXx8fHwxNzYxMDY2NDY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    experience: "15+ Years",
    credits: [
      "Senior Editor at Red Chillies Entertainment",
      "Worked on 25+ Bollywood Films",
      "National Film Award Winner",
      "Adobe Certified Expert"
    ],
    specialization: "Premiere Pro, Color Grading"
  },
  {
    name: "Ananya Krishnan",
    title: "VFX & Motion Graphics Lead",
    image: "https://images.unsplash.com/photo-1511629091441-ee46146481b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbnN0cnVjdG9yJTIwdGVhY2hpbmd8ZW58MXx8fHwxNzYxMDY2NDY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    experience: "10+ Years",
    credits: [
      "Former Lead Artist at Prime Focus",
      "Contributed to Hollywood VFX Projects",
      "After Effects Certified Trainer",
      "300+ Students Mentored"
    ],
    specialization: "After Effects, VFX"
  },
  {
    name: "Sunil Rao",
    title: "DaVinci Resolve Specialist",
    image: "https://images.unsplash.com/photo-1511629091441-ee46146481b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbnN0cnVjdG9yJTIwdGVhY2hpbmd8ZW58MXx8fHwxNzYxMDY2NDY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    experience: "12+ Years",
    credits: [
      "Colorist for Amazon Prime Originals",
      "DaVinci Resolve Certified Trainer",
      "Workshop Speaker at NAB Show",
      "Published Industry Articles"
    ],
    specialization: "Color Grading, DaVinci"
  }
];

export function InstructorSection() {
  return (
    <section id="instructors" className="py-24 bg-gradient-to-b from-black via-gray-950 to-black relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-purple-500/20 text-purple-400 border-purple-500/50">
            Expert Mentorship
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Learn from <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Industry Veterans</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get personalized feedback from editors who've worked on films you've watched
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {instructors.map((instructor, index) => (
            <Card key={index} className="bg-gradient-to-br from-white/5 to-white/[0.02] border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300 group">
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={instructor.image}
                  alt={instructor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl mb-1 text-white">{instructor.name}</h3>
                  <div className="text-cyan-400 mb-2">{instructor.title}</div>
                  <Badge className="bg-purple-500/30 text-purple-300 border-purple-500/50">
                    <Award className="h-3 w-3 mr-1" />
                    {instructor.experience} Experience
                  </Badge>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <div className="text-sm text-gray-500 mb-2">Specialization</div>
                  <div className="text-white">{instructor.specialization}</div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-500 mb-3">Credentials & Experience</div>
                  <ul className="space-y-2">
                    {instructor.credits.map((credit, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                        <Film className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                        {credit}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-sm text-gray-300 transition-all">
                  <Linkedin className="h-4 w-4" />
                  View Profile
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Mentorship Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/30 rounded-lg p-6">
            <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center mb-4">
              <Award className="h-6 w-6 text-cyan-400" />
            </div>
            <h3 className="text-lg mb-2 text-white">1-on-1 Feedback</h3>
            <p className="text-sm text-gray-400">
              Every project reviewed personally by instructors with detailed feedback
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/30 rounded-lg p-6">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
              <Film className="h-6 w-6 text-purple-400" />
            </div>
            <h3 className="text-lg mb-2 text-white">Live Editing Sessions</h3>
            <p className="text-sm text-gray-400">
              Watch professionals work in real-time and ask questions
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/30 rounded-lg p-6">
            <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center mb-4">
              <Linkedin className="h-6 w-6 text-orange-400" />
            </div>
            <h3 className="text-lg mb-2 text-white">Industry Network</h3>
            <p className="text-sm text-gray-400">
              Direct connections to production houses and hiring managers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
