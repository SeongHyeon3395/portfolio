import { AWARDS, EDUCATION, EXPERIENCES } from '../data/portfolio';

export function ResumeSection() {
  return (
    <section id="resume" className="bg-white py-16 sm:py-20 border-b border-[#E5E7EB]">
      <div className="section-container">
        <div>
          <div className="text-[12.5px] font-semibold uppercase tracking-wider text-[#2563EB]">
            EXPERIENCE & AWARDS
          </div>
          <h2 className="mt-1.5 text-[26px] sm:text-[32px] font-bold text-[#111827]">
            경력 · 학력 · 수상 실적
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column: Career & Education */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h3 className="text-[17px] font-bold text-[#111827] pb-3 border-b border-[#F3F4F6]">
                경력 및 활동 ({EXPERIENCES.length})
              </h3>
              <ul className="divide-y divide-[#F3F4F6]">
                {EXPERIENCES.map((exp) => (
                  <li key={exp.title} className="py-4 first:pt-3 last:pb-0 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[12.5px] font-medium text-[#6B7280]">{exp.period}</span>
                      {exp.badge && (
                        <span className="rounded bg-[#F3F4F6] px-2 py-0.5 text-[11.5px] font-semibold text-[#374151]">
                          {exp.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-[15.5px] font-bold text-[#111827] break-keep">{exp.title}</div>
                    <p className="text-[13.5px] text-[#4B5563] leading-relaxed break-keep">
                      {exp.bullets[0]}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-6">
              <h3 className="text-[17px] font-bold text-[#111827] pb-3 border-b border-[#E5E7EB]">
                학력
              </h3>
              <ul className="divide-y divide-[#E5E7EB]">
                {EDUCATION.map((edu) => (
                  <li key={edu.title} className="py-3.5 first:pt-3 last:pb-0">
                    <div className="text-[12.5px] font-medium text-[#6B7280]">{edu.period}</div>
                    <div className="mt-0.5 text-[15px] font-bold text-[#111827]">{edu.title}</div>
                    <div className="mt-0.5 text-[13px] text-[#4B5563]">{edu.bullets[0]}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Awards & Publications */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h3 className="text-[17px] font-bold text-[#111827] pb-3 border-b border-[#F3F4F6]">
              수상 및 학술 논문 ({AWARDS.length})
            </h3>
            <ul className="divide-y divide-[#F3F4F6]">
              {AWARDS.map((award) => (
                <li key={award.title} className="py-4 first:pt-3 last:pb-0 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[12.5px] font-medium text-[#6B7280]">
                      {award.period} · {award.org}
                    </span>
                    {award.badge && (
                      <span className="rounded bg-[#EFF6FF] px-2 py-0.5 text-[11.5px] font-semibold text-[#1D4ED8]">
                        {award.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-[15.5px] font-bold text-[#111827] break-keep">{award.title}</div>
                  <p className="text-[13.5px] text-[#4B5563] leading-relaxed break-keep">
                    {award.bullets[0]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
