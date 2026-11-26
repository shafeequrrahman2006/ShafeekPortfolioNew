import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function DopamineDetoxPage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-backgroundBlack text-white">
      <Navbar />

      <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center space-x-2 text-sm font-bold text-white/70 hover:text-white transition-colors mb-12"
        >
          <ArrowLeft size={18} />
          <span>Back</span>
        </button>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {['UI DESIGN', 'UX DESIGN', 'RESEARCH'].map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 rounded-full border border-white/20 text-[10px] font-black tracking-widest text-white uppercase"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-wider text-white mb-6 uppercase">
            DOPAMINE DETOX
          </h1>

          <p className="text-base sm:text-lg text-textGrey leading-relaxed font-normal">
            Case study of a tool for tracking dopamine sources to gain control over it. Concept UI design.
          </p>
        </div>

        {/* Project Info Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-cardDark border border-white/5">
          <div>
            <span className="block text-xs font-semibold text-textGrey uppercase tracking-wider">Role</span>
            <span className="block text-sm font-bold text-white mt-1">UX/UI Designer</span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-textGrey uppercase tracking-wider">Timeline</span>
            <span className="block text-sm font-bold text-white mt-1">2 Weeks Concept</span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-textGrey uppercase tracking-wider">Tools</span>
            <span className="block text-sm font-bold text-white mt-1">Figma, Illustrator</span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-textGrey uppercase tracking-wider">Focus</span>
            <span className="block text-sm font-bold text-white mt-1">Digital Wellbeing</span>
          </div>
        </div>

        {/* Hero Showcase Image */}
        <div className="mt-16 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <img
            src="/assets/images/pexels-olly-3768118.jpg"
            alt="Dopamine Detox Mockup"
            className="w-full h-[450px] object-cover"
          />
        </div>

        {/* Quote Section */}
        <div className="mt-24 text-center max-w-2xl mx-auto italic text-xl sm:text-2xl font-semibold text-white/90 leading-relaxed">
          "The modern digital environment is constantly triggering instant dopamine loops. Detaching requires intentional design and clear self-awareness."
        </div>

        {/* Concept & Strategy */}
        <div className="mt-24 space-y-12">
          <div className="border-t border-white/10 pt-12">
            <h2 className="text-2xl font-bold text-white mb-4">01. The Problem Statement</h2>
            <p className="text-textGrey leading-relaxed text-sm sm:text-base">
              Social media algorithms and continuous notifications create unhealthy dopamine reliance. Users struggle to track how much high-dopamine content they consume daily and lack insights to rebuild focus.
            </p>
          </div>

          <div className="border-t border-white/10 pt-12">
            <h2 className="text-2xl font-bold text-white mb-4">02. The Solution Concept</h2>
            <p className="text-textGrey leading-relaxed text-sm sm:text-base">
              Dopamine Detox offers a sleek, dark-mode tracking interface that visualizes daily digital stimulation. Through minimal interactions and subtle color indicators, users can log triggers, set detox windows, and reclaim cognitive clarity.
            </p>
          </div>
        </div>

        {/* Style Guide Section */}
        <div className="mt-24 border-t border-white/10 pt-12">
          <h2 className="text-2xl font-bold text-white mb-8">Design System & Palette</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-black border border-white/10 text-center">
              <div className="h-12 w-full rounded bg-black border border-white/20 mb-3" />
              <span className="text-xs font-bold text-white">#000000</span>
              <span className="block text-[10px] text-textGrey">Background</span>
            </div>
            <div className="p-4 rounded-xl bg-[#0A0A0A] border border-white/10 text-center">
              <div className="h-12 w-full rounded bg-[#0A0A0A] border border-white/20 mb-3" />
              <span className="text-xs font-bold text-white">#0A0A0A</span>
              <span className="block text-[10px] text-textGrey">Card Dark</span>
            </div>
            <div className="p-4 rounded-xl bg-accentRed border border-white/10 text-center">
              <div className="h-12 w-full rounded bg-accentRed mb-3" />
              <span className="text-xs font-bold text-white">#FF2A2A</span>
              <span className="block text-[10px] text-textGrey">Primary Accent</span>
            </div>
            <div className="p-4 rounded-xl bg-white border border-white/10 text-center">
              <div className="h-12 w-full rounded bg-white mb-3" />
              <span className="text-xs font-bold text-black">#FFFFFF</span>
              <span className="block text-[10px] text-textGrey">Text White</span>
            </div>
          </div>
        </div>

        {/* Next Project Nav */}
        <div className="mt-24 pt-12 border-t border-b border-[#2A2A27] py-10 flex items-center justify-between group">
          <div>
            <span className="text-xs font-semibold text-textMuted uppercase tracking-wider">Next Project</span>
            <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-accentLime transition-colors">Google Gemini Session</h3>
          </div>
          <button
            onClick={() => navigate('/workshop')}
            className="p-4 rounded-full bg-accentLime hover:bg-accentLimeHover text-[#131311] transition-transform hover:scale-105 shadow-glow-lime-sm cursor-pointer"
            aria-label="Navigate to Google Gemini Session"
          >
            <ArrowRight size={24} className="stroke-[2.5]" />
          </button>
        </div>

      </main>

      <Footer />
    </div>
  );
}
