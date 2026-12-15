import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#top', label: '소개' },
  { href: '#projects', label: '프로젝트' },
  { href: '#skills', label: '기술 스택' },
  { href: '#resume', label: '경력 · 수상' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/90 backdrop-blur-md">
      <div className="section-container flex h-16 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2 text-[16px] font-bold tracking-[-0.02em] text-[#111827]"
        >
          <span>박성현</span>
          <span className="hidden sm:inline text-[13px] font-medium text-[#6B7280]">
            · AI Full-Stack Developer
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#4B5563] transition-colors hover:text-[#111827]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary py-1.5 px-3.5 text-[13.5px]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280]" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#111827]"
          aria-label="메뉴 열기"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-white px-5 py-4 space-y-3">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-[15px] font-medium text-[#111827]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#F3F4F6]">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary w-full text-[13.5px]"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
