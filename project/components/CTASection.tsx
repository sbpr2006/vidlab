import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Users, Award, ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-black to-gray-950 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-cyan-500/20 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-cyan-500/10 border border-cyan-500/30 rounded-2xl p-12 text-center">
            <Badge className="mb-6 bg-orange-500 text-black">
              🔥 Limited Seats Available
            </Badge>

            <h2 className="text-4xl md:text-5xl mb-6 text-white">
              Start Your <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Editor Journey Today</span>
            </h2>

            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join the next batch starting February 2025. Transform from a beginner to a professional editor in 6 months.
            </p>

            {/* Urgency elements */}
            <div className="grid md:grid-cols-3 gap-4 mb-8 max-w-3xl mx-auto">
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <Calendar className="h-6 w-6 text-cyan-400 mx-auto mb-2" />
                <div className="text-sm text-gray-400">Next Batch</div>
                <div className="text-white">Feb 15, 2025</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <Users className="h-6 w-6 text-purple-400 mx-auto mb-2" />
                <div className="text-sm text-gray-400">Seats Available</div>
                <div className="text-white">12 / 30</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <Award className="h-6 w-6 text-orange-400 mx-auto mb-2" />
                <div className="text-sm text-gray-400">Early Bird Discount</div>
                <div className="text-white">₹10,000 OFF</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white text-lg px-8 py-6"
              >
                Enroll Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/10 text-lg px-8 py-6"
              >
                Schedule Campus Visit
              </Button>
            </div>

            <p className="text-sm text-gray-500">
              📍 Located in Banjara Hills, Hyderabad | 📞 +91 98765 43210
            </p>
          </div>

          {/* Benefits strip */}
          <div className="mt-12 grid md:grid-cols-4 gap-4 text-center">
            <div className="text-sm">
              <div className="text-cyan-400 mb-1">✓ Job Guarantee</div>
              <div className="text-gray-500">Or full refund</div>
            </div>
            <div className="text-sm">
              <div className="text-cyan-400 mb-1">✓ Lifetime Access</div>
              <div className="text-gray-500">To course updates</div>
            </div>
            <div className="text-sm">
              <div className="text-cyan-400 mb-1">✓ Alumni Network</div>
              <div className="text-gray-500">500+ editors</div>
            </div>
            <div className="text-sm">
              <div className="text-cyan-400 mb-1">✓ Flexible EMI</div>
              <div className="text-gray-500">Starting ₹7,000/mo</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
