import { ArrowRight, Sparkles, MapPin, Award } from 'lucide-react';

export default function AboutSection() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      className="relative w-full scroll-mt-24 sm:scroll-mt-28 py-20 sm:py-24 overflow-hidden select-none"
    >
      {/* Background Ambient Radial Glow */}
      <div
        className="absolute right-[8%] lg:right-[18%] top-1/2 -translate-y-1/2 w-[400px] lg:w-[520px] h-[400px] lg:h-[520px] pointer-events-none rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(198, 253, 80, 0.12) 0%, rgba(19, 19, 17, 0) 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-accentLime uppercase mb-3 bg-[#1C1D1A] border border-[#2A2A27] px-3.5 py-1 rounded-full">
            <Sparkles size={12} />
            <span>BEHIND THE WORK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-none">
            About &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentLime to-white">Philosophy</span>
          </h2>
        </div>

        {/* Main Bento Card (ProjectOne style) */}
        <div className="bg-[#1C1D1A] border border-[#2A2A27] rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center relative z-10">
            
            {/* Left Column: Eyebrow + Headline */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Tagline */}
              <div className="flex items-center gap-2 mb-4 lg:mb-5 bg-[#131311] border border-[#2A2A27] px-3.5 py-1.5 rounded-full">
                <span className="w-2 h-2 bg-accentLime rounded-full inline-block animate-pulse" />
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] text-textLight uppercase">
                  DESIGNER • DEVELOPER • CREATOR
                </span>
              </div>

              {/* Display Headline */}
              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] xl:text-[52px] font-black uppercase tracking-tight leading-[1.02] text-left">
                <span className="text-white block drop-shadow-sm">
                  DESIGN THAT
                </span>
                <span className="text-textMuted/60 block mt-1 transition-colors duration-300 hover:text-white/60">
                  CONVERTS VISITORS
                </span>
                <span className="text-textMuted/60 block mt-1 transition-colors duration-300 hover:text-white/60">
                  INTO BUYERS
                </span>
              </h3>

              <p className="mt-5 text-sm sm:text-base text-textLight leading-relaxed max-w-xl">
                I combine rigorous UX design with modern engineering principles to turn complex ideas into intuitive, conversion-focused digital products. Always exploring cutting-edge AI workflows, teaching, and empowering the next generation of builders.
              </p>

              {/* Badges / Micro Facts */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs text-textLight bg-[#131311] border border-[#2A2A27] px-3 py-1.5 rounded-xl">
                  <MapPin size={13} className="text-accentLime" />
                  <span>Tamil Nadu, India</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-textLight bg-[#131311] border border-[#2A2A27] px-3 py-1.5 rounded-xl">
                  <Award size={13} className="text-accentLime" />
                  <span>Google Student Ambassador</span>
                </span>
              </div>
            </div>

            {/* Right Column: Profile Cutout */}
            <div className="lg:col-span-5 relative flex justify-center items-end min-h-[260px] sm:min-h-[310px] lg:min-h-[350px]">
              
              {/* Circular Backdrop Graphic */}
              <div
                className="absolute w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] lg:w-[300px] lg:h-[300px] rounded-full top-1/2 -translate-y-1/2 right-1/2 translate-x-1/2 lg:right-6 lg:translate-x-0 z-0 pointer-events-none shadow-[0_0_60px_rgba(198,253,80,0.12)]"
                style={{
                  background: 'radial-gradient(circle at 35% 35%, #2A2A27 0%, #1C1D1A 60%, #131311 100%)',
                  border: '1px solid rgba(198, 253, 80, 0.2)',
                }}
              />

              {/* Profile Cutout Image */}
              <div className="relative z-10 w-full flex justify-center lg:justify-end items-end">
                <img
                  src={encodeURI('/assets/images/Profile/Shafeeq Profile.png')}
                  alt="Shafeequr Rahman"
                  className="w-auto max-w-[240px] sm:max-w-[300px] lg:max-w-[340px] h-[260px] sm:h-[310px] lg:h-[350px] object-contain object-bottom drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)] pointer-events-none select-none"
                  loading="eager"
                />
              </div>

              {/* "LETS CONNECT" Circular Badge Button (ProjectOne style) */}
              <button
                onClick={scrollToContact}
                aria-label="Let's connect"
                className="group absolute z-30 left-2 sm:left-6 lg:-left-10 bottom-4 sm:bottom-6 lg:bottom-4 w-20 h-20 sm:w-22 sm:h-22 rounded-full flex flex-col items-center justify-center text-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_8px_25px_rgba(0,0,0,0.8)] hover:shadow-glow-lime bg-[#131311] border border-accentLime hover:bg-accentLime text-accentLime hover:text-[#131311] cursor-pointer"
              >
                <span className="text-[9px] sm:text-[10px] font-black tracking-[0.18em] uppercase leading-tight">
                  LETS CONNECT
                </span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-1 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

            </div>

          </div>

          {/* Large Typography: SHAFEEQUR RAHMAN across the bottom */}
          <div className="relative z-20 mt-8 sm:mt-10 pt-6 border-t border-[#2A2A27]/80 w-full px-1 overflow-visible select-none">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[76px] xl:text-[92px] text-[clamp(1.8rem,6.8vw,5.8rem)] font-black tracking-tight text-white/90 leading-none uppercase drop-shadow-md text-center w-full whitespace-nowrap">
              SHAFEEQUR RAHMAN
            </h1>
          </div>

        </div>

      </div>
    </section>
  );
}
