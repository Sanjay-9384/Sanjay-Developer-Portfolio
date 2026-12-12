import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#090909]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <a href="#home" className="font-display text-lg font-bold text-[#F5F5F5]">
              {PERSONAL_INFO.name}
            </a>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-[#929292]">
              <MapPin className="h-3.5 w-3.5 text-[#EF3340]" />
              {PERSONAL_INFO.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-[#929292] transition hover:text-[#F5F5F5]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#F5F5F5] transition hover:border-[#B91C32]/60 hover:text-[#EF3340]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#F5F5F5] transition hover:border-[#B91C32]/60 hover:text-[#EF3340]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#F5F5F5] transition hover:border-[#B91C32]/60 hover:text-[#EF3340]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#929292] sm:flex-row sm:items-center">
          <p>&copy; {currentYear} {PERSONAL_INFO.name}. Built with React, Tailwind CSS &amp; Framer Motion.</p>
          <p>Aspiring Software Developer &bull; Full Stack Developer</p>
        </div>
      </div>
    </footer>
  );
}
