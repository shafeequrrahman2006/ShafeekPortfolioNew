import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { projectsData } from '../data/projectsData';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const projectId = parseInt(id, 10);
  const project = projectsData.find((p) => p.id === projectId) || projectsData[0];
  const nextProject = projectsData.find((p) => p.id === (projectId + 1) % projectsData.length);

  return (
    <div className="relative min-h-screen bg-backgroundBlack text-white">
      <Navbar />

      <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center space-x-2 text-sm font-bold text-white/70 hover:text-white transition-colors mb-12"
        >
          <ArrowLeft size={18} />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Fixed/Sticky Left Metadata Content */}
          <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-32">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {project.title}
            </h1>

            <p className="mt-4 text-base text-textGrey leading-relaxed font-normal">
              {project.description}
            </p>

            <div className="mt-8 w-full divide-y divide-white/10 border-t border-b border-white/10">
              <div className="py-3 flex justify-between items-center text-sm">
                <span className="font-bold text-white">Category:</span>
                <span className="text-textGrey">{project.category}</span>
              </div>
              <div className="py-3 flex justify-between items-center text-sm">
                <span className="font-bold text-white">Client:</span>
                <span className="text-textGrey">{project.client}</span>
              </div>
              {project.duration && (
                <div className="py-3 flex justify-between items-center text-sm">
                  <span className="font-bold text-white">Duration:</span>
                  <span className="text-textGrey">{project.duration}</span>
                </div>
              )}
              {project.role && (
                <div className="py-3 flex justify-between items-start gap-6 text-sm">
                  <span className="font-bold text-white shrink-0">Role:</span>
                  <span className="text-textGrey text-right leading-relaxed">{project.role}</span>
                </div>
              )}
              {project.date && (
                <div className="py-3 flex justify-between items-center text-sm">
                  <span className="font-bold text-white">Date:</span>
                  <span className="text-textGrey">{project.date}</span>
                </div>
              )}
              {project.location && (
                <div className="py-3 flex justify-between items-center text-sm">
                  <span className="font-bold text-white">Location:</span>
                  <span className="text-textGrey">{project.location}</span>
                </div>
              )}
              {project.tools && (
                <div className="py-3 flex justify-between items-start gap-6 text-sm">
                  <span className="font-bold text-white shrink-0">Tools:</span>
                  <span className="text-textGrey text-right leading-relaxed">{project.tools}</span>
                </div>
              )}
              {project.highlight && (
                <div className="py-3 flex justify-between items-start gap-6 text-sm">
                  <span className="font-bold text-white shrink-0">Highlight:</span>
                  <span className="text-accentLime font-semibold text-right leading-relaxed">{project.highlight}</span>
                </div>
              )}
              {project.techStack && (
                <div className="py-3 flex justify-between items-start gap-6 text-sm">
                  <span className="font-bold text-white shrink-0">Tech Stack:</span>
                  <span className="text-textGrey text-right leading-relaxed">{project.techStack}</span>
                </div>
              )}
            </div>

            {project.reportUrl && (
              <div className="mt-8">
                <a
                  href={project.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-full bg-accentLime hover:bg-accentLimeHover text-[#131311] text-xs font-bold tracking-wider transition-all uppercase shadow-glow-lime-sm hover:scale-[1.02]"
                >
                  <span>VIEW PROJECT REPORT</span>
                  <ArrowUpRight size={15} className="stroke-[2.5]" />
                </a>
              </div>
            )}

            {project.liveSiteUrl && (
              <div className="mt-8">
                <a
                  href={project.liveSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-full bg-accentLime hover:bg-accentLimeHover text-[#131311] text-xs font-bold tracking-wider transition-all uppercase shadow-glow-lime-sm hover:scale-[1.02]"
                >
                  <span>Visit Live Site</span>
                  <ExternalLink size={14} className="stroke-[2.5]" />
                </a>
              </div>
            )}
          </div>

          {/* Right Images Showcase Gallery */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-3xl overflow-hidden border border-[#2A2A27] shadow-2xl bg-[#1C1D1A]">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-auto max-h-[500px] object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>

            {project.additionalImages &&
              project.additionalImages.map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl overflow-hidden border border-[#2A2A27] shadow-xl bg-[#1C1D1A]"
                >
                  <img
                    src={imgUrl}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    className={`w-full h-auto max-h-[500px] ${
                      project.id === 2 || project.id === 3
                        ? 'object-contain bg-[#131311]'
                        : 'object-cover'
                    }`}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              ))}
          </div>

        </div>

        {/* Next Project Footer Bar */}
        {nextProject && (
          <div
            onClick={() => navigate(`/project/${nextProject.id}`)}
            className="mt-24 cursor-pointer pt-12 border-t border-b border-[#2A2A27] py-10 flex items-center justify-between group hover:border-accentLime/50 transition-colors"
          >
            <div>
              <span className="text-xs font-semibold text-textMuted uppercase tracking-wider">
                Next Project
              </span>
              <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-accentLime transition-colors">
                {nextProject.title}
              </h3>
            </div>
            <div className="p-4 rounded-full bg-[#1C1D1A] border border-[#2A2A27] group-hover:bg-accentLime group-hover:border-transparent text-white group-hover:text-[#131311] transition-all">
              <ArrowRight size={22} className="stroke-[2.5]" />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
