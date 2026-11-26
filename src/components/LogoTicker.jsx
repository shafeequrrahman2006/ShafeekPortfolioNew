// Logos from public/assets/images/logos
const LOGOS = [
  {
    id: 'logo-mark',
    name: 'Brand Mark',
    src: encodeURI('/assets/images/logos/02 (1) (1).png'),
    className: 'h-9 sm:h-10 md:h-11 w-auto max-w-[50px]',
  },
  {
    id: 'brand-identity',
    name: 'Brand Identity Partner',
    src: encodeURI('/assets/images/logos/Group 82.png'),
    className: 'h-8 sm:h-9 md:h-10 w-auto max-w-[75px]',
  },
  {
    id: 'design-partner',
    name: 'Design Partner',
    src: encodeURI('/assets/images/logos/Group 94.png'),
    className: 'h-5 sm:h-6 md:h-6.5 w-auto max-w-[150px]',
  },
  {
    id: 'enterprise-client',
    name: 'Enterprise Client',
    src: encodeURI('/assets/images/logos/images (1).png'),
    className: 'h-6 sm:h-7 md:h-7.5 w-auto max-w-[115px]',
  },
  {
    id: 'mk-balan',
    name: 'MK Balan',
    src: encodeURI('/assets/images/logos/MK.பாலன்.png'),
    className: 'h-5 sm:h-6 md:h-6.5 w-auto max-w-[150px]',
  },
  {
    id: 'selvam-cabs',
    name: 'Selvam Cabs',
    src: encodeURI('/assets/images/logos/Selvam Cabs.png'),
    className: 'h-5 sm:h-6 md:h-7 w-auto max-w-[145px]',
  },
  {
    id: 'vector-agency',
    name: 'Vector Agency',
    src: encodeURI('/assets/images/logos/Vector.png'),
    className: 'h-6 sm:h-7 md:h-8 w-auto max-w-[90px]',
  },
];

const MARQUEE_ITEMS = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

export default function LogoTicker() {
  return (
    <section className="relative w-full py-12 md:py-16 overflow-hidden border-y border-[#2A2A27] bg-[#131311] select-none">
      {/* Background Subtle Ambient Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(198, 253, 80, 0.05) 0%, rgba(19, 19, 17, 0) 70%)',
        }}
      />

      {/* Header Accent */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 mb-8 flex items-center justify-center gap-3">
        <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-accentLime" />
        <span className="text-[11px] sm:text-xs font-bold tracking-[0.25em] text-textMuted uppercase text-center">
          WORKED WITH &amp; RECOGNIZED BY
        </span>
        <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-accentLime" />
      </div>

      {/* Ticker Container with Left & Right Gradient Fade Masks */}
      <div className="marquee-container group relative w-full overflow-hidden flex items-center">
        {/* Left Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 bg-gradient-to-r from-[#131311] via-[#131311]/90 to-transparent z-20 pointer-events-none" />

        {/* Right Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 bg-gradient-to-l from-[#131311] via-[#131311]/90 to-transparent z-20 pointer-events-none" />

        {/* Scrolling Track */}
        <div className="animate-marquee-infinite flex items-center py-2">
          {MARQUEE_ITEMS.map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className="flex items-center justify-center px-8 sm:px-10 md:px-12 shrink-0 transition-transform duration-300"
            >
              <img
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                className={`
                  ${logo.className}
                  object-contain
                  filter brightness-0 invert
                  opacity-55 hover:opacity-100
                  transition-all duration-300 ease-out
                  hover:scale-105
                  hover:drop-shadow-[0_0_12px_rgba(198,253,80,0.35)]
                  cursor-pointer
                `}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
