import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

const CATEGORY_ICONS = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
};

export default function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="skills"
      eyebrow="Capabilities"
      title="Technical Skills"
      subtitle="Core languages, frameworks, databases, and developer tools I use to design and build full-stack web applications."
      alternate
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((group, idx) => {
          const Icon = CATEGORY_ICONS[group.iconName] || Code2;
          return (
            <motion.div
              key={group.category}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="cinema-card cinema-card-hover flex flex-col rounded-2xl p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B91C32]/40 bg-[#B91C32]/15 text-[#EF3340]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#F5F5F5]">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#090909]/70 px-3.5 py-2 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#B91C32]/60"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#EF3340]" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
