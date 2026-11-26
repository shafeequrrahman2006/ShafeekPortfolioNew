import { Palette, GraduationCap, Sparkles, Rocket, CheckCircle2, Megaphone } from 'lucide-react';

const masteries = [
  {
    number: '01',
    icon: Palette,
    title: 'UI/UX & Product Design',
    description:
      'Creating simple, intuitive digital experiences focused on user needs, clear structure, easy navigation, and conversion-centered design.',
    features: [
      'StoryBrand UX Architecture',
      'Interactive Figma Prototyping',
      'Design Systems & Tokens',
      'Mobile & Web Responsive Layouts',
    ],
  },
  {
    number: '02',
    icon: Megaphone,
    title: 'Branding & Marketing',
    description:
      'Crafting distinct brand identities, visual systems, and growth-focused campaigns that build authority and connect with target audiences.',
    features: [
      'Brand Identity & Visual Systems',
      'Campaign Strategy & Content Direction',
      'Growth & Positioning Playbooks',
      'Multi-Channel Social & Launch Assets',
    ],
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Modern Web Development',
    description:
      'Developing ultra-fast, responsive web applications powered by modern frontend architectures with seamless motion and micro-interactions.',
    features: [
      'React, Vite & Tailwind CSS',
      'Component Architecture',
      'REST & Backend API Integration',
      'Performance & SEO Optimization',
    ],
  },
  {
    number: '04',
    icon: GraduationCap,
    title: 'Teaching & Knowledge Sharing',
    description:
      'Breaking complex technical concepts into actionable knowledge, conducting sessions, and mentoring students in design and AI.',
    features: [
      'Google Gemini Ambassador Keynotes',
      'College Workshops & Bootcamps',
      'Design & Tech Mentorship',
      'Community Leadership',
    ],
  },
];

export default function CoreMasteries() {
  return (
    <section id="capabilities" className="py-24 sm:py-28 px-6 max-w-6xl mx-auto w-full relative">
      
      {/* Section Header (ProjectOne style) */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-accentLime uppercase mb-3 bg-[#1C1D1A] border border-[#2A2A27] px-3.5 py-1 rounded-full">
          <Sparkles size={12} />
          <span>CORE CAPABILITIES</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-none">
          The Smarter Way To <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentLime to-white">Build &amp; Scale</span>
        </h2>
        <p className="mt-4 text-sm sm:text-base text-textLight max-w-xl">
          Everything required to take your product from raw idea to market-ready digital authority.
        </p>
      </div>

      {/* 4 Bento Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {masteries.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.number}
              className="group p-6 sm:p-8 rounded-3xl bg-[#1C1D1A] border border-[#2A2A27] hover:border-accentLime/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,0,0,0.7)] flex flex-col justify-between"
            >
              <div>
                {/* Top Number & Icon Row */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl sm:text-3xl font-black font-mono text-accentLime">
                    {item.number}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-[#131311] border border-[#2A2A27] group-hover:border-accentLime/50 flex items-center justify-center text-white group-hover:text-accentLime transition-colors">
                    <Icon size={22} />
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3 group-hover:text-accentLime transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-textLight leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Feature Checklist (ProjectOne style) */}
              <div className="pt-5 border-t border-[#2A2A27] space-y-2.5">
                {item.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5 text-xs text-textLight">
                    <CheckCircle2 size={14} className="text-accentLime shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
