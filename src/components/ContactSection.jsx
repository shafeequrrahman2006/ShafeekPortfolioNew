import { useState } from 'react';
import { Mail, MapPin, Send, Check, Copy, Sparkles, Clock } from 'lucide-react';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('shafeequrr309@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    const mailSubject = subject.trim() ? subject : 'Project Inquiry - Shafeek Portfolio';
    const mailBody = `Name: ${name}\nEmail: ${email}\n\nProject Scope:\n${message}`;
    const mailtoUrl = `mailto:shafeequrr309@gmail.com?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-24 sm:py-28 px-6 max-w-6xl mx-auto w-full relative">
      
      {/* Background Subtle Radial Glow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-10 w-[600px] h-[400px] pointer-events-none rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(198, 253, 80, 0.15) 0%, rgba(19, 19, 17, 0) 70%)',
          filter: 'blur(90px)',
        }}
      />

      <div className="relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-accentLime uppercase mb-3 bg-[#1C1D1A] border border-[#2A2A27] px-3.5 py-1 rounded-full">
            <Sparkles size={12} />
            <span>START A CONVERSATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase leading-[1.08]">
            Let’s Build Something <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentLime via-[#D9FF66] to-white">
              Extraordinary.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-textLight leading-relaxed">
            Have an upcoming project, a product idea, or need an AI &amp; UX keynote speaker? Let's connect and make it reality.
          </p>
        </div>

        {/* Contact Grid (ProjectOne style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info Card */}
          <div className="lg:col-span-5 bg-[#1C1D1A] p-6 sm:p-8 rounded-3xl border border-[#2A2A27] space-y-6 flex flex-col justify-between shadow-xl">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-accentLime block mb-2">
                DIRECT CONTACT
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Get in touch directly
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-textLight leading-relaxed">
                I typically respond within 12–24 hours on business days.
              </p>
            </div>

            {/* Email Copy Box */}
            <div className="p-4 rounded-2xl bg-[#131311] border border-[#2A2A27] flex items-center justify-between">
              <div className="flex items-center space-x-3 overflow-hidden">
                <div className="w-9 h-9 rounded-xl bg-[#1C1D1A] flex items-center justify-center text-accentLime shrink-0">
                  <Mail size={16} />
                </div>
                <div className="overflow-hidden">
                  <div className="text-[10px] text-textMuted uppercase font-bold">Email</div>
                  <div className="text-xs sm:text-sm font-mono text-white truncate">
                    shafeequrr309@gmail.com
                  </div>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl bg-[#1C1D1A] hover:bg-accentLime text-textLight hover:text-[#131311] transition-all cursor-pointer shrink-0 ml-2"
                title="Copy email to clipboard"
              >
                {copied ? <Check size={16} className="text-[#131311]" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Micro Details List */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-3 text-xs text-textLight">
                <MapPin size={16} className="text-accentLime shrink-0" />
                <span>Tamil Nadu, India • Worldwide Remote</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-textLight">
                <Clock size={16} className="text-accentLime shrink-0" />
                <span>Response Time: Under 24 Hours</span>
              </div>
            </div>

            {/* Social Pill Links */}
            <div className="pt-4 border-t border-[#2A2A27] flex flex-wrap gap-2">
              <a
                href="https://www.linkedin.com/in/sqrahman18/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold px-4 py-2 rounded-full bg-[#131311] border border-[#2A2A27] hover:border-accentLime text-textLight hover:text-white transition-all"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/shafeequrrahman2006"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold px-4 py-2 rounded-full bg-[#131311] border border-[#2A2A27] hover:border-accentLime text-textLight hover:text-white transition-all"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-[#1C1D1A] p-6 sm:p-10 rounded-3xl border border-[#2A2A27] shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-textMuted mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="w-full bg-[#131311] border border-[#2A2A27] focus:border-accentLime rounded-2xl px-4 py-3.5 text-sm text-white placeholder-textMuted/50 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-textMuted mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className="w-full bg-[#131311] border border-[#2A2A27] focus:border-accentLime rounded-2xl px-4 py-3.5 text-sm text-white placeholder-textMuted/50 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-textMuted mb-2">
                  Project Type / Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="UI/UX Design, Web Dev, AI Workflow, Speaking..."
                  className="w-full bg-[#131311] border border-[#2A2A27] focus:border-accentLime rounded-2xl px-4 py-3.5 text-sm text-white placeholder-textMuted/50 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-textMuted mb-2">
                  Message / Project Details
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your vision, goals, and timeline..."
                  className="w-full bg-[#131311] border border-[#2A2A27] focus:border-accentLime rounded-2xl px-4 py-3.5 text-sm text-white placeholder-textMuted/50 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 bg-accentLime hover:bg-accentLimeHover text-[#131311] text-xs font-bold uppercase tracking-wider py-4 rounded-full transition-all duration-200 shadow-glow-lime hover:scale-[1.01] cursor-pointer"
              >
                <span>Send Message</span>
                <Send size={15} className="stroke-[2.5]" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
