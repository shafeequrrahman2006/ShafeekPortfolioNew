import { Sparkles, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    description:
      'We unpack your goals, core audience, and value proposition. Defining user journeys and architectural benchmarks before writing a single line of code.',
  },
  {
    step: '02',
    title: 'High-Fidelity UI/UX',
    description:
      'Designing bespoke, conversion-centered interfaces in Figma. Interactive prototypes, motion design, and visual hierarchy aligned with your brand.',
  },
  {
    step: '03',
    title: 'Modern Code & AI Workflow',
    description:
      'Building with lightning-fast React, Vite, and Tailwind CSS. Implementing Google Gemini LLM integrations and autonomous N8N business pipelines.',
  },
  {
    step: '04',
    title: 'Review, Polish & Launch',
    description:
      'Cross-device testing, SEO optimization, and performance audits. Seamless deployment to production with post-launch reliability.',
  },
];

export default function TimelineSection() {
  return (
    <section id="process" className="py-24 sm:py-28 px-6 max-w-6xl mx-auto w-full relative">
      
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-accentLime uppercase mb-3 bg-[#1C1D1A] border border-[#2A2A27] px-3.5 py-1 rounded-full">
          <Sparkles size={12} />
          <span>EXECUTION ROADMAP</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-none">
          How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentLime to-white">Works</span>
        </h2>
        <p className="mt-4 text-sm sm:text-base text-textLight max-w-lg">
          A streamlined, four-stage process designed to move rapidly from concept to high-impact launch.
        </p>
      </div>

      {/* 4 Step Cards Grid (ProjectOne style) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((item, idx) => (
          <div
            key={item.step}
            className="group bg-[#1C1D1A] border border-[#2A2A27] hover:border-accentLime/50 p-6 sm:p-7 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.7)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-3xl font-black font-mono text-accentLime">
                  {item.step}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-textMuted bg-[#131311] px-2.5 py-1 rounded-full border border-[#2A2A27]">
                  Phase {idx + 1}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white tracking-tight mb-2.5 group-hover:text-accentLime transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-textLight leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#2A2A27] flex items-center justify-between text-[11px] font-semibold text-textMuted group-hover:text-accentLime transition-colors">
              <span>Ready to initiate</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

