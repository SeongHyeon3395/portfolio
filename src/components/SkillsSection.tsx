import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EXTENDED_TECH_GROUPS, SKILL_CATEGORIES } from '../data/portfolio';

export function SkillsSection() {
  const [showExtended, setShowExtended] = useState(false);

  return (
    <section id="skills" className="bg-[#FAFAFA] py-16 sm:py-20 border-b border-[#E5E7EB]">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="text-[12.5px] font-semibold uppercase tracking-wider text-[#2563EB]">
              TECH STACK
            </div>
            <h2 className="mt-1.5 text-[26px] sm:text-[32px] font-bold text-[#111827]">
              보유 기술 및 실무 활용 경험
            </h2>
            <p className="mt-1.5 text-[15px] text-[#6B7280]">
              주요 프로젝트 구현에 활용한 핵심 기술과 적용 경험을 직무 영역별로 정리했습니다.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowExtended((prev) => !prev)}
            className="btn-secondary shrink-0 text-[13.5px] py-2 px-3.5"
          >
            <span>프로젝트 세부 라이브러리 전체 보기 (20+)</span>
            {showExtended ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {/* Clean 2x2 Domain Matrix without subjective level badges */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#F3F4F6] pb-3.5">
                <h3 className="text-[18px] font-bold text-[#111827]">{category.title}</h3>
                <span className="text-[12.5px] font-medium text-[#6B7280]">
                  {category.items.length}개 기술
                </span>
              </div>

              <ul className="divide-y divide-[#F3F4F6]">
                {category.items.map((skill) => (
                  <li key={skill.name} className="py-3 first:pt-0 last:pb-0">
                    <div className="text-[14.5px] font-semibold text-[#111827]">
                      {skill.name}
                    </div>
                    <p className="mt-1 text-[13px] leading-[1.55] text-[#4B5563] break-keep">
                      {skill.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Collapsible Extended Libraries from the 5 Projects */}
        {showExtended && (
          <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-7">
            <div className="mb-5 pb-3 border-b border-[#F3F4F6] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <h3 className="text-[17px] font-bold text-[#111827]">
                프로젝트 상세 구현에 함께 사용한 세부 모델 · 라이브러리 · 도구
              </h3>
              <span className="text-[12.5px] text-[#6B7280]">
                5개 프로젝트 상세 문서 기준
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {EXTENDED_TECH_GROUPS.map((group) => (
                <div key={group.id} className="space-y-3">
                  <h4 className="text-[14.5px] font-bold text-[#111827]">{group.title}</h4>
                  <ul className="space-y-2.5 text-[13px]">
                    {group.items.map((item) => (
                      <li key={item.name} className="rounded-lg bg-[#F9FAFB] px-3 py-2">
                        <div className="font-semibold text-[#111827]">{item.name}</div>
                        <div className="text-[#6B7280] mt-0.5 break-keep">{item.context}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
