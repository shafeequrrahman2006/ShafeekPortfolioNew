import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  Cpu,
  GraduationCap,
  Presentation,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';

const CARD_CONTOURS = [
  'M-20,68 C70,42 150,92 245,62 C340,32 420,86 520,58 C600,36 660,64 720,48',
  'M-20,96 C80,68 165,118 265,86 C365,54 445,112 545,82 C620,60 670,84 720,72',
  'M-20,126 C92,98 180,148 282,114 C384,80 468,140 568,108 C635,86 680,108 720,98',
  'M-20,286 C78,258 170,312 274,278 C378,244 456,302 556,272 C632,250 676,276 720,264',
  'M-20,316 C88,288 182,340 288,306 C394,272 472,330 572,300 C642,278 682,302 720,292',
  'M-20,346 C96,320 192,368 302,334 C412,300 488,356 588,326 C650,306 688,328 720,318',
];

const CONTRIBUTIONS = [
  { icon: Presentation, label: 'AI Awareness Sessions' },
  { icon: BookOpen, label: 'Educational Content' },
  { icon: Users, label: 'Community Events' },
  { icon: Cpu, label: 'Google AI Student Outreach' },
];

export default function FeaturedProject() {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  return (
    <section id="ambassador" className="py-20 sm:py-24 px-6 max-w-6xl mx-auto w-full relative">
      
      {/* Section Header */}
      <div className="mb-12">
        <div className="inline-flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-accentLime uppercase mb-3 bg-[#1C1D1A] border border-[#2A2A27] px-3.5 py-1 rounded-full">
          <Sparkles size={12} />
          <span>FLAGSHIP HIGHLIGHTS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-none">
          Impact &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentLime to-white">Ambassadorship</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Main Featured Card: Google Gemini Student Ambassador Showcase */}
        <div
          onClick={() => navigate('/workshop')}
          className="lg:col-span-7 group cursor-pointer relative rounded-3xl bg-gradient-to-br from-[#0F130C] via-[#0B0C0A] to-[#090A08] border border-[#8FC73E]/55 hover:border-accentLime shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_54px_rgba(0,0,0,0.9)] min-h-[410px] flex flex-col sm:flex-row items-stretch"
        >
          {/* Clipped Background: Neon-Green Glow, Animated Contour Waves & Organic Accents */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            {/* Primary Neon-Green Radial Spotlight Behind Person */}
            <div
              className="absolute -left-10 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full blur-[60px] opacity-90 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  'radial-gradient(circle, rgba(198, 253, 80, 0.36) 0%, rgba(120, 175, 32, 0.16) 46%, rgba(11, 12, 10, 0) 75%)',
              }}
            />
            {/* Secondary Subtle Glow Behind Right Stats */}
            <div
              className="absolute -right-12 -top-12 w-[260px] h-[260px] rounded-full blur-[70px] opacity-40"
              style={{
                background:
                  'radial-gradient(circle, rgba(198, 253, 80, 0.22) 0%, rgba(11, 12, 10, 0) 72%)',
              }}
            />

            {/* Animated-Style Topographic Contour Waves */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 700 400"
              preserveAspectRatio="xMidYMid slice"
              animate={
                reducedMotion
                  ? undefined
                  : {
                      x: [0, -10, 0],
                      y: [0, 4, 0],
                    }
              }
              transition={
                reducedMotion
                  ? undefined
                  : {
                      duration: 12,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              className="absolute inset-0 w-[108%] h-full opacity-65 [mask-image:radial-gradient(ellipse_90%_85%_at_50%_50%,black_45%,transparent_100%)]"
            >
              {CARD_CONTOURS.map((d, idx) => (
                <path
                  key={idx}
                  d={d}
                  fill="none"
                  stroke={idx % 2 === 0 ? '#C84617' : '#8FC73E'}
                  strokeOpacity={idx % 2 === 0 ? 0.32 : 0.22}
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
              ))}
              {/* Subtle Closed Topographic Island Rings */}
              <ellipse
                cx="145"
                cy="185"
                rx="105"
                ry="72"
                stroke="#C6FD50"
                strokeOpacity="0.16"
                strokeWidth="1"
                fill="none"
              />
              <ellipse
                cx="145"
                cy="185"
                rx="135"
                ry="95"
                stroke="#C84617"
                strokeOpacity="0.22"
                strokeWidth="1"
                fill="none"
              />
            </motion.svg>

            {/* Organic Lime Silhouette Blob & 4-Point Sparkle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 400"
              fill="none"
              className="absolute left-0 top-0 h-full w-auto opacity-30"
            >
              <path
                d="M18 124C48 88 108 82 154 104C198 124 228 170 214 220C198 276 132 310 72 294C24 282 -8 230 2 176C6 154 8 136 18 124Z"
                fill="#8BC53F"
                fillOpacity="0.22"
              />
              <path
                d="M214 52C216 68 220 72 236 74C220 76 216 80 214 96C212 80 208 76 192 74C208 72 212 68 214 52Z"
                fill="#C6FD50"
                fillOpacity="0.6"
              />
            </svg>

            {/* Bottom Edge Depth Gradient */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#090A08]/80 to-transparent" />
          </div>

          {/* Left Column: Background-Removed Ambassador Photograph */}
          <div className="relative z-10 sm:w-[40%] flex items-end justify-center sm:justify-start pl-3 sm:pl-5 pt-5 sm:pt-0 shrink-0 pointer-events-none">
            <img
              src="/assets/images/ambassador-person.png"
              alt="Shafeek - Google Gemini Student Ambassador"
              className="w-[195px] sm:w-[215px] md:w-[230px] h-auto max-h-[395px] sm:-mt-4 object-contain object-bottom drop-shadow-[0_14px_30px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          {/* Right Column: Sapphire Badge, Identity, Journey, Portal Points & Contributions */}
          <div className="relative z-10 flex-1 flex flex-col justify-center px-5 sm:px-6 lg:px-7 py-6 sm:py-7">
            {/* Top Identity Row: Sapphire Badge + Google Gemini Student Ambassador */}
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3.5 text-center sm:text-left">
              <img
                src="/assets/images/sapphire-badge.png"
                alt="Sapphire – The Visionary"
                className="w-20 sm:w-[86px] h-auto object-contain shrink-0 drop-shadow-[0_8px_18px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:scale-105"
              />
              <div>
                <h3 className="text-xl sm:text-[22px] font-extrabold tracking-tight leading-[1.2]">
                  <span>
                    <span className="text-[#4285F4]">G</span>
                    <span className="text-[#EA4335]">o</span>
                    <span className="text-[#FBBC05]">o</span>
                    <span className="text-[#4285F4]">g</span>
                    <span className="text-[#34A853]">l</span>
                    <span className="text-[#EA4335]">e</span>
                  </span>{' '}
                  <span className="text-white">Gemini</span>
                  <span className="block text-white">Student Ambassador</span>
                </h3>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accentLime/90">
                  Sapphire &bull; The Visionary
                </p>
              </div>
            </div>

            <div className="w-full h-px bg-white/10 my-4" />

            {/* Journey & Portal Points Highlights */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-[#131710]/90 border border-[#2A3122] px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-textMuted">
                  <Calendar size={11} className="text-accentLime shrink-0" />
                  <span>Journey</span>
                </div>
                <div className="mt-1 text-xs sm:text-[13px] font-bold text-white leading-tight">
                  April 2026 &ndash; Present
                </div>
              </div>

              <div className="rounded-2xl bg-[#131710]/90 border border-[#7AB832]/40 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-textMuted">
                  <Award size={11} className="text-accentLime shrink-0" />
                  <span>Portal Points</span>
                </div>
                <div className="mt-1 text-sm sm:text-base font-black text-accentLime leading-tight">
                  2,490 <span className="text-[10px] font-semibold text-[#D0D0CE]">PTS</span>
                </div>
              </div>
            </div>

            {/* Key Contributions Grid */}
            <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CONTRIBUTIONS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-xl bg-[#141612]/80 border border-[#262A22] px-3 py-2 text-[11px] sm:text-xs font-medium text-[#E0E2DC]"
                >
                  <Icon size={13} className="text-accentLime shrink-0" />
                  <span className="truncate">{label}</span>
                </div>
              ))}
            </div>

            {/* Bottom Batch Pill & Action */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13180E]/90 border border-[#7AB832]/55 text-[11px] font-semibold text-[#E8ECE2]">
                <GraduationCap size={13} className="text-accentLime shrink-0" />
                <span>GSA 2026 &bull; Navigator Batch</span>
              </div>

              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-accentLime group-hover:translate-x-0.5 transition-transform">
                <span>View Highlights</span>
                <ArrowUpRight size={13} className="stroke-[2.5]" />
              </span>
            </div>
          </div>
        </div>

        {/* Side Featured Card: Google Gemini Ambassador Session */}
        <div
          onClick={() => navigate('/workshop')}
          className="lg:col-span-5 group cursor-pointer relative rounded-3xl overflow-hidden bg-[#1C1D1A] border border-[#2A2A27] hover:border-accentLime/50 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between min-h-[380px] p-6 sm:p-8"
        >
          {/* Autoplaying Ambient Session Video */}
          <div className="absolute inset-0 z-0">
            <video
              src={encodeURI('/assets/Video/Shafeeq Gemini Session.mp4')}
              poster={encodeURI('/assets/Video/workshop coverimage.png')}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131311] via-[#131311]/70 to-[#131311]/40 group-hover:via-[#131311]/60 transition-colors pointer-events-none" />
          </div>

          {/* Top Tag & Indicator */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-accentLime uppercase bg-[#131311]/90 backdrop-blur-md border border-[#2A2A27] px-3.5 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
              <Video size={12} />
              <span>KEYNOTE EVENT</span>
            </span>
            <div className="w-10 h-10 rounded-full bg-[#131311]/90 backdrop-blur-md border border-[#2A2A27] group-hover:bg-accentLime group-hover:border-accentLime flex items-center justify-center text-white group-hover:text-[#131311] transition-all duration-300">
              <ArrowUpRight size={18} className="stroke-[2.5]" />
            </div>
          </div>

          {/* Bottom Content */}
          <div className="relative z-10 mt-auto pt-16">
            <span className="text-xs font-semibold text-textMuted uppercase tracking-wider block mb-1">
              SCAD College • September 28, 2026
            </span>
            <h3 className="text-2xl font-extrabold text-white tracking-tight group-hover:text-accentLime transition-colors drop-shadow-md">
              Google Gemini Ambassador Session
            </h3>
            
          </div>
        </div>

      </div>
    </section>
  );
}
