import { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.images.length > 0) {
    const primary = project.images[0];
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F9FAFB]">
        <img
          src={primary.src}
          alt={primary.caption}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {project.images.length > 1 && (
          <span className="absolute bottom-2.5 right-2.5 rounded-md bg-[#111827]/80 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
            화면 {project.images.length}장
          </span>
        )}
      </div>
    );
  }

  if (project.artworkKind === 'newfit-wave') {
    return (
      <div className="h-44 w-full rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11.5px] font-medium text-[#475569]">
          <span>2-Stage Vision → 개인화 등급 산출</span>
          <span className="rounded bg-[#ECFDF5] px-2 py-0.5 text-[#047857]">테스트 동작 확인 완료</span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-auto">
          <div className="rounded-lg border border-[#E2E8F0] bg-white p-2.5">
            <div className="text-[11px] text-[#64748B]">디버그 APK</div>
            <div className="mt-0.5 text-[14px] font-bold text-[#0F172A]">200→65MB</div>
          </div>
          <div className="rounded-lg border border-[#E2E8F0] bg-white p-2.5">
            <div className="text-[11px] text-[#64748B]">DB 보안</div>
            <div className="mt-0.5 text-[14px] font-bold text-[#0F172A]">17 Tables RLS</div>
          </div>
          <div className="rounded-lg border border-[#E2E8F0] bg-white p-2.5">
            <div className="text-[11px] text-[#64748B]">사용량 제어</div>
            <div className="mt-0.5 text-[14px] font-bold text-[#0F172A]">scan_events</div>
          </div>
        </div>

        <div className="text-[11.5px] text-[#64748B] flex items-center justify-between border-t border-[#E2E8F0] pt-2">
          <span>Gemini Vision/Text · Deno Edge Functions</span>
          <span>Google · Kakao OAuth</span>
        </div>
      </div>
    );
  }

  // CapstonePJ (Spectrum)
  return (
    <div className="h-44 w-full rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11.5px] font-medium text-[#475569]">
        <span>589 키워드 수집 → Readability 정제</span>
        <span className="rounded bg-[#EFF6FF] px-2 py-0.5 text-[#1D4ED8]">KIIT 2026 동상</span>
      </div>

      <div className="space-y-2 my-auto">
        {[
          { label: '찬성 (DB 실건수 집계)', pct: 42, color: '#2563EB' },
          { label: '반대 (DB 실건수 집계)', pct: 35, color: '#64748B' },
          { label: '중립 (DB 실건수 집계)', pct: 23, color: '#94A3B8' },
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-2 text-[11.5px]">
            <span className="w-28 shrink-0 text-[#475569] truncate">{row.label}</span>
            <div className="h-2 flex-1 rounded-full bg-[#E2E8F0] overflow-hidden">
              <div style={{ width: `${row.pct}%`, backgroundColor: row.color }} className="h-full rounded-full" />
            </div>
            <span className="w-8 text-right font-semibold text-[#0F172A]">{row.pct}%</span>
          </div>
        ))}
      </div>

      <div className="text-[11.5px] text-[#64748B] flex items-center justify-between border-t border-[#E2E8F0] pt-2">
        <span>본문 ≥120자 · 일치도 ≥45 게이트</span>
        <span>Grounded Q&A</span>
      </div>
    </div>
  );
}
