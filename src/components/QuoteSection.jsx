import { Quote } from 'lucide-react';

export default function QuoteSection() {
  return (
    <section className="py-16 sm:py-20 px-6 max-w-6xl mx-auto w-full">
      <div className="bg-[#1C1D1A] border border-[#2A2A27] rounded-3xl p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.6)]">
        
        {/* Subtle Watermark Quote Icon */}
        <Quote className="absolute -top-4 -right-4 w-32 h-32 text-[#2A2A27]/30 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-accentLime block mb-4">
              GUIDING PRINCIPLE
            </span>
            <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-snug tracking-tight">
              "Design is the silent ambassador of your brand."
            </blockquote>
          </div>

          <div className="flex flex-col items-start md:items-end shrink-0">
            <span className="text-xs font-bold tracking-[0.2em] text-white uppercase">
              — Paul Rand
            </span>
            <span className="text-[11px] text-textMuted uppercase tracking-wider mt-1">
              Legendary Graphic Designer
            </span>
            <div className="mt-3 w-12 h-[2px] bg-accentLime" />
          </div>
        </div>

      </div>
    </section>
  );
}
