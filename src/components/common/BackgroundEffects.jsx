import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function BackgroundEffects() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const topGlowY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const bottomGlowY = useTransform(scrollYProgress, [0, 1], [0, 110]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#090909]"
    >
      {/* Subtle architectural hairline grid fading cleanly toward edges */}
      <div
        className="absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Restrained upper-right crimson ambient light with subtle scroll parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: topGlowY }}
        className="absolute -right-40 -top-36 h-[34rem] w-[34rem] rounded-full bg-[#B91C32]/[0.11] blur-[150px]"
      />

      {/* Soft lower-left deep crimson ambient light */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bottomGlowY }}
        className="absolute -left-48 top-1/3 h-[30rem] w-[30rem] rounded-full bg-[#EF3340]/[0.06] blur-[160px]"
      />

      {/* Subtle bottom vignette */}
      <div className="absolute bottom-0 left-1/2 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-[#B91C32]/[0.07] blur-[160px]" />
    </div>
  );
}
