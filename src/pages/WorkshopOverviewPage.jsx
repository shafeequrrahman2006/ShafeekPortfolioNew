import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function WorkshopOverviewPage() {
  const navigate = useNavigate();

  const linkedinUrl =
    'https://www.linkedin.com/posts/sqrahman18_today-i-had-the-opportunity-to-cover-the-activity-7438587862800977920-I379?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEmLxNwBipnEU5CqsQfYmmLDECvy2opcj-0';

  return (
    <div className="relative min-h-screen bg-backgroundBlack text-white">
      <Navbar />

      <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center space-x-2 text-sm font-bold text-white/70 hover:text-white transition-colors mb-12"
        >
          <ArrowLeft size={18} />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Metadata & Overview */}
          <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-32">
            <span className="text-xs font-bold tracking-[0.2em] text-accentLime uppercase bg-[#1C1D1A] border border-[#2A2A27] px-3.5 py-1 rounded-full mb-3">
              GOOGLE GEMINI AMBASSADOR
            </span>

            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Google Gemini Ambassador Session
            </h1>

            <p className="mt-4 text-base text-textLight leading-relaxed">
              Google Gemini Ambassador session conducted on September 28, 2026, at SCAD College. Exploring modern AI capabilities, Google Gemini models, and hands-on developer &amp; design workflows.
            </p>

            <div className="mt-8 w-full space-y-4 border-t border-b border-[#2A2A27] py-6">
              <div className="flex justify-between items-center text-sm">
                <span className="font-bold text-white">Event:</span>
                <span className="text-textLight">Google Gemini Ambassador Session</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="font-bold text-white">Date:</span>
                <span className="text-textLight">September 28, 2026</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="font-bold text-white">Venue:</span>
                <span className="text-textLight">SCAD College</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="font-bold text-white">Speaker &amp; Host:</span>
                <span className="text-accentLime font-bold">Shafeequr Rahman</span>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-full bg-accentLime hover:bg-accentLimeHover text-[#131311] text-xs font-bold tracking-wider transition-all shadow-glow-lime-sm hover:scale-[1.02]"
              >
                <span>View LinkedIn Post</span>
                <ExternalLink size={15} className="stroke-[2.5]" />
              </a>
            </div>
          </div>

          {/* Right Video Showcase */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="w-full rounded-3xl overflow-hidden border border-[#2A2A27] shadow-2xl bg-[#1C1D1A]">
              <video
                src={encodeURI('/assets/Video/Shafeeq Gemini Session.mp4')}
                poster={encodeURI('/assets/Video/workshop coverimage.png')}
                controls
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-auto max-h-[600px] object-cover"
                onError={(e) => {
                  // Fallback to previous video file if needed
                  e.target.src = '/assets/Video/video_small.mp4';
                }}
              />
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
