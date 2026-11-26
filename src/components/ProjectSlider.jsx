import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ImageOff } from 'lucide-react';

const projects = [
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/workshop coverimage.png",
  },
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/Screenshot 2026-07-01 224528.png",
  },
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/IMG_0238.JPG",
  },
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/WhatsAp1p Image 2026-06-30 at 10.32.45 PM.jpeg",
  },
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/WhatsApp Image 2026-06-30 at 10.32.47 PM (1).jpeg",
  },
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/WhatsApp Image 2026-06-30 at 10.32.47 PM.jpeg",
  },
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/WhatsApp Image 2026-06-30 at 10.32.48 PM.jpeg",
  },
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/WhatsApp Image 2026-06-30 at 10.32.51 PM (1).jpeg",
  },
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/WhatsApp Image 2026-06-30 at 10.32.51 PM.jpeg",
  },
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/WhatsApp Image 2026-06-30 at 10.32.52 PM (1).jpeg",
  },
  {
    title: "Every moment counts",
    category: "THE JOURNEY SO FAR",
    imagePath: "/assets/Project5/WhatsApp Image 2026-06-30 at 10.32.53 PM.jpeg",
  },
];

export default function ProjectSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  // Auto Play Slider
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);
    setTilt({ x: normX, y: normY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const currentProject = projects[currentIndex];

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${-tilt.y * 12}deg) rotateY(${tilt.x * 12}deg)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
        transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
      }}
      className={`relative w-full max-w-[380px] h-[420px] rounded-2xl overflow-hidden bg-[#0D0D0D] border-2 transition-shadow duration-300 ${
        isHovered
          ? 'border-accentRed/50 shadow-[0_0_40px_rgba(255,42,42,0.25)]'
          : 'border-white/10 shadow-2xl'
      }`}
    >
      {/* Slider Content Stack */}
      <div className="relative w-full h-[320px] overflow-hidden bg-black">
        {projects.map((proj, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img
              src={proj.imagePath}
              alt={proj.title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="hidden w-full h-full bg-neutral-900 items-center justify-center text-textGrey">
              <ImageOff size={40} />
            </div>
          </div>
        ))}

        {/* Glare effect on hover */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none z-20"
            style={{
              background: `radial-gradient(circle at ${50 + tilt.x * 40}% ${
                50 + tilt.y * 40
              }%, rgba(255,255,255,0.12), transparent 70%)`,
            }}
          />
        )}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded bg-black/60 hover:bg-accentRed text-white border border-white/10 hover:border-transparent transition-all duration-200"
          aria-label="Previous Slide"
        >
          <ArrowLeft size={16} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded bg-black/60 hover:bg-accentRed text-white border border-white/10 hover:border-transparent transition-all duration-200"
          aria-label="Next Slide"
        >
          <ArrowRight size={16} />
        </button>

        {/* Indicator Dots */}
        <div className="absolute bottom-3 left-0 right-0 z-30 flex justify-center space-x-1.5">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-6 bg-accentRed' : 'w-1.5 bg-white/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Card Footer Metadata */}
      <div className="p-5 bg-[#0D0D0D] h-[100px] flex flex-col justify-center">
        <span className="text-[10px] font-black tracking-[0.2em] text-accentRed uppercase">
          {currentProject.category}
        </span>
        <h4 className="text-lg font-bold text-white tracking-tight mt-1">
          {currentProject.title}
        </h4>
      </div>
    </div>
  );
}
