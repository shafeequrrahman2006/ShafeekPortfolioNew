import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import LogoTicker from '../components/LogoTicker';
import CreativeArchive from '../components/CreativeArchive';
import FeaturedProject from '../components/FeaturedProject';
import CoreMasteries from '../components/CoreMasteries';
import TimelineSection from '../components/TimelineSection';
import AboutSection from '../components/AboutSection';
import QuoteSection from '../components/QuoteSection';
import FaqSection from '../components/FaqSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

export default function HomePage() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#131311] text-[#FAFAFA] overflow-hidden selection:bg-accentLime selection:text-[#131311]">
      {/* Background Ambient Radial Glows (ProjectOne subtle lighting) */}
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />
      <div className="ambient-glow-3" />

      {/* Floating Pill Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection
          onStartProject={() => scrollToSection('contact')}
          onViewPortfolio={() => scrollToSection('projects')}
        />
        
        {/* Worked With & Recognized By Marquee */}
        <LogoTicker />

        {/* Selected Works Grid */}
        <CreativeArchive />

        {/* Flagship Highlights: Dopamine Detox & Google Gemini Session */}
        <FeaturedProject />

        {/* Core Capabilities Bento */}
        <CoreMasteries />

        {/* 4-Stage Execution Roadmap */}
        <TimelineSection />

        {/* About & Philosophy Bento */}
        <AboutSection />

        {/* Guiding Principle Quote */}
        <QuoteSection />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Contact & CTA Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
