import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { CoursesSection } from "./components/CoursesSection";
import { AlumniSection } from "./components/AlumniSection";
import { InstructorSection } from "./components/InstructorSection";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <HeroSection />
      <CoursesSection />
      <AlumniSection />
      <InstructorSection />
      <CTASection />
      <Footer />
    </div>
  );
}
