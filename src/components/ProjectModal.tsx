import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

type TabKey = 'overview' | 'architecture' | 'troubleshooting' | 'gallery';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'overview', label: '개요 · 구현 범위' },
    { key: 'architecture', label: '아키텍처 · DB 설계' },
    { key: 'troubleshooting', label: `트러블슈팅 (${project.troubleshooting.length})` },
    ...(project.images.length > 0
      ? [{ key: 'gallery' as TabKey, label: `화면 · 아키텍처 자료 (${project.images.length})` }]
      : []),
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/60 p-3 sm:p-6 overflow-y-auto backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative my-auto w-full max-w-[920px] max-h-[90vh] flex flex-col rounded-2xl border border-[#E5E7EB] bg-white text-[#111827] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-[#E5E7EB] bg-[#FAFAFA] p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#6B7280]">
                <span className="rounded bg-[#E5E7EB]/80 px-2 py-0.5 font-semibold text-[#111827]">
                  {project.category}
                </span>
                <span>{project.team}</span>
                <span>·</span>
                <span>{project.period}</span>
                {project.award && (
                  <span className="rounded bg-[#EFF6FF] px-2.5 py-0.5 font-semibold text-[#1D4ED8]">
                    {project.award}
                  </span>
                )}
              </div>
              <h2 className="text-[22px] sm:text-[26px] font-bold leading-snug text-[#111827] break-keep">
                {project.title}
              </h2>
              <p className="text-[13.5px] text-[#4B5563] break-keep">
                담당 역할: {project.role}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary text-[13px] px-3.5 py-2"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="모달 닫기"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F3F4F6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key)}
                className={`rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  activeTab === t.key
                    ? 'bg-[#111827] text-white'
                    : 'bg-white border border-[#E5E7EB] text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-7 space-y-7 bg-white">
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
                    <div className="text-[12px] font-medium text-[#6B7280]">{m.label}</div>
                    <div className="mt-1 text-[18px] font-bold text-[#111827]">{m.value}</div>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#4B5563] break-keep">{m.note}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 space-y-1 text-[13.5px]">
                <div className="font-semibold text-[#111827]">구현 범위 및 미적용 기술 구분</div>
                <p className="text-[#4B5563] leading-[1.6] break-keep">{project.scopeBoundary}</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-[17px] font-bold text-[#111827]">핵심 기능 구현</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {project.coreFeatures.map((feat, idx) => (
                    <div key={feat.title} className="rounded-xl border border-[#E5E7EB] p-4 bg-white space-y-1.5">
                      <div className="text-[11.5px] font-bold text-[#2563EB]">0{idx + 1}</div>
                      <h4 className="text-[15px] font-bold text-[#111827] leading-snug break-keep">{feat.title}</h4>
                      <p className="text-[13px] leading-[1.6] text-[#4B5563] break-keep">{feat.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-[15.5px] font-bold text-[#111827]">사용 기술 스택 전체</h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-[12.5px] font-medium text-[#374151]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-l-2 border-[#111827] bg-[#F9FAFB] px-4 py-3 text-[13px] text-[#4B5563] break-keep">
                <strong className="text-[#111827] font-semibold">성과 및 측정 근거 상태: </strong>
                {project.verificationNote}
              </div>
            </>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-[17px] font-bold text-[#111827] mb-2.5">전체 흐름도</h3>
                <pre className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4 text-[13px] leading-[1.7] text-[#111827] font-sans">
                  {project.architectureLines.join('\n')}
                </pre>
              </div>

              <div>
                <h3 className="text-[17px] font-bold text-[#111827] mb-2.5">DB 설계 요약</h3>
                <ul className="divide-y divide-[#F3F4F6] rounded-xl border border-[#E5E7EB] px-4">
                  {project.dbSummary.map((line) => (
                    <li key={line} className="py-3 text-[13.5px] leading-relaxed text-[#374151] break-keep">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'troubleshooting' && (
            <div className="space-y-4">
              {project.troubleshooting.map((issue) => (
                <div key={issue.title} className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-5 space-y-2.5">
                  <h4 className="text-[16px] font-bold text-[#111827] break-keep">{issue.title}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13.5px] leading-[1.6] break-keep">
                    <div>
                      <span className="font-semibold text-[#111827]">문제: </span>
                      <span className="text-[#4B5563]">{issue.problem}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#111827]">원인: </span>
                      <span className="text-[#4B5563]">{issue.cause}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#111827]">해결: </span>
                      <span className="text-[#374151]">{issue.solution}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#111827]">결과: </span>
                      <span className="text-[#111827] font-semibold">{issue.result}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="grid grid-cols-1 gap-5">
              {project.images.map((img) => (
                <figure key={img.caption} className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4 space-y-2.5">
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full max-h-[460px] object-contain rounded-lg bg-white border border-[#E5E7EB]"
                  />
                  <figcaption className="text-[13px] font-medium text-[#4B5563]">{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
