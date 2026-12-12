import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Database,
  Download,
  Github,
  Layers,
  Linkedin,
  MapPin,
  Server,
  Terminal,
} from 'lucide-react';
import profilePhoto from '../../assets/profile.jpg';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useTypewriter } from '../../hooks/useTypewriter';

const FLOATING_TECH = [
  {
    icon: Code2,
    label: 'React & JS',
    position: '-left-3 top-8 sm:-left-6',
    delay: 0,
    duration: 4.6,
  },
  {
    icon: Server,
    label: 'Node & Express',
    position: '-right-3 top-14 sm:-right-6',
    delay: 0.5,
    duration: 5.2,
  },
  {
    icon: Database,
    label: 'MongoDB & MySQL',
    position: '-left-2 bottom-12 sm:-left-5',
    delay: 1.0,
    duration: 4.9,
  },
  {
    icon: Layers,
    label: 'Full Stack',
    position: '-right-2 bottom-8 sm:-right-5',
    delay: 0.3,
    duration: 5.5,
  },
];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const { text: typedRole } = useTypewriter(PERSONAL_INFO.typingRoles);
  const [resumeNotice, setResumeNotice] = useState(null);
  const [checkingResume, setCheckingResume] = useState(false);

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const handleResumeDownload = async () => {
    setResumeNotice(null);
    setCheckingResume(true);
    try {
      const response = await fetch(PERSONAL_INFO.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = PERSONAL_INFO.resumePath;
        link.download = PERSONAL_INFO.resumeFilename;
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        setResumeNotice(
          'Resume PDF not added yet. Place your file at public/resume/S_Sanjay_Resume.pdf to enable direct downloads.'
        );
      }
    } catch {
      setResumeNotice(
        'Unable to verify resume file. Place your PDF at public/resume/S_Sanjay_Resume.pdf.'
      );
    } finally {
      setCheckingResume(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center py-20 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Content Column */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="order-2 lg:order-1 lg:col-span-7"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#929292] backdrop-blur-md"
          >
            <span className="inline-flex items-center gap-1.5 text-[#F5F5F5]">
              <Terminal className="h-3.5 w-3.5 text-[#EF3340]" />
              Open to Software Developer Roles
            </span>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1 text-[#929292]">
              <MapPin className="h-3.5 w-3.5 text-[#B91C32]" />
              {PERSONAL_INFO.location}
            </span>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="font-display text-lg font-medium tracking-wide text-[#EF3340] sm:text-xl"
          >
            Hi, I&apos;m {PERSONAL_INFO.name}
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-3 font-display text-4xl font-bold leading-[1.12] tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[3.25rem]"
          >
            <span>Aspiring Software Developer</span>
            <span className="text-[#B91C32]"> | </span>
            <span className="text-[#EF3340]">Full Stack Developer</span>
          </motion.h1>

          {/* Typing Role Line */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-5 flex items-center gap-2 font-mono text-sm text-[#F5F5F5] sm:text-base"
            aria-live="polite"
          >
            <span className="font-semibold text-[#EF3340]">&gt;</span>
            <span>{typedRole}</span>
            {!shouldReduceMotion && (
              <span
                aria-hidden="true"
                className="inline-block h-4 w-0.5 animate-pulse bg-[#EF3340]"
              />
            )}
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#929292] sm:text-lg"
          >
            {PERSONAL_INFO.introduction}
          </motion.p>

          {/* Primary & Secondary Action Buttons */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              href="#contact"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#EF3340]/35 bg-[#B91C32] px-6 py-2.5 text-sm font-semibold text-[#F5F5F5] shadow-crimson-soft transition hover:bg-[#9E172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909]"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <motion.button
              type="button"
              onClick={handleResumeDownload}
              disabled={checkingResume}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-[#F5F5F5] backdrop-blur-md transition hover:border-[#B91C32]/60 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Download className="h-4 w-4 text-[#EF3340]" />
              {checkingResume ? 'Checking...' : 'Download Resume'}
            </motion.button>

            <div className="flex items-center gap-2.5">
              <motion.a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit S. Sanjay on GitHub"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] backdrop-blur-md transition hover:border-[#B91C32]/60 hover:text-[#EF3340] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340]"
              >
                <Github className="h-4 w-4 text-[#EF3340]" />
                <span>GitHub</span>
              </motion.a>

              <motion.a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit S. Sanjay on LinkedIn"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] backdrop-blur-md transition hover:border-[#B91C32]/60 hover:text-[#EF3340] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340]"
              >
                <Linkedin className="h-4 w-4 text-[#EF3340]" />
                <span>LinkedIn</span>
              </motion.a>
            </div>
          </motion.div>

          {resumeNotice && (
            <p
              role="status"
              className="mt-4 max-w-xl rounded-xl border border-[#B91C32]/40 bg-[#B91C32]/15 px-4 py-2.5 text-xs leading-relaxed text-[#F5F5F5]"
            >
              {resumeNotice}
            </p>
          )}
        </motion.div>

        {/* Right Portrait Column with subtle scroll parallax */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: portraitParallaxY }}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div className="relative flex items-center justify-center p-4 sm:p-6">
            {/* Subtle crimson ambient aura behind portrait */}
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full bg-[#B91C32]/15 blur-3xl"
            />

            {/* Dark framed portrait container */}
            <div className="relative rounded-[2rem] border border-white/10 bg-[#111113] p-2.5 shadow-cinema ring-1 ring-[#B91C32]/20">
              <div className="overflow-hidden rounded-[calc(2rem-8px)] bg-[#090909]">
                <img
                  src={profilePhoto}
                  alt="Portrait of S. Sanjay, Full Stack Developer"
                  className="h-64 w-64 object-cover object-top sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]"
                  loading="eager"
                />
              </div>
            </div>

            {/* Subtle Floating Tech Labels */}
            {FLOATING_TECH.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  aria-hidden="true"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: [0, -6, 0],
                        }
                  }
                  transition={{
                    duration: item.duration,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`cinema-card absolute hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#F5F5F5] sm:flex ${item.position}`}
                >
                  <Icon className="h-4 w-4 text-[#EF3340]" />
                  <span>{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
