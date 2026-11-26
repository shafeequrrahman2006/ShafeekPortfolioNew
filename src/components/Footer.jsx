import { ArrowUp } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#131311] py-14 px-6 border-t border-[#2A2A27] relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col space-y-10">
        
        {/* Top Row: Logo, Nav, and Back to Top */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#2A2A27]">
          {/* Brand */}
          <div className="flex items-center space-x-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-accentLime" />
            <span className="text-lg font-black tracking-tight text-white">
              SHAFEEK
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-textMuted uppercase bg-[#1C1D1A] border border-[#2A2A27] px-2 py-0.5 rounded-full">
              STUDIO
            </span>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-textLight">
            <button
              onClick={() => scrollToSection('home')}
              className="hover:text-accentLime transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="hover:text-accentLime transition-colors cursor-pointer"
            >
              Work
            </button>
            <button
              onClick={() => scrollToSection('ambassador')}
              className="hover:text-accentLime transition-colors cursor-pointer"
            >
              Ambassador
            </button>
            <button
              onClick={() => scrollToSection('capabilities')}
              className="hover:text-accentLime transition-colors cursor-pointer"
            >
              Capabilities
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="hover:text-accentLime transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="hover:text-accentLime transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-xs font-bold text-textLight hover:text-white bg-[#1C1D1A] border border-[#2A2A27] hover:border-accentLime/50 px-4 py-2 rounded-full transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={14} className="text-accentLime" />
          </button>
        </div>

        {/* Bottom Row: Copyright & Socials */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-textMuted">
          <div>
            © {new Date().getFullYear()} Shafeequr Rahman. All rights reserved. Crafted with Framer aesthetic in React.
          </div>

          <div className="flex items-center space-x-6 font-semibold">
            <a
              href="https://github.com/shafeequrrahman2006"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accentLime transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/sqrahman18/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accentLime transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href="mailto:shafeequrr309@gmail.com"
              className="hover:text-accentLime transition-colors"
            >
              Email ↗
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
