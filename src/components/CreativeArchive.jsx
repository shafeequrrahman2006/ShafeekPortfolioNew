import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { projectsData } from '../data/projectsData';

export default function CreativeArchive() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('ALL');

  const categories = ['ALL', 'BRANDING', 'UI DESIGN', 'N8N AUTOMATION', 'SYSTEM ARCHITECTURE'];

  const filteredProjects = activeFilter === 'ALL'
    ? projectsData
    : projectsData.filter((p) => p.category.toUpperCase().includes(activeFilter));

  return (
    <section id="projects" className="py-24 sm:py-28 px-6 max-w-6xl mx-auto w-full relative">
      
      {/* Section Header (ProjectOne style) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-accentLime uppercase mb-3 bg-[#1C1D1A] border border-[#2A2A27] px-3.5 py-1 rounded-full">
            <Sparkles size={12} />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase leading-none">
            Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentLime to-white">Works</span>
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                activeFilter === cat
                  ? 'bg-accentLime text-[#131311] shadow-glow-lime-sm'
                  : 'bg-[#1C1D1A] text-textLight border border-[#2A2A27] hover:border-[#41413F] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid (ProjectOne Work Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => navigate(`/project/${project.id}`)}
            className="group cursor-pointer bg-[#1C1D1A] border border-[#2A2A27] hover:border-accentLime/50 rounded-3xl p-4 sm:p-5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(0,0,0,0.8)] flex flex-col justify-between"
          >
            {/* Project Image Frame */}
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#131311] border border-[#2A2A27]/60">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131311]/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              
              {/* Top Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-accentLime bg-[#131311]/90 backdrop-blur-md border border-[#2A2A27] px-3 py-1 rounded-full shadow-sm">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Content & Action */}
            <div className="mt-5 px-2 flex items-end justify-between gap-4">
              <div className="space-y-1.5 flex-1">
                <div className="text-[11px] font-semibold text-textMuted uppercase tracking-wider">
                  {project.metaText || `Client: ${project.client} • ${project.duration}`}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-accentLime transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-textLight line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Floating Arrow Circle Button */}
              <div className="w-11 h-11 rounded-full bg-[#131311] border border-[#2A2A27] group-hover:bg-accentLime group-hover:border-accentLime flex items-center justify-center text-white group-hover:text-[#131311] transition-all duration-300 shadow-sm shrink-0">
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 stroke-[2.5]" />
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
