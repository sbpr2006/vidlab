import { Video, Instagram, Youtube, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Video className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white">vid labs</h3>
                <p className="text-xs text-cyan-400">School of Editing</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Hyderabad's premier video editing academy. Building careers since 2018.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 rounded flex items-center justify-center transition-all">
                <Instagram className="h-4 w-4 text-gray-400 hover:text-cyan-400" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 rounded flex items-center justify-center transition-all">
                <Youtube className="h-4 w-4 text-gray-400 hover:text-cyan-400" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 rounded flex items-center justify-center transition-all">
                <Linkedin className="h-4 w-4 text-gray-400 hover:text-cyan-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Courses</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Professional Editing Mastery</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Color Grading & VFX</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">YouTube Editing</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Course Schedule</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Alumni Stories</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Portfolio Gallery</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Career Support</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <span>Road No. 12, Banjara Hills, Hyderabad - 500034</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                <span>hello@vidlabs.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © 2025 vid labs School of Editing. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
