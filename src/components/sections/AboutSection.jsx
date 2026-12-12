import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Code, GraduationCap, Layers, Sparkles } from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';
import { ABOUT_DATA } from '../../data/portfolioData';

const HIGHLIGHT_ICONS = [Layers, Code, Sparkles];

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="about"
      eyebrow="Background"
      title="About Me"
      subtitle="Information Technology undergraduate focused on crafting reliable, modern web applications from frontend UI to backend APIs."
      alternate
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Narrative & Education Card */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="cinema-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="space-y-4 text-base leading-relaxed text-[#929292]">
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? 'text-[#F5F5F5]/90' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-white/10 bg-[#090909]/70 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B91C32]/40 bg-[#B91C32]/15 text-[#EF3340]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F5F5]">
                    {ABOUT_DATA.degree}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#929292]">
                    {ABOUT_DATA.college}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B91C32]/40 bg-[#B91C32]/15 px-3 py-1 font-mono text-xs font-medium text-[#F5F5F5]">
                <Calendar className="h-3.5 w-3.5 text-[#EF3340]" />
                {ABOUT_DATA.period}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Engineering Focus Cards */}
        <div className="grid gap-4 lg:col-span-5">
          {ABOUT_DATA.highlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="cinema-card cinema-card-hover rounded-2xl p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B91C32]/40 bg-[#B91C32]/15 text-[#EF3340]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F5F5F5]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#929292]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
