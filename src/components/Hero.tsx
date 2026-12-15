import { ArrowUpRight, Mail, GraduationCap, Github } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section id="top" className="bg-[#FAFAFA] border-b border-[#E5E7EB] py-14 sm:py-20">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-10 lg:gap-12 items-center">
          {/* Left: Clear Positioning & Immediate Value */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[12.5px] font-medium text-[#374151]">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span>신입 AI 풀스택 개발자 · 대구가톨릭대학교 AI빅데이터공학과</span>
            </div>

            <h1 className="mt-5 text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.28] tracking-[-0.03em] text-[#111827] break-keep">
              아이디어가 떠오르면 망설임 없이 코드부터 치는,
              <br className="hidden sm:block" /> 실행력이 곧 무기인 개발자 “박성현”
            </h1>

            <p className="mt-4 max-w-[38rem] text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#4B5563] break-keep">
              LLM·sLLM 파이프라인과 데이터 통계 처리부터 FastAPI · Express API 서버, React · React Native 클라이언트, PostgreSQL · Redis · AWS 배포까지 제품 한 사이클을 직접 연결해 구현합니다.
            </p>

            {/* Quick Recruiter Snapshot Numbers */}
            <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4 max-w-[34rem]">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 sm:p-4">
                <div className="text-[12px] font-medium text-[#6B7280]">구현 프로젝트</div>
                <div className="mt-1 text-[20px] sm:text-[22px] font-bold text-[#111827]">5건</div>
                <div className="text-[11.5px] text-[#6B7280]">팀장 3 · 실습 1 · 개인 1</div>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 sm:p-4">
                <div className="text-[12px] font-medium text-[#6B7280]">수상 · 논문</div>
                <div className="mt-1 text-[20px] sm:text-[22px] font-bold text-[#111827]">4건</div>
                <div className="text-[11.5px] text-[#6B7280]">KIIT 2026 동상 · EXPO</div>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 sm:p-4">
                <div className="text-[12px] font-medium text-[#6B7280]">실무 · 현장</div>
                <div className="mt-1 text-[20px] sm:text-[22px] font-bold text-[#111827]">현장실습</div>
                <div className="text-[11.5px] text-[#6B7280]">AI 모델링 · DB · 매장 자동화</div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                프로젝트 살펴보기
              </a>
              <a href="#skills" className="btn-secondary">
                보유 기술 보기
              </a>
            </div>
          </div>

          {/* Right: Clean Profile Card */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-5">
              <div className="h-24 w-20 sm:h-28 sm:w-22 shrink-0 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F3F4F6]">
                <img
                  src={PROFILE.photo}
                  alt={`${PROFILE.name} 증명사진`}
                  className="h-full w-full object-cover object-center scale-[1.06]"
                />
              </div>
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7280]">
                  PROFILE
                </div>
                <h2 className="mt-0.5 text-[21px] font-bold text-[#111827]">
                  {PROFILE.name} <span className="text-[14px] font-medium text-[#6B7280]">({PROFILE.englishName})</span>
                </h2>
                <p className="mt-1 text-[13.5px] font-medium text-[#2563EB]">
                  {PROFILE.role}
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-2.5 border-t border-[#F3F4F6] pt-4 text-[13.5px]">
              <div className="flex items-center gap-2.5 text-[#374151]">
                <GraduationCap className="h-4 w-4 text-[#9CA3AF] shrink-0" />
                <span>{PROFILE.university} ({PROFILE.universityPeriod})</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#374151]">
                <Mail className="h-4 w-4 text-[#9CA3AF] shrink-0" />
                <a href={`mailto:${PROFILE.email}`} className="hover:text-[#111827] hover:underline">
                  {PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#374151]">
                <Github className="h-4 w-4 text-[#9CA3AF] shrink-0" />
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#111827] hover:underline"
                >
                  <span>{PROFILE.githubHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6B7280]" />
                </a>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
