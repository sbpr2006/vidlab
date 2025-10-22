import { Button } from "./ui/button";
import { Video } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Video className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white">vid labs</h1>
            <p className="text-xs text-cyan-400">School of Editing</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#courses" className="text-gray-300 hover:text-cyan-400 transition-colors">
            Courses
          </a>
          <a href="#alumni" className="text-gray-300 hover:text-cyan-400 transition-colors">
            Alumni
          </a>
          <a href="#instructors" className="text-gray-300 hover:text-cyan-400 transition-colors">
            Instructors
          </a>
          <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-colors">
            Contact
          </a>
        </div>

        <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white">
          Enroll Now
        </Button>
      </div>
    </nav>
  );
}
