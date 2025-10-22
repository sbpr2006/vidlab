import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink, Briefcase, Award } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const alumni = [
  {
    name: "Rajesh Kumar",
    role: "Senior Video Editor",
    company: "Netflix India",
    image: "https://images.unsplash.com/photo-1758876019673-704b039d405c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG9mZmljZXxlbnwxfHx8fDE3NjEwNjA2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    package: "₹8.5 LPA",
    testimonial: "The hands-on projects and personalized feedback helped me build a portfolio that stood out. Got placed within 2 weeks of graduation!",
    batch: "2024"
  },
  {
    name: "Priya Sharma",
    role: "Content Creator & Editor",
    company: "Freelance (Top Brands)",
    image: "https://images.unsplash.com/photo-1758876019673-704b039d405c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG9mZmljZXxlbnwxfHx8fDE3NjEwNjA2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    package: "₹12 LPA",
    testimonial: "Started earning while still in the program. The structured approach taught me not just editing, but running a business.",
    batch: "2023"
  },
  {
    name: "Arjun Reddy",
    role: "Post-Production Lead",
    company: "Red Chillies Entertainment",
    image: "https://images.unsplash.com/photo-1758876019673-704b039d405c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG9mZmljZXxlbnwxfHx8fDE3NjEwNjA2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    package: "₹10 LPA",
    testimonial: "From zero knowledge to leading a team in just 18 months. The mentorship made all the difference.",
    batch: "2023"
  },
  {
    name: "Kavya Menon",
    role: "Motion Graphics Artist",
    company: "Amazon Prime Video",
    image: "https://images.unsplash.com/photo-1758876019673-704b039d405c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG9mZmljZXxlbnwxfHx8fDE3NjEwNjA2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    package: "₹7 LPA",
    testimonial: "The real-world projects gave me confidence. By the time I interviewed, I had a portfolio better than my competition.",
    batch: "2024"
  }
];

const companies = [
  "Netflix", "Amazon Prime", "Red Chillies", "Dharma Productions", "TVF", "SonyLIV", "Hotstar", "Maddock Films"
];

export function AlumniSection() {
  return (
    <section id="alumni" className="py-24 bg-black relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(0, 217, 255, 0.3) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-cyan-500/20 text-cyan-400 border-cyan-500/50">
            Success Stories
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Our Alumni Are <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Industry Leaders</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join the network of 500+ editors working across India's top production houses
          </p>
        </div>

        {/* Placement Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-16 max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/30 rounded-lg p-6 text-center">
            <Award className="h-8 w-8 text-cyan-400 mx-auto mb-2" />
            <div className="text-3xl text-white mb-1">95%</div>
            <div className="text-sm text-gray-400">Placement Rate</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/30 rounded-lg p-6 text-center">
            <Briefcase className="h-8 w-8 text-purple-400 mx-auto mb-2" />
            <div className="text-3xl text-white mb-1">₹4.5L</div>
            <div className="text-sm text-gray-400">Avg. Package</div>
          </div>
          <div className="bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/30 rounded-lg p-6 text-center">
            <Award className="h-8 w-8 text-orange-400 mx-auto mb-2" />
            <div className="text-3xl text-white mb-1">₹12L</div>
            <div className="text-sm text-gray-400">Highest Package</div>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/30 rounded-lg p-6 text-center">
            <Briefcase className="h-8 w-8 text-green-400 mx-auto mb-2" />
            <div className="text-3xl text-white mb-1">45</div>
            <div className="text-sm text-gray-400">Days Avg. to Job</div>
          </div>
        </div>

        {/* Alumni Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {alumni.map((person, index) => (
            <Card key={index} className="bg-gradient-to-br from-white/5 to-white/[0.02] border-white/10 overflow-hidden hover:border-cyan-500/50 transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <Badge className="absolute top-4 right-4 bg-green-500 text-black text-xs">
                  Batch {person.batch}
                </Badge>
              </div>

              <div className="p-5">
                <h3 className="text-lg mb-1 text-white">{person.name}</h3>
                <div className="text-sm text-cyan-400 mb-1">{person.role}</div>
                <div className="text-sm text-gray-500 mb-3">{person.company}</div>
                
                <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded px-3 py-2 mb-3">
                  <div className="text-xs text-gray-400">Package</div>
                  <div className="text-white">{person.package}</div>
                </div>

                <p className="text-xs text-gray-400 italic">"{person.testimonial}"</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Companies Hiring */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-8">
          <h3 className="text-xl text-center mb-6 text-white">
            Our Alumni Work At
          </h3>
          <div className="flex flex-wrap justify-center gap-6 items-center">
            {companies.map((company, i) => (
              <div key={i} className="px-6 py-3 bg-white/5 border border-white/10 rounded text-gray-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
