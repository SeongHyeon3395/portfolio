import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactFooter() {
  return (
    <footer id="contact" className="bg-[#FAFAFA] py-12">
      <div className="section-container flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <div className="text-[18px] font-bold text-[#111827]">
            {PROFILE.name} ({PROFILE.englishName})
          </div>
          <p className="mt-1 text-[14px] text-[#4B5563]">
            {PROFILE.role} · Mail: {PROFILE.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary py-2 px-4 text-[13.5px]"
          >
            <span>GitHub 저장소</span>
            <ArrowUpRight className="h-4 w-4 text-[#6B7280]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
