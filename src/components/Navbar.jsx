import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { label: 'Work', id: 'projects' },
    { label: 'Ambassador', id: 'ambassador' },
    { label: 'Capabilities', id: 'capabilities' },
    { label: 'About', id: 'about' },
    { label: 'Process', id: 'process' },
  ];

  return (
    <header className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-5xl transition-all duration-300">
      <div
        className={`w-full flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border transition-all duration-300 ${
          isScrolled
            ? 'bg-[#131311]/90 backdrop-blur-xl border-[#2A2A27] shadow-[0_16px_36px_rgba(0,0,0,0.7)]'
            : 'bg-[#131311]/75 backdrop-blur-md border-[#2A2A27]/80 shadow-[0_8px_24px_rgba(0,0,0,0.4)]'
        }`}
      >
        {/* Brand Logo with Live Status Dot */}
        <button
          onClick={() => scrollToSection('home')}
          className="flex items-center space-x-2.5 group cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accentLime opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accentLime" />
          </span>
          <span className="text-sm sm:text-base font-extrabold tracking-tight text-white group-hover:text-accentLime transition-colors">
            SHAFEEK
          </span>
          <span className="hidden sm:inline-block text-[10px] font-semibold tracking-wider text-textMuted uppercase bg-[#1C1D1A] border border-[#2A2A27] px-2 py-0.5 rounded-full">
            PORTFOLIO
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-[#1C1D1A]/80 border border-[#2A2A27] px-3 py-1.5 rounded-full">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-xs font-medium text-textLight hover:text-white hover:bg-white/5 px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <button
            onClick={() => scrollToSection('contact')}
            className="flex items-center space-x-1.5 bg-accentLime hover:bg-accentLimeHover text-[#131311] text-xs font-bold tracking-tight px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-200 shadow-glow-lime-sm hover:scale-[1.03] cursor-pointer"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={14} className="stroke-[2.5]" />
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-textLight hover:text-white p-2 rounded-full bg-[#1C1D1A] border border-[#2A2A27] cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-5 bg-[#1C1D1A]/95 backdrop-blur-2xl border border-[#2A2A27] rounded-3xl shadow-2xl flex flex-col space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-left text-sm font-semibold text-textLight hover:text-accentLime py-2 px-3 rounded-xl hover:bg-white/5 transition-colors"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-[#2A2A27]">
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full flex items-center justify-center space-x-2 bg-accentLime text-[#131311] text-xs font-bold py-3 rounded-xl"
            >
              <span>Get In Touch</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
