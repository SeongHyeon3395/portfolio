import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES = ['전체', '협업 · 팀장', '참여 프로젝트 · 부팀장', '개인 프로젝트'] as const;

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('전체');

  const filtered =
    activeCategory === '전체'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="bg-white py-16 sm:py-20 border-b border-[#E5E7EB]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <div className="text-[12.5px] font-semibold uppercase tracking-wider text-[#2563EB]">
              PROJECTS ({PROJECTS.length})
            </div>
            <h2 className="mt-1.5 text-[26px] sm:text-[32px] font-bold text-[#111827]">
              주요 프로젝트
            </h2>
            <p className="mt-1.5 text-[15px] text-[#6B7280] break-keep">
              카드를 클릭하면 시스템 아키텍처, DB 설계, 적용/미적용 기술 범위와 전체 트러블슈팅 기록을 볼 수 있습니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-[#111827] text-white'
                      : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB] hover:text-[#111827]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column Project Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project, index) => {
            const isTopFeatured = activeCategory === '전체' && index === 0;
            const visibleTags = project.techStack.slice(0, 5);
            const remainingCount = Math.max(0, project.techStack.length - visibleTags.length);

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className={`group cursor-pointer rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:border-[#9CA3AF] hover:shadow-md flex flex-col justify-between gap-5 ${
                  isTopFeatured ? 'md:col-span-2' : ''
                }`}
              >
                <div
                  className={
                    isTopFeatured
                      ? 'grid grid-cols-1 lg:grid-cols-[1.15fr_0.95fr] gap-6 items-center'
                      : 'space-y-4'
                  }
                >
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2 text-[12px]">
                      <span className="rounded-md bg-[#F3F4F6] px-2.5 py-0.5 font-semibold text-[#374151]">
                        {project.category}
                      </span>
                      <span className="text-[#6B7280]">{project.period}</span>
                      {project.award && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#EFF6FF] px-2.5 py-0.5 font-semibold text-[#1D4ED8]">
                          <Award className="h-3.5 w-3.5" />
                          {project.award}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-[20px] sm:text-[22px] font-bold leading-snug text-[#111827] group-hover:text-[#2563EB] transition-colors break-keep">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-[14px] text-[#4B5563] leading-[1.6] break-keep">
                        {project.summary}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F9FAFB] border border-[#F3F4F6] p-3.5 space-y-1 text-[13px] break-keep">
                      <div className="text-[#374151]">
                        <span className="font-semibold text-[#111827]">역할:</span> {project.role}
                      </div>
                      <div className="text-[#374151]">
                        <span className="font-semibold text-[#111827]">핵심 해결:</span> {project.solution}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {visibleTags.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-[12px] font-medium text-[#374151]"
                        >
                          {tech}
                        </span>
                      ))}
                      {remainingCount > 0 && (
                        <span className="rounded-md bg-[#F3F4F6] px-2 py-0.5 text-[12px] font-medium text-[#6B7280]">
                          +{remainingCount}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <ProjectVisual project={project} />

                    <div className="flex items-center justify-between pt-1">
                      <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#111827] group-hover:text-[#2563EB] transition-colors">
                        <span>아키텍처 · 트러블슈팅 ({project.troubleshooting.length}건)</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-[#6B7280] hover:text-[#111827]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Single-Line GitHub Bar */}
        <div className="mt-8 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-[14px] text-[#4B5563]">
            전체 프로젝트 코드와 DB 설계 문서는 개인 및 팀 조직 GitHub 저장소에서 확인하실 수 있습니다.
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary shrink-0 py-1.5 px-3.5 text-[13.5px]"
          >
            <span>{PROFILE.githubHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
