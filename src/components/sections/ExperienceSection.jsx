import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Building2, Calendar } from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';
import { CERTIFICATIONS, EXPERIENCES } from '../../data/portfolioData';

export default function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="experience"
      eyebrow="Journey"
      title="Internship Experience"
      subtitle="Hands-on industry training in MERN stack and Java full-stack web development, complemented by verified technical certifications."
    >
      {/* Vertical Internship Timeline */}
      <div className="relative space-y-8 pl-6 sm:pl-8">
        {/* Vertical Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-[#EF3340] via-[#B91C32]/45 to-white/10 sm:left-3"
        />

        {EXPERIENCES.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="relative"
          >
            {/* Timeline Node */}
            <span
              aria-hidden="true"
              className="absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#EF3340] bg-[#090909] sm:-left-[28px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#EF3340]" />
            </span>

            <article className="cinema-card cinema-card-hover rounded-2xl p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2 text-[#EF3340]">
                    <Briefcase className="h-4 w-4" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                      Internship
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#F5F5F5]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#929292]">
                    <Building2 className="h-4 w-4 text-[#B91C32]" />
                    {exp.company}
                  </p>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#B91C32]/40 bg-[#B91C32]/15 px-3.5 py-1 font-mono text-xs font-medium text-[#F5F5F5]">
                  <Calendar className="h-3.5 w-3.5 text-[#EF3340]" />
                  {exp.duration}
                </span>
              </div>

              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-[#929292]">
                {exp.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EF3340]"
                    />
                    <span className="leading-relaxed text-[#F5F5F5]/85">{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </motion.div>
        ))}
      </div>

      {/* Certifications Subsection inside Experience */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mt-16"
      >
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B91C32]/40 bg-[#B91C32]/15 text-[#EF3340]">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-[#F5F5F5]">
              Certifications
            </h3>
            <p className="text-sm text-[#929292]">
              Completed technical courses and industry training programs
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="cinema-card cinema-card-hover flex items-start gap-3.5 rounded-2xl p-5"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#B91C32]/35 bg-[#B91C32]/15 text-[#EF3340]">
                <Award className="h-4 w-4" />
              </span>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#F5F5F5] sm:text-base">
                  {cert.title}
                </h4>
                <p className="mt-1 font-mono text-xs text-[#929292]">
                  Issued by {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
