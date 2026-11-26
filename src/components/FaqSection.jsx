import { useState } from 'react';
import { Plus, Minus, Sparkles } from 'lucide-react';

const faqs = [
  {
    q: 'What services do you specialize in?',
    a: 'I specialize in high-impact UI/UX design, modern full-stack web applications (React, Vite, Tailwind CSS), autonomous N8N workflow automations, and custom Google Gemini AI model integrations.',
  },
  {
    q: 'How do you integrate Google Gemini & AI into projects?',
    a: 'As a Google Gemini Ambassador, I integrate LLM endpoints, automated generative workflows, intelligent assistant bots, RAG pipelines, and automated content/data enrichment into client products.',
  },
  {
    q: 'What is your typical project timeline?',
    a: 'Standard UI/UX prototypes and focused web applications typically take between 1 to 3 weeks depending on scope. Automated N8N workflows and AI agents can often be deployed in just 2 to 5 days.',
  },
  {
    q: 'Can you work with both solo founders and established teams?',
    a: 'Absolutely. I collaborate with solo entrepreneurs, student agencies, and growing companies to either lead entire digital product initiatives from scratch or integrate directly into existing dev teams.',
  },
  {
    q: 'How do we kick off a collaboration?',
    a: 'Simply use the contact form below or reach out directly at shafeequrr309@gmail.com. We will set up a quick discovery session to define your goals, scope, and timeline.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section className="py-24 sm:py-28 px-6 max-w-4xl mx-auto w-full relative">
      
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center space-x-2 text-xs font-bold tracking-[0.2em] text-accentLime uppercase mb-3 bg-[#1C1D1A] border border-[#2A2A27] px-3.5 py-1 rounded-full">
          <Sparkles size={12} />
          <span>FREQUENT QUESTIONS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-none">
          Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentLime to-white">Questions</span>
        </h2>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-[#1C1D1A] border-accentLime/50 shadow-[0_12px_30px_rgba(0,0,0,0.6)]'
                  : 'bg-[#1C1D1A]/70 border-[#2A2A27] hover:border-[#41413F]'
              }`}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full p-5 sm:p-6 flex items-center justify-between text-left cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="text-base sm:text-lg font-bold text-white tracking-tight pr-4">
                  {faq.q}
                </span>
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                    isOpen
                      ? 'bg-accentLime border-accentLime text-[#131311]'
                      : 'bg-[#131311] border-[#2A2A27] text-white'
                  }`}
                >
                  {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-textLight leading-relaxed border-t border-[#2A2A27]/60 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </section>
  );
}

