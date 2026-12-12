import { motion, useReducedMotion } from 'framer-motion';

export default function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  alternate = false,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id={id}
      className={`relative py-24 sm:py-28 ${alternate ? 'section-surface-alt' : ''} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title) && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="mb-14 max-w-2xl"
          >
            {eyebrow && (
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-[#F5F5F5] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EF3340]" />
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-base leading-relaxed text-[#929292] sm:text-lg">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}

        {children}
      </div>
    </section>
  );
}
