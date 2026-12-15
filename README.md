# 박성현 | AI 풀스택 개발자 포트폴리오

- **Live URL**: https://seonghyeon-portfolio.web.app
- **Tech Stack**: React, TypeScript, Vite, Tailwind CSS, SSG Prerendering (`scripts/prerender.mjs`), Firebase Hosting

## 주요 구조
- `src/data/portfolio.ts`: 프로필, 프로젝트 5건 상세 내용, 기술 스택, 경력·학력·수상 데이터
- `src/components/`: UI 섹션 및 프로젝트 상세 모달 컴포넌트
- `scripts/prerender.mjs` / `src/entry-server.tsx`: 정적 HTML 프리렌더링(SSG) 및 SEO/JSON-LD 메타데이터 주입
- `public/images/`: 프로젝트 스크린샷 및 아키텍처 다이어그램

## 로컬 실행 및 빌드
```bash
npm install
npm run dev
npm run build
```
