import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import {
  AWARDS,
  EDUCATION,
  EXPERIENCES,
  EXTENDED_TECH_GROUPS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from './data/portfolio';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

// Rendered inside <noscript> outside #root: invisible in JS browsers (0% UI change),
// fully readable by HTML-only AI reviewers, crawlers, and ATS parsers.
export function renderNoscriptDetails(): string {
  const projectBlocks = PROJECTS.map((p) => {
    const metrics = p.metrics
      .map((m) => `<li><strong>${escapeHtml(m.label)}</strong>: ${escapeHtml(m.value)} (${escapeHtml(m.note)})</li>`)
      .join('');
    const features = p.coreFeatures
      .map((f) => `<li><strong>${escapeHtml(f.title)}</strong>: ${escapeHtml(f.detail)}</li>`)
      .join('');
    const db = p.dbSummary.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
    const issues = p.troubleshooting
      .map(
        (t) =>
          `<li><strong>${escapeHtml(t.title)}</strong> — 문제: ${escapeHtml(t.problem)} / 원인: ${escapeHtml(
            t.cause
          )} / 해결: ${escapeHtml(t.solution)} / 결과: ${escapeHtml(t.result)}</li>`
      )
      .join('');

    return `
      <article>
        <h3>${escapeHtml(p.code)}. ${escapeHtml(p.title)} (${escapeHtml(p.category)} · ${escapeHtml(p.period)})</h3>
        <p><strong>팀/역할:</strong> ${escapeHtml(p.team)} / ${escapeHtml(p.role)}</p>
        ${p.award ? `<p><strong>수상:</strong> ${escapeHtml(p.award)}</p>` : ''}
        <p><strong>요약:</strong> ${escapeHtml(p.summary)}</p>
        <p><strong>구현 범위 및 미적용 기술 구분:</strong> ${escapeHtml(p.scopeBoundary)}</p>
        <p><strong>전체 기술 스택:</strong> ${escapeHtml(p.techStack.join(', '))}</p>
        <p><strong>GitHub:</strong> <a href="${escapeHtml(p.githubUrl)}">${escapeHtml(p.githubUrl)}</a></p>
        <h4>주요 지표</h4><ul>${metrics}</ul>
        <h4>핵심 기능 구현</h4><ul>${features}</ul>
        <h4>시스템 아키텍처 흐름</h4><pre>${escapeHtml(p.architectureLines.join('\n'))}</pre>
        <h4>DB 설계 요약</h4><ul>${db}</ul>
        <h4>트러블슈팅 (${p.troubleshooting.length}건)</h4><ul>${issues}</ul>
        <p><strong>검증 근거:</strong> ${escapeHtml(p.verificationNote)}</p>
      </article>`;
  }).join('\n');

  const extendedBlocks = EXTENDED_TECH_GROUPS.map(
    (g) =>
      `<div><h3>${escapeHtml(g.title)}</h3><ul>${g.items
        .map((i) => `<li><strong>${escapeHtml(i.name)}</strong>: ${escapeHtml(i.context)}</li>`)
        .join('')}</ul></div>`
  ).join('\n');

  return `<noscript>
    <section aria-label="프로젝트 상세 아키텍처·트러블슈팅 및 세부 기술 스택 전체">
      <h2>프로젝트 상세 아키텍처 · DB 설계 · 트러블슈팅 전체 (${PROJECTS.length}건)</h2>
      ${projectBlocks}
      <h2>프로젝트 세부 모델 · 라이브러리 · 인프라 도구 전체</h2>
      ${extendedBlocks}
    </section>
  </noscript>`;
}

export function renderJsonLd(): string {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.name,
    alternateName: PROFILE.englishName,
    jobTitle: PROFILE.role,
    email: `mailto:${PROFILE.email}`,
    url: 'https://seonghyeon-portfolio.web.app/',
    sameAs: [PROFILE.githubUrl],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: PROFILE.university,
    },
    knowsAbout: [
      ...SKILL_CATEGORIES.flatMap((c) => c.items.map((i) => i.name)),
      ...EXTENDED_TECH_GROUPS.flatMap((g) => g.items.map((i) => i.name)),
    ],
    award: AWARDS.map((a) => `${a.title} (${a.period})`),
    hasOccupation: EXPERIENCES.map((e) => ({
      '@type': 'Occupation',
      name: e.title,
      description: e.bullets.join(' '),
    })),
    description: `${PROFILE.tagline} — ${EDUCATION[0]?.title ?? ''}`,
  };
  return `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
}
