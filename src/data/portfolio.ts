import datalensAwsArch from '../assets/images/datalens-aws-arch.png';
import issue01 from '../assets/images/issue-01.png';
import issue02 from '../assets/images/issue-02.png';
import issue03 from '../assets/images/issue-03.png';
import issue04 from '../assets/images/issue-04.png';
import issue05Deck from '../assets/images/issue-05-deck.png';
import pet01 from '../assets/images/pet-01.png';
import pet02 from '../assets/images/pet-02.png';
import pet03 from '../assets/images/pet-03.png';
import pet04 from '../assets/images/pet-04.png';
import petErd from '../assets/images/pet-erd.png';
import profilePhoto from '../assets/images/profile-photo.jpg';

export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProjectIssue {
  title: string;
  problem: string;
  cause: string;
  solution: string;
  result: string;
}

export interface ProjectImageAsset {
  src: string;
  caption: string;
}

export interface PastelCardPalette {
  bg: string;
  title: string;
  body: string;
  border: string;
  tagBg: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  englishName: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: '개인 프로젝트' | '협업 · 팀장' | '참여 프로젝트 · 부팀장';
  period: string;
  team: string;
  role: string;
  award?: string;
  githubUrl: string;
  pastel: PastelCardPalette;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  scopeBoundary: string;
  techStack: string[];
  metrics: ProjectMetric[];
  verificationNote: string;
  architectureLines: string[];
  dbSummary: string[];
  coreFeatures: { title: string; detail: string }[];
  troubleshooting: ProjectIssue[];
  images: ProjectImageAsset[];
  artworkKind: 'newfit-wave' | 'capstone-spectrum' | 'datalens' | 'issuemap' | 'pet-sllm';
}

export interface SkillItem {
  name: string;
  summary: string;
  detail: string;
  projects: string[];
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ExtendedTechGroup {
  id: string;
  title: string;
  subtitle: string;
  items: { name: string; context: string }[];
}

export interface EngineeringHabit {
  num: string;
  title: string;
  summary: string;
  projectRef: string;
  detail: string;
  orbProgress: number;
}

export interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  badge?: string;
  bullets: string[];
}

export const PROFILE = {
  name: '박성현',
  englishName: 'Seonghyeon Park',
  handle: 'SeongHyeon3395',
  role: '신입 AI 풀스택 개발자',
  tagline: '아이디어가 떠오르면 망설임 없이 코드부터 치는, 실행력이 곧 무기인 개발자 “박성현”',
  intro:
    '대구가톨릭대학교 AI빅데이터공학과에서 공부하며 개인 모바일 서비스(영양 관리 앱), 팀장 프로젝트 3건(언론 편향·자극성 분석, 대화형 통계 분석, 사회 이슈 시각화 플랫폼), AI 기업 현장실습 부팀장 프로젝트(반려동물 건강 sLLM)를 수행했습니다. 프론트엔드·모바일 앱부터 백엔드 API, DB 스키마, LLM/ML 파이프라인, 서버 배포까지 필요한 구간을 직접 맡아 구현하고 기록합니다.',
  email: 'psunghyi@gmail.com',
  githubUrl: 'https://github.com/SeongHyeon3395?tab=repositories',
  githubHandle: 'github.com/SeongHyeon3395',
  university: '대구가톨릭대학교 AI빅데이터공학과 졸업예정',
  universityPeriod: '2021.03 ~ 2027.02',
  photo: profilePhoto,
};

// 노션 5개 프로젝트 Review & 성과 근거 표에 실제 작성된 설계·구현 기준
export const ENGINEERING_HABITS: EngineeringHabit[] = [
  {
    num: '01',
    title: '수치·집계 연산과 LLM 역할의 코드 레벨 분리',
    summary:
      '통계 검정(r, p, R², ANOVA, χ²)은 SciPy가, 기사 비율 통계는 DB articles row count가, 토픽 군집은 BERTopic·HDBSCAN이 계산하고 LLM은 해석·요약·라벨링만 담당하도록 분리했습니다.',
    projectRef: 'DataLens · Spectrum · 이슈맵',
    detail: 'DataLens _compute_stat_evidence 공통 참조 · Spectrum DB 실적재 건수 집계 · 이슈맵 2-Tier 분리',
    orbProgress: 0.12,
  },
  {
    num: '02',
    title: '비정형 LLM 응답 파싱 방어와 대체(Fallback) 경로',
    summary:
      'response_format 강제뿐 아니라 markdown fence 제거 후 balanced-brace 스캔으로 JSON을 복구하고, API 한도 초과(429)나 매크로 0/null 반환 시 규칙 기반 폴백·일반음식 DB 성분표 매칭으로 흐름이 끊기지 않게 처리했습니다.',
    projectRef: 'NewFit · Spectrum · DataLens',
    detail: 'parseJsonBlock + ensureEstimatedMacrosInPlace · SKIP_EMBEDDINGS 격리 · _assistant_fallback_answer',
    orbProgress: 0.28,
  },
  {
    num: '03',
    title: '수집·학습 단계의 입력 품질 필터링',
    summary:
      '언론사 원문에서 Readability로 광고·네비게이션 DOM을 제거한 뒤 120자 미만 및 제목·본문 일치도(similarity_score < 45) 기사를 제외하고, sLLM 학습용 반려동물 Q&A는 원인·대처·병원 기준 3단 포맷으로 직접 검수했습니다.',
    projectRef: 'Spectrum · Pet sLLM · 이슈맵',
    detail: '589개 키워드 라운드로빈 수집 · ARTICLE_MIN_SIMILARITY_SCORE=45 · train/validation.json 검수',
    orbProgress: 0.46,
  },
  {
    num: '04',
    title: '서비스 특성에 맞춘 저장소·캐시 구조 설계',
    summary:
      '기록 삭제와 월간 한도 차감을 분리한 이벤트 테이블(scan_events), 수십 MB DataFrame 세션 메모리(Hot)와 완료 리포트 DB(Cold) 분리, 모바일 로컬(SQLite)과 서버(PostgreSQL) 이원화, Redis 스냅샷 서빙을 적용했습니다.',
    projectRef: 'NewFit · DataLens · 이슈맵 · Pet sLLM',
    detail: 'consume_monthly_scan() SECURITY DEFINER RPC · DATAFRAME_SESSIONS(TTL 180m) · issue_snapshots + Redis',
    orbProgress: 0.64,
  },
  {
    num: '05',
    title: '보안·실행 제한·데이터 윤리의 스키마 반영',
    summary:
      'API 키 서버 은닉, 전 테이블 RLS(auth.uid()) 및 Storage uid 폴더 격리, 자연어 표 편집 시 AST 화이트리스트 검증(_BANNED_CODE_PATTERNS), 언론 저작권 대응 원문 미저장(URL + 1~2문장 스니펫)을 초기 설계에 포함했습니다.',
    projectRef: 'NewFit · DataLens · 이슈맵',
    detail: '17개 테이블 RLS · df = ... 단일 할당 AST 검증 · documents.snippet + is_visible opt-out',
    orbProgress: 0.80,
  },
  {
    num: '06',
    title: '개발 기록 수치와 검증 범위의 명확한 구분',
    summary:
      '디버그 APK 크기(200MB→65MB), 재빌드 시간(12분→2분), 캐시 적용 응답 시간(1.5초→0.3초) 등은 측정 조건을 함께 적고, 반복 벤치마크나 상용 운영 데이터가 없는 항목은 확정 개선율로 단정하지 않고 구분해 기록합니다.',
    projectRef: '전 프로젝트 공통 기록 원칙',
    detail: '구현 범위(Production / 초안 / 로드맵) 및 후속 재현 측정 기준을 프로젝트마다 별도 명시',
    orbProgress: 0.94,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'newfit',
    code: '01',
    englishName: 'Personalized Nutrition AI',
    title: 'AI 기반 개인 맞춤 영양 관리 플랫폼',
    shortTitle: '개인 맞춤 영양 관리 앱',
    subtitle: '음식 사진 분석과 개인화 식단 기록을 연결한 모바일 앱',
    category: '개인 프로젝트',
    period: '2025.10 시작 · 구현·테스트 완료 (개발 종료)',
    team: '1인 (개인 프로젝트 · 역량 검증용)',
    role: '기획 · React Native 앱 · Supabase Edge Functions · PostgreSQL RLS/RPC · 소셜 로그인 · AI 파이프라인 전 과정',
    githubUrl: 'https://github.com/SeongHyeon3395/NewFit',
    pastel: {
      bg: '#F1F2EA',
      title: '#444639',
      body: '#5B5C57',
      border: '#D9DBD0',
      tagBg: '#E5E7DC',
    },
    summary:
      '사진 분석 결과를 사용자의 목표·식습관·알레르기 정보와 함께 해석해 맞춤 등급(grade/score100)을 산출하고, 식단·신체 기록과 커뮤니티까지 이어지는 모바일 서비스를 개인 역량 향상 목적으로 1인으로 구축했습니다. 핵심 기능 구현과 개인 실사용 테스트 검증을 마친 뒤 현재는 개발을 마무리한 상태입니다.',
    problem: '비정형 Gemini 응답 편차, Google/Kakao OAuth 3-way 설정 불일치, 식단 기록 삭제와 월간 사용량 계산의 혼동',
    solution:
      'identify/analyze 2-Stage 분리, parseJsonBlock·일반음식 DB 폴백, food_logs와 분리된 scan_events 소비 확정 RPC 설계',
    result: '촬영→식별 확인(Verify)→영양·등급 분석→식단 기록·커뮤니티 E2E 흐름 구현 및 개인 테스트 정상 동작 확인 완료',
    scopeBoundary:
      'RAG · 파인튜닝 · 양자화 · pgvector 미적용 프로젝트입니다. 개인 기술 역량 축적을 위해 실시간 2-Stage Vision(t=0.1) + Text 등급 2차 추론(t=0.2) + JSON/매크로 폴백 + 이벤트 소싱 Quota RPC 구현과 개인 동작 테스트까지 완료한 뒤 종료했습니다.',
    techStack: [
      'React Native 0.82 (New Arch · Hermes)',
      'TypeScript',
      'Zustand',
      'VisionCamera',
      'AsyncStorage',
      'Supabase Edge Functions (Deno)',
      'PostgreSQL (17 Tables · RLS · RPC · JSONB)',
      'Supabase Storage (3 Buckets RLS)',
      'Gemini 3.1 Flash-Lite (Vision + Text)',
      'Google Sign-In / Kakao Native SDK',
      'Metro / Gradle / ADB / react-native-dotenv',
    ],
    metrics: [
      {
        label: '디버그 APK 기록',
        value: '약 200MB → 65MB',
        note: '4-ABI 동시 패키징 → -active-arch-only 조건 변경에 따른 개발 기록',
      },
      {
        label: '빌드 시간 기록',
        value: '약 12분 → 2분',
        note: '첫 빌드 vs 캐시 재빌드 조건이 달라 순수 개선율로 단정하지 않음',
      },
      {
        label: 'DB · 마이그레이션',
        value: '17 Tables · 24 Migrations',
        note: '전 테이블 RLS(auth.uid()) + Storage 3 버킷(food/profile/community)',
      },
    ],
    verificationNote:
      '개인 역량 확보 목적으로 개발해 개인 테스트 환경에서 정상 동작을 확인한 뒤 개발을 마무리한 프로젝트입니다(상용 출시·고객 유료 운영 실적은 미포함). 공개 저장소의 앱 화면, 인증·데이터 서비스, Edge Functions·24개 DB 마이그레이션에 근거합니다.',
    architectureLines: [
      '[React Native 0.82 — Scan Flow]',
      '  Camera(VisionCamera) → Edit(크롭) → Verify(identify) → Analyze → Result',
      '  Zustand + AsyncStorage 세션 복원 (만료 시 Login 분기)',
      '       ↓ supabase-js (JWT + anon key, GEMINI_API_KEY 서버 전용 은닉)',
      '[Supabase]',
      '  Auth ─ PostgreSQL (17 Tables RLS) ─ Storage (food-images/{uid}/ 등 3 Buckets RLS)',
      '       ↓',
      '  Edge Functions (Deno)',
      '    ├─ analyze-food-image: consume_monthly_scan() 선차감 → Gemini Vision(t=0.1, identify|analyze)',
      '    │    → parseJsonBlock + ensureEstimatedMacrosInPlace + 일반음식 DB 폴백 → Gemini Text(t=0.2, userAnalysis)',
      '    ├─ health-chat: 금지 주제 정책 거절(model: policy) + plan_chat_tokens_limit() + Gemini Text(t=0.6)',
      '    ├─ generate-meal-plan: meal_plan_events Quota + meal_plan_logs(JSONB + preview_title/kcal)',
      '    └─ kakao-native-login: Kakao Native accessToken → Supabase Auth 세션 발급',
    ],
    dbSummary: [
      'app_users: 목표(target_calories/carbs/protein/fat), allergens TEXT[], plan_id(free/plus/pro/premium/master), chat_tokens_used',
      'food_logs & scan_events: food_logs 삭제 시 월간 한도가 되돌아가는 악용을 막기 위해 scan_events INSERT로 소비 확정',
      'consume_monthly_scan() / consume_monthly_meal_plan(): SECURITY DEFINER RPC로 클라이언트 임의 조작 차단',
      'meal_plan_logs: result JSONB와 preview_title/preview_kcal 컬럼을 함께 두어 목록 조회 N+1 방지',
      '커뮤니티 9개 테이블: 게시글·이미지·댓글·공감·팔로우·저장·숨김·게시글 신고·댓글 신고 + visibility 분기',
    ],
    coreFeatures: [
      {
        title: '2-Stage Vision + 강한 등급 판정 규칙',
        detail:
          'Stage 1(identify)에서 음식명·신뢰도만 추출해 Verify 화면에서 확정한 뒤 Stage 2(analyze)로 전체 영양소·알레르겐·bbox를 분석합니다. 다이어트+고칼로리 시 65점 상한, 혈당관리+고당류 시 50점 상한 등 판정 규칙을 내장했습니다.',
      },
      {
        title: 'JSON 정규화 및 매크로·DB 폴백',
        detail:
          'markdown fence 제거 후 balanced-brace 스캔으로 JSON을 파싱하고 dishName/foodName 키 편차를 정규화합니다. 0/null 영양소는 ensureEstimatedMacrosInPlace 및 일반음식 DB 성분표(100g 기준) 매칭으로 보정합니다.',
      },
      {
        title: 'Google/Kakao OAuth 브릿지 & 세션 제어',
        detail:
          'Google signInWithIdToken과 Kakao Native SDK → Edge Function 세션 브릿지를 구현하고, auth-provider-hint 저장으로 소셜 가입 수단 혼동을 안내합니다.',
      },
    ],
    troubleshooting: [
      {
        title: '[이슈 1] Android APK 설치 실패 (INSTALL_FAILED_INSUFFICIENT_STORAGE)',
        problem: '에뮬레이터 /data 여유 약 600MB 환경에서 debug APK가 약 200MB로 빌드되어 run-android 반복 실패',
        cause: '4개 ABI(arm64-v8a, armeabi-v7a, x86, x86_64) 동시 패키징 및 에뮬레이터 캐시 누적',
        solution: '-active-arch-only 적용 + adb uninstall + pm trim-caches 5GB를 npm run android:clean 스크립트로 통합',
        result: '디버그 APK 200MB → 65MB(67% 감소) 기록 및 정상 설치 확인',
      },
      {
        title: '[이슈 2] RN 흰 화면 지속 + Metro No apps connected',
        problem: 'Metro 번들링은 성공하나 앱 진입 시 흰 화면만 유지되고 리로드 불가',
        cause: 'WebSocket 미연결 + LogBox.ignoreAllLogs()로 인한 JS fatal 은폐 + Splash opacity:0 설정',
        solution: 'Metro 2터미널 분리, adb reverse tcp:8081 연결, 선택적 LogBox 적용 및 Splash 즉시 표시(opacity:1)',
        result: '로그인 화면 정상 진입, 디버깅 확인 사이클 30분+ → 5분 이내로 단축',
      },
      {
        title: '[이슈 3] Gemini JSON 파싱 실패 및 매크로 0/null 반환',
        problem: 'Vision 응답 내 markdown fence 포함, dishName/foodName 필드 불일치, 간헐적 calories=0 반환',
        cause: 'LLM 출력 비정형성 및 모델 버전별 응답 스키마 편차',
        solution: 'parseJsonBlock(balanced-brace) + 키 alias 정규화 + ensureEstimatedMacrosInPlace + 일반음식 DB 폴백',
        result: '파이프라인 중단 없이 구조화 JSON 파싱 및 2차 등급 추론 완료',
      },
      {
        title: '[이슈 4] Google/Kakao OAuth 3-way 설정 불일치',
        problem: 'Google developer_error(10) 발생 및 카카오 OAuth 콜백 미수신',
        cause: 'SHA-1 인증서, Web Client ID, KAKAO_NATIVE_APP_KEY, AndroidManifest intent-filter 간 불일치',
        solution: '.env ↔ Gradle manifestPlaceholders ↔ AuthCodeHandlerActivity 동기화 및 provider별 안내 분기',
        result: '소셜 로그인 정상화 및 중복 계정 안내 UX 개선',
      },
      {
        title: '[이슈 5] Gradle 네이티브 빌드 시간 지연 (4-ABI full build)',
        problem: 'VisionCamera + Reanimated + Worklets C++ 컴파일 포함 시 약 12분 소요 및 NTFS hard link 경고 반복',
        cause: 'Windows NTFS hard link 제약 및 4개 ABI 동시 네이티브 컴파일',
        solution: '-active-arch-only 옵션으로 연결된 에뮬레이터 단일 ABI만 빌드하도록 조정',
        result: '약 12분 첫 빌드 대비 약 2분 재빌드 기록 (캐시·ABI 조건이 달라 후속 cold/warm 분리 측정 과제로 관리)',
      },
    ],
    images: [],
    artworkKind: 'newfit-wave',
  },
  {
    id: 'capstone-pj',
    code: '02',
    englishName: 'Media Bias & Aggro Analysis',
    title: 'AI 기반 언론 보도 편향·자극성 분석 모바일 시스템',
    shortTitle: '언론 편향·자극성 분석 시스템',
    subtitle: '뉴스 수집·본문 정제·관점/자극성 분석 및 단일 기사 본문 기반 질의응답 모바일 서비스',
    category: '협업 · 팀장',
    period: '2026.03.02 ~ 2026.06.02',
    team: '3인 (팀장)',
    role: 'Node.js/Express API · 589 키워드 수집 스케줄러 · Supabase/pgvector · GPT 프롬프트/폴백 · React Native 화면 · Render/Docker 배포',
    award: '한국정보기술학회(KIIT 2026) 우수논문상 동상',
    githubUrl: 'https://github.com/SeongHyeon3395/CapstonePJ',
    pastel: {
      bg: '#DBDAE2',
      title: '#3C3663',
      body: '#5B5775',
      border: '#C6C4D1',
      tagBg: '#CECDD9',
    },
    summary:
      '589개 키워드 카탈로그를 순환 수집해 원문 본문을 추출·필터링한 뒤 관점(찬성/반대/중립)·자극성(aggro_index)·요약을 구조화하고, 모바일에서 통계 차트와 본문 기반 질의응답을 확인하는 논문 작성 프로젝트입니다.',
    problem: '언론사별 본문 추출 실패, OpenAI 429 할당량 초과, 검색 키워드와 무관한 기사 혼입으로 수집·분석 흐름 중단',
    solution:
      'URL별 catch { continue } 격리, 본문 120자·일치도 45 품질 필터, SKIP_EMBEDDINGS 분리 및 휴리스틱 폴백 적용',
    result: '수집→분석→저장→모바일 통계·Q&A 흐름 구현 및 KIIT 2026 논문 게재·우수논문상 동상 수상',
    scopeBoundary:
      '파인튜닝·양자화 미적용 프로젝트입니다. Q&A는 벡터 유사도 검색형 RAG가 아니라 단일 기사 전문(최대 12,000자)을 주입하는 Grounded QA이며, pgvector 임베딩(3072차원, 기사당 최대 4청크)은 적재 파이프라인까지 구현했습니다.',
    techStack: [
      'React Native 0.84',
      'TypeScript',
      'Zustand',
      'React Navigation',
      'Node.js 22 / Express',
      'Naver News Search API',
      'axios / jsdom / @mozilla/readability',
      'OpenAI GPT-4o(mini) / text-embedding-3',
      'Supabase PostgreSQL + pgvector(3072d) + RLS',
      'Render (Docker) / PM2 / ADB / Gradle',
    ],
    metrics: [
      {
        label: '논문 수상',
        value: 'KIIT 2026 동상',
        note: '「언론 보도 편향성 및 자극성 분석을 위한 AI 기반 모바일 시스템의 설계 및 구현」',
      },
      {
        label: '자동 수집 범위',
        value: '589개 키워드 순환',
        note: '라운드 로빈 스케줄러 + PM2 상시 프로세스 유지',
      },
      {
        label: '통계 산출 기준',
        value: 'DB articles 실건수',
        note: 'LLM이 수치를 생성하지 않고 적재된 기사 row count로만 비율 산출',
      },
    ],
    verificationNote:
      'CapstonePJ 저장소, 수집·분석 로직, 모바일 화면, KIIT 2026 논문·발표 자료에 근거합니다. 분석 정확도·자극성 점수의 타당성·장애율 개선 수치는 별도 라벨링 표본 평가 전까지 확정하지 않습니다.',
    architectureLines: [
      '[React Native 0.84 App]',
      '  Zustand + React Navigation · 통계 차트 · 근거 기사 · Grounded Q&A',
      '       ↓ REST (로컬 adb reverse tcp:3000 / 프로덕션 Render Docker 자동 분기)',
      '[Node.js 22 + Express API & PM2 Scheduler]',
      '  pickKeywordsRoundRobin(589개 카탈로그 순환) → Naver News API → getExistingUrlSet() 중복 제거',
      '       ↓',
      '  axios(8s timeout) + JSDOM + @mozilla/readability 본문 추출 → 품질 필터(<120자 제외, similarity_score < 45 제외)',
      '       ↓',
      '  GPT-4o-mini (temperature: 0, json_object, 본문 slice 1500자) → 실패 시 inferStanceFromText() 규칙 폴백',
      '       ↓',
      '[Supabase PostgreSQL + pgvector + RLS]',
      '  articles (관계형 통계 원천) + article_embeddings (vector 3072, 최대 4청크, SKIP_EMBEDDINGS 분리 가능)',
    ],
    dbSummary: [
      'articles: url UNIQUE, stance CHECK(찬성/반대/중립/분류불가), similarity_score 0~100 CHECK, keyword gin_trgm_ops 인덱스',
      'article_embeddings: article_id FK ON DELETE CASCADE, vector(3072) 청크 저장 (1536 스키마 별도 관리)',
      'app_users & user_analysis_records: (university, name, student_number) UNIQUE, app_login/app_signup RPC 및 수동 분석 이력',
    ],
    coreFeatures: [
      {
        title: 'Zero-Noise 원문 추출 및 품질 게이트',
        detail:
          'Naver API가 제공하는 링크·메타만 쓰지 않고 원문 HTML에서 Readability로 광고·네비게이션을 제거한 뒤, 120자 미만 본문과 제목·본문 불일치(45점 미만) 기사를 저장 단계에서 제외합니다.',
      },
      {
        title: 'GPT 구조화 분석과 휴리스틱 폴백',
        detail:
          'stance·evidence·aggro_index·summary 4필드 JSON 출력을 강제하고, normalizeStance() 별칭 정규화와 GPT 호출 실패 시 규칙 기반 스탠스·어그로 산출 폴백을 함께 두었습니다.',
      },
      {
        title: '단일 기사 전문 기반 Grounded Q&A',
        detail:
          '선택한 기사의 본문(최대 12,000자)만 컨텍스트로 주입해 기사 내 사실만 답변하도록 제한하고, 본문 밖 질문에는 고정 거부 문구를 반환합니다.',
      },
    ],
    troubleshooting: [
      {
        title: '[이슈 1] OpenAI 429 — 임베딩·채팅 할당량 초과',
        problem: '기사당 최대 4회 임베딩 호출이 GPT 쿼터와 겹치며 429 로그가 반복되고 발표 데모에 노이즈 발생',
        cause: 'createEmbedding() 다중 호출과 채팅 API 할당량 공유',
        solution: 'SKIP_EMBEDDINGS=true 옵션을 분리해 articles 관계형 저장은 유지하고 임베딩만 try/catch warn 격리, GPT 실패 시 휴리스틱 폴백 적용',
        result: '임베딩 한도 오류와 무관하게 수집·분석·DB 적재 파이프라인 중단 없이 완주',
      },
      {
        title: '[이슈 2] 일부 언론사 URL 본문 추출 0건',
        problem: 'Naver 링크는 정상 수집되나 Readability 파싱 결과가 빈 문자열로 반환됨',
        cause: '언론사 봇 차단, 비표준 DOM 구조, axios 8초 타임아웃',
        solution: '링크 배치 순회 중 개별 예외를 catch { continue }로 넘기고 120자 미만 본문은 자동 skip',
        result: '단일 URL 실패가 전체 키워드 배치 실패로 번지지 않는 부분 성공 구조 확보',
      },
      {
        title: '[이슈 3] 검색 키워드 노이즈 및 제목-본문 불일치',
        problem: '단순 키워드 검색 결과에 주제와 무관한 기사가 섞여 통계 비율을 왜곡',
        cause: '검색 API의 광범위 매칭 특성',
        solution: 'GPT aggro_index와 토큰 overlap 기반 estimateAggroIndex()를 결합해 similarity_score < 45 기사는 저장 제외',
        result: '임계값(45)을 통과한 기사만 DB 통계와 앱 화면에 반영',
      },
      {
        title: '[이슈 4] Android 실기기·에뮬레이터 ↔ 로컬 백엔드 연결 실패',
        problem: '개발 환경마다 localhost 해석이 달라 모바일 앱에서 API 타임아웃 발생',
        cause: '에뮬레이터/실기기 네트워크 경로 차이',
        solution: 'adb reverse tcp:3000 + sync-dev-api-host.mjs 스크립트 및 resolveApiHost 로컬/Render 자동 분기 구현',
        result: '로컬 개발과 Render 프로덕션 이중 API 모드 안정 운영',
      },
    ],
    images: [],
    artworkKind: 'capstone-spectrum',
  },
  {
    id: 'datalens',
    code: '03',
    englishName: 'Conversational Statistical Analytics',
    title: '대화형 LLM을 활용한 데이터 통계 분석 및 시각화 플랫폼',
    shortTitle: '대화형 통계 분석 플랫폼',
    subtitle: 'Excel·CSV 업로드부터 SciPy 통계 검정, 자연어 표 수정, 보고서 출력까지 연결한 웹 서비스',
    category: '협업 · 팀장',
    period: '2026.03.01 ~ 2026.06.02',
    team: '4인 (팀장)',
    role: 'AWS(EC2·RDS·S3·CloudFront·ALB) 배포 · Analysis Lab 프론트엔드 · SciPy evidence 로직 · Ollama 연동 및 자연어 편집 샌드박스',
    githubUrl: 'https://github.com/orgs/DataLens-Project/repositories',
    pastel: {
      bg: '#DFE2EC',
      title: '#363E63',
      body: '#575C75',
      border: '#C9CEDD',
      tagBg: '#D2D6E4',
    },
    summary:
      'Excel·CSV 업로드 후 데이터 탐색, 자연어 표 수정, 통계 기법 추천·검정, 표 Q&A, PDF·Excel 보고서 출력을 하나의 웹 화면 흐름으로 묶었습니다. 모든 통계 수치는 SciPy가 계산하고 로컬 Ollama(Llama 3.2)는 해석과 질의응답만 담당합니다.',
    problem: 'LLM이 통계 수치를 임의로 만들어내거나 상관이 거의 없는 데이터에도 회귀분석을 추천하고, 자연어 편집 시 잘못된 코드를 생성하는 문제',
    solution:
      '_compute_stat_evidence 공통 근거 분리, 약한 회귀·상관 점수 상한(cap) 및 경고 배너, AST 화이트리스트 단일 할당 검증 적용',
    result: '업로드→탐색→자연어 수정→재분석→PDF/Excel 리포트 흐름 구현 및 AWS(CloudFront·S3·ALB·EC2·RDS) 배포·시연',
    scopeBoundary:
      'RAG · 파인튜닝 · 양자화 · Docker 미적용 프로젝트입니다(EC2 venv + Uvicorn 직접 배포). DB는 analysis_reports 단일 테이블의 evidence_json 통합 스키마 중심으로 설계했으며, JWT 인증·멀티테넌시 RLS는 향후 과제로 분리했습니다.',
    techStack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'AG Grid',
      'Recharts',
      'Python 3 / FastAPI / Uvicorn',
      'Pandas / SciPy / NumPy',
      'Ollama (Llama 3.2)',
      'PostgreSQL (AWS RDS) / SQLAlchemy / SQLite(로컬)',
      'ReportLab (NanumGothic PDF) / openpyxl',
      'AWS EC2 · RDS · S3 · CloudFront · ALB',
    ],
    metrics: [
      {
        label: '통계 수치 원천',
        value: 'SciPy / Pandas 전용',
        note: 'r, p, R², ANOVA, χ² 계산 결과를 차트·Q&A·PDF가 동일 evidence_json으로 공유',
      },
      {
        label: '기법 추천 게이트',
        value: '회귀 ≤12 cap · <25 폴백',
        note: '유의하지 않은 상관·낮은 R²일 때 강제 회귀 추천을 막고 기술통계로 전환',
      },
      {
        label: '세션 · 저장 구조',
        value: 'Hot 메모리 + Cold RDS',
        note: 'DATAFRAME_SESSIONS(180분 TTL) 메모리 유지 + 완료 리포트만 RDS 저장',
      },
    ],
    verificationNote:
      'DataLens-Project GitHub 저장소와 AWS 배포·시연 기록 기준입니다. 분석 정확도나 응답 시간의 반복 벤치마크 측정 자료는 별도 첨부하지 않았습니다.',
    architectureLines: [
      '[Browser — Analysis Lab (CloudFront + S3)]',
      '  AG Grid(원본/수정본 전환) · Recharts · 채팅 입력 정규식 3-way 라우팅(수정 / 재분석 / 캐시 Q&A)',
      '       ↓ HTTPS / AWS ALB',
      '[AWS EC2 — FastAPI + Uvicorn (venv, scripts/deploy.sh)]',
      '  ├─ Hot Session: DATAFRAME_SESSIONS[session_id] (original_df, df, last_analysis, TTL 180m)',
      '  ├─ Stats Engine: _mask_dataframe(개인정보 컬럼 치환) → _compute_stat_evidence → _choose_primary_method(cap)',
      '  ├─ NL Edit Sandbox: 규칙 우선 / Ollama 보조 → _BANNED_CODE_PATTERNS + AST 단일 할당(df = ...) 검증',
      '  └─ Local LLM: Ollama Llama 3.2 (외부 API 전송 없이 로컬 추론, 실패 시 _assistant_fallback_answer)',
      '       ↓',
      '[AWS RDS PostgreSQL] analysis_reports (evidence_json 통합 저장) + ReportLab PDF / openpyxl Excel',
    ],
    dbSummary: [
      'analysis_reports(Cold): file_name, question, recommended_method, evidence_json(상관·회귀·분산분석·시각화·경고·점수 통합)',
      'DATAFRAME_SESSIONS(Hot): 수 MB~수십 MB 편집 중 DataFrame을 메모리에 유지해 DB 왕복 없이 /session/ask 즉시 응답',
    ],
    coreFeatures: [
      {
        title: '근거 기반 통계 기법 추천 & 경고 배너',
        detail:
          '_regression_is_meaningful 검증으로 근거가 약한 데이터의 회귀 점수를 12점 이하로 제한하고 최고 점수가 25점 미만이면 기술통계를 추천합니다. 결측 8% 이상·비유의 상관은 노란 analysis_warnings 배너로 표시합니다.',
      },
      {
        title: '자연어 표 수정 AST 샌드박스',
        detail:
          'columns 화이트리스트 프롬프트와 _BANNED_CODE_PATTERNS(import, exec, eval, os, open 차단), AST 파싱을 거쳐 df 재할당 단일 문장만 실행합니다.',
      },
      {
        title: '채팅 입력 3-Way 정규식 라우팅',
        detail:
          '프론트엔드에서 사용자 질문을 표 수정(edit/quick), 전체 재분석(analyze), 기존 결과 질의(session/ask) 3갈래로 분기해 불필요한 전체 재연산을 줄였습니다.',
      },
    ],
    troubleshooting: [
      {
        title: '[이슈 1] 약한 상관·낮은 R² 데이터에서 회귀분석 90점 추천',
        problem: '테스트 CSV(r≈0.012, p=0.53, R²≈0.0002)에서도 회귀분석이 90점으로 추천되고 오해 소지가 있는 차트 제목 노출',
        cause: '변수 개수만으로 회귀 점수가 가산되고 차트 모드가 고정되어 있었음',
        solution: '_regression_is_meaningful 조건과 점수 cap을 추가하고 chart_meta.mode별 제목 분리 및 경고 배너 연동',
        result: '근거 부족 시 기술통계로 폴백하며 멘토링에서 근거 중심 설계에 대한 긍정 피드백 확인',
      },
      {
        title: '[이슈 2] 빠른 표 수정 직후 Q&A가 수정 전 수치로 답변 (Stale Cache)',
        problem: 'POST /session/edit/quick 직후 /session/ask 호출 시 이전 분석 요약을 기준으로 응답',
        cause: 'last_analysis 미갱신 및 백그라운드 재분석 디바운스(1.2초) 공백',
        solution: '_refresh_session_analysis_cache를 추가해 DB 저장 없이 메모리 내 evidence·warnings만 즉시 재계산',
        result: '표 수정 직후 질의응답과 경고 배너에 변경된 데이터 즉시 반영',
      },
      {
        title: '[이슈 3] 자연어 편집 시 없는 컬럼 참조 및 import 문 생성',
        problem: '“이 열 빼줘” 같은 요청에서 LLM이 존재하지 않는 컬럼명이나 import pandas 등 복수 구문을 출력',
        cause: 'LLM 코드 생성 시 스키마 이탈',
        solution: 'EDIT_SYSTEM_PROMPT에 실제 컬럼 목록만 주입하고 AST 검증 및 금지 패턴 필터 적용',
        result: '비정상 코드 실행 차단 및 HTTP 400 안내 반환',
      },
      {
        title: '[이슈 4] EC2 배포 환경 PDF 보고서 한글 깨짐 (□□□)',
        problem: 'Insight Report PDF 출력 시 한글이 빈 네모로 표시됨',
        cause: 'ReportLab 기본 Helvetica 폰트에 한글 글리프 미포함',
        solution: 'DATALENS_PDF_FONT_PATH(NanumGothic) 환경변수 연동 및 /debug/pdf-font-status 확인 API 추가',
        result: 'EC2 서버 재시작 후 한글 PDF 정상 출력 확인',
      },
      {
        title: '[이슈 5] 배포 후 구버전 스키마 응답 잔존',
        problem: '보관함 조회 및 시연 중 이전 필드 구조와 프론트엔드 타입 불일치 발생',
        cause: '코드 반영 후 uvicorn 미재시작 및 구 리포트 row와의 스키마 차이',
        solution: 'deploy.sh 재시작 스크립트 정리, _serialize_report 보완 및 프론트 AnalyzeResponse 타입 통일',
        result: '재배포·재업로드 기준 단일 JSON 응답 구조로 정리',
      },
    ],
    images: [{ src: datalensAwsArch, caption: 'DataLens AWS 아키텍처 (CloudFront · S3 · ALB · EC2 FastAPI/Ollama · RDS)' }],
    artworkKind: 'datalens',
  },
  {
    id: 'issuemap',
    code: '04',
    englishName: 'Social Issue Perspective Visualization',
    title: 'AI 텍스트 분석을 활용한 사회 이슈 대립 구도 시각화 플랫폼',
    shortTitle: '사회 이슈 시각화 플랫폼',
    subtitle: '찬성·반대·중립·대안 4관점 군집화와 여론 흐름 타임라인을 보여주는 캡스톤 웹 플랫폼',
    category: '협업 · 팀장',
    period: '2025.09.01 ~ 2025.12.31',
    team: '4인 (팀장)',
    role: '수집·분석 파이프라인(kss·bge-m3·BERTopic·Gemini) · Express+FastAPI 구조 · RDS pgvector/Redis · React 시각화 대시보드 · EC2 Docker 배포',
    award: 'DCU 캡스톤 디자인 EXPO 우수상',
    githubUrl: 'https://github.com/AI-Issues-Categories/Capstone',
    pastel: {
      bg: '#DDE5DF',
      title: '#2F4F3E',
      body: '#526B5D',
      border: '#C5D3C9',
      tagBg: '#CFDCD3',
    },
    summary:
      '뉴스 RSS·YouTube·블로그에서 수집한 문장을 로컬 임베딩(bge-m3)과 BERTopic·HDBSCAN으로 먼저 군집화하고, 클러스터 대표 스니펫만 Gemini에 전달해 찬성·반대·중립·대안 4관점 도넛·워드클라우드·타임라인으로 시각화한 캡스톤 프로젝트입니다.',
    problem: '단순 키워드 빈도나 긍·부정 점수만으로는 서로 다른 주장과 시간 흐름에 따른 여론 변화를 한눈에 파악하기 어려움',
    solution:
      '토픽 군집화(ML)와 관점 라벨링(LLM) 2-Tier 분리, 분석 워커(FastAPI)와 조회 서버(Express+Redis) 분리, 원문 미저장 스니펫 스키마 적용',
    result: '관점 비교·여론 흐름 대시보드 시연 및 DCU 캡스톤 디자인 EXPO 우수상 수상',
    scopeBoundary:
      '시연 버전·공개 저장소 구현 코드와 확장 기술 설계 자료를 함께 정리한 프로젝트입니다. 기존 문서의 평균 응답 1.5초→0.3초 수치는 개발 당시 기록이며, 동일 조건 반복 벤치마크 전까지 확정 개선율로 사용하지 않습니다.',
    techStack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Chart.js',
      'D3.js',
      'Recharts',
      'Node.js / Express',
      'Python 3 / FastAPI / Uvicorn / APScheduler',
      'BERTopic / HDBSCAN / UMAP / KeyBERT',
      'sentence-transformers (bge-m3 · e5-large) / kss',
      'Gemini 1.5 Flash',
      'AWS RDS PostgreSQL 16 (pgvector HNSW) / Redis',
      'AWS EC2 / Docker Compose / Nginx',
    ],
    metrics: [
      {
        label: '캡스톤 성과',
        value: 'EXPO 우수상',
        note: 'DCU 캡스톤 디자인 엑스포 우수상 수상 (2025.12)',
      },
      {
        label: '조회 응답 기록',
        value: '평균 1.5초 → 0.3초',
        note: 'issue_snapshots 저장 + Redis(TTL 1h) 적용 개발 기록 (KPI ≤3초)',
      },
      {
        label: '군집 · 분류 검증 목표',
        value: '응집도 ≥0.65 · 정확도 ≥70%',
        note: 'HDBSCAN min_samples 튜닝 및 review_queue 샘플 수동 확인',
      },
    ],
    verificationNote:
      '공개 Capstone 저장소, 대시보드·설계 문서, EXPO 발표 자료에 근거합니다. 응답 시간(1.5초→0.3초)은 원본 부하 로그 첨부 전까지 개발 기록으로만 표기합니다.',
    architectureLines: [
      '[React + Vite 대시보드]',
      '  ConflictDonutChart(Chart.js) · KeywordWordCloud(D3) · 시계열 Line · Claim vs Counter 카드',
      '       ↓ GET /api/issue/{id}/visualization',
      '[AWS EC2 — Express API Gateway + Nginx]',
      '  Redis 캐시 hit → 즉시 응답  |  miss → PostgreSQL issue_snapshots 조회 후 Redis 워밍(TTL 1h)',
      '       ↓ 내부 배치',
      '[FastAPI AI Analysis Worker (APScheduler)]',
      '  RSS · YouTube API · Naver Blog · NewsAPI 병렬 수집 → Readability 스니펫 추출 후 원문 폐기',
      '       ↓ kss 문장 분절 → bge-m3 임베딩(pgvector 1024d HNSW) → BERTopic + HDBSCAN + UMAP',
      '  Gemini 1.5 Flash (클러스터 대표 문장만 입력 → 4관점 분류, confidence < 0.7 시 review_queue 적재)',
    ],
    dbSummary: [
      'issues ← documents(원문 미저장, source_url + 1~2문장 snippet + is_visible opt-out) ← document_segments ← segment_embeddings(vector 1024 HNSW)',
      'topics · clusters(support/oppose/neutral/alternative, confidence, umap_x/y) · review_queue · analysis_jobs',
      'issue_snapshots: visualization_payload JSONB 단일 스키마로 도넛·워드클라우드·타임라인·비교 카드 공통 구동',
    ],
    coreFeatures: [
      {
        title: 'ML 군집화와 LLM 라벨링 역할 분리',
        detail:
          '원문 전체를 Gemini에 넣지 않고 로컬 bge-m3 임베딩과 BERTopic·HDBSCAN으로 의견 군집을 먼저 묶은 뒤, 대표 문장과 키워드만 전달해 비용과 지연을 줄였습니다.',
      },
      {
        title: '단일 visualization_payload 계약과 4종 시각화',
        detail:
          'Chart.js 4관점 도넛, D3 빈도 워드클라우드, 주간/월간 시계열 타임라인, 찬반 주장 대조(Claim vs Counter) 카드를 단일 JSON 스키마에 매핑했습니다.',
      },
      {
        title: '저작권 리스크 대응 스니펫-only 저장',
        detail:
          '9월 멘토링의 언론 저작권 지적을 반영해 원문 전문을 저장하지 않고 출처 URL과 1~2문장 스니펫만 남기며 opt-out 비노출 플래그를 두었습니다.',
      },
    ],
    troubleshooting: [
      {
        title: '[이슈 1] 주제 피벗 — 도로교통 실시간 분석 → 사회 이슈 시각화',
        problem: '초기 도로교통 분석 주제는 기존 내비게이션 앱 대비 차별성과 실용성이 부족하다는 교수 상담 피드백 발생',
        cause: '공공 교통 데이터의 실시간 한계 및 서비스 정체성 모호',
        solution: '다양한 여론 주장을 구조화해 보여주는 미디어 리터러시·관점 비교 플랫폼으로 주제 전환',
        result: '찬성·반대·중립·대안 4관점 시각화라는 명확한 캡스톤 방향 확립',
      },
      {
        title: '[이슈 2] 정적 도넛 차트만으로는 시간 흐름 파악 불가',
        problem: '12월 멘토링에서 정적 비율만으로는 여론 변곡점을 알기 어렵다는 피드백 확인',
        cause: '시계열 집계 데이터와 추이 차트 부재',
        solution: 'visualization_payload에 timeline[] 필드를 추가하고 Chart.js 라인 차트 구현',
        result: 'EXPO 시연에서 시기별 여론 추이 변화까지 함께 설명 가능',
      },
      {
        title: '[이슈 3] 이슈 상세 진입 시 대시보드 API 1.5초+ 지연',
        problem: '조회할 때마다 다수 테이블 JOIN과 비율·키워드 재계산이 반복됨',
        cause: '분석 연산과 실시간 조회 경로 미분리',
        solution: '배치 분석 완료 시 issue_snapshots(JSONB)에 저장하고 Express에서 Redis 캐시(TTL 1h)로 서빙',
        result: '개발 기록 기준 평균 응답 약 0.3초 확인 (목표 KPI ≤3초 충족)',
      },
      {
        title: '[이슈 4] 500건 이상 문서에서 BERTopic 미세 토픽 과다 생성',
        problem: '데이터가 늘어나자 노이즈성 소규모 토픽이 지나치게 많이 쪼개짐',
        cause: '비의견성 단순 보도 문장 혼입 및 기본 군집 파라미터 한계',
        solution: 'is_opinion 문장 필터 적용 및 HDBSCAN min_samples 파라미터 조정',
        result: '이슈당 핵심 토픽 5~10개 수준으로 안정화 및 응집도 ≥0.65 목표 달성',
      },
      {
        title: '[이슈 5] 중립 기사의 찬반 오분류',
        problem: '단순 사실 전달 기사를 찬성이나 반대로 과신 분류하는 사례 발생',
        cause: '비의견 문장 입력 및 신뢰도 하한선 부재',
        solution: '사실 판정 금지 시스템 프롬프트 명시 및 confidence < 0.7 결과의 review_queue 분리',
        result: '수동 샘플 검증 기준 라벨링 정확도 ≥70% 확보',
      },
      {
        title: '[이슈 6] 언론·SNS 원문 저장에 따른 저작권 우려',
        problem: '퍼블릭 웹 배포 시 기사 전문 적재가 저작권 문제를 일으킬 수 있음',
        cause: '초기 크롤링 본문 전체 저장 구조',
        solution: '스니펫 추출 직후 원문은 폐기하고 source_url + 1~2문장만 저장, is_visible=false opt-out 추가',
        result: '저작권 리스크를 줄인 스키마 근거 확보',
      },
      {
        title: '[이슈 7] 프론트 목업(json-server) ↔ 실서버 전환 시 스키마 불일치',
        problem: '프론트엔드와 백엔드 간 응답 필드명이 어긋나 연동 지연 발생',
        cause: '인터페이스 확정 전 병렬 개발 진행',
        solution: 'TypeScript AnalysisResult / visualization_payload 타입을 먼저 고정한 뒤 양쪽 구현 정렬',
        result: '통합 연동 완료 및 협업 API 명세 기준 정리',
      },
    ],
    images: [
      { src: issue02, caption: '여론 대립 구도 도넛 차트 & D3 핵심 키워드 워드클라우드' },
      { src: issue01, caption: '이슈맵 텍스트/URL 입력 및 분석 예시 체험 화면' },
      { src: issue03, caption: '찬성·반대·대안 관점별 대표 주장 및 출처 스니펫 비교 카드' },
      { src: issue04, caption: 'AI 기반 단기·중기·장기 전망 리포트 화면' },
      { src: issue05Deck, caption: 'DCU 캡스톤 디자인 EXPO 발표 포스터' },
    ],
    artworkKind: 'issuemap',
  },
  {
    id: 'pet-sllm',
    code: '05',
    englishName: 'Pet Health sLLM',
    title: 'sLLM 인공지능을 사용한 반려동물 맞춤형 건강 관리 서비스',
    shortTitle: '반려동물 건강 sLLM',
    subtitle: '오션라이트에이아이 현장실습 · 한국어 1.2B 모델 QLoRA 학습 및 앱·DB·API 설계',
    category: '참여 프로젝트 · 부팀장',
    period: '2025.07.01 ~ 2025.08.29',
    team: '4인 (부팀장 · 오션라이트에이아이 현장실습)',
    role: '한국어 sLLM 벤치마킹·선정 · Colab QLoRA SFT 파이프라인 · 반려동물 Q&A 데이터 정제·검수 · ERD/FastAPI 초안 · RN 개발 가이드 작성',
    githubUrl: 'https://github.com/orgs/OceanLightAIModel/repositories',
    pastel: {
      bg: '#E3DDDD',
      title: '#633636',
      body: '#755757',
      border: '#D1C7C7',
      tagBg: '#D9D0D0',
    },
    summary:
      '오션라이트에이아이 현장실습에서 4인 팀 부팀장으로 참여해, 기기 내 추론을 전제로 한 3B 이하 한국어 sLLM 선정(skt/ko-gpt-trinity-1.2B-v0.5), Colab 4-bit QLoRA 파인튜닝, Q&A 학습 데이터 검수, 모바일·서버 이원화 DB 및 API 설계를 담당했습니다.',
    problem: '외부 유료 LLM API 비용 부담, HuggingFace 라이브러리 버전 충돌, 온디바이스 추론 대기(2~5초) 및 보급형 기기 메모리 제약',
    solution:
      'transformers/trl/peft 호환 버전 고정 및 4-bit NF4 QLoRA 학습, 3단 답변 템플릿 통일, Optimistic UI·메모리 해제 개발 가이드 표준화',
    result: '팀 산출물이 회사 내부 테스트·시연에 활용되었으며, 데이터 검수 기준과 앱·백엔드 설계 문서 확립',
    scopeBoundary:
      'Colab QLoRA 학습·데이터 정제·llama.cpp(GGUF) 4-bit 양자화 변환 및 토크나이저 깨짐 디버깅·ERD/API/모바일 설계 가이드를 직접 수행했습니다. 상용 고객 대상 운영 수치는 포함하지 않습니다.',
    techStack: [
      'skt/ko-gpt-trinity-1.2B-v0.5',
      'PyTorch / Google Colab',
      'HuggingFace Transformers 4.36.2',
      'PEFT 0.8.2 (LoRA) / trl 0.7.4 (SFT) / 4-bit NF4',
      'llama.cpp / GGUF (4-bit 양자화 변환·토크나이저 디버깅)',
      'React Native / TypeScript (가이드·설계)',
      'SQLite / AsyncStorage (로컬 채팅 로그)',
      'Python 3 / FastAPI / Uvicorn / SQLAlchemy',
      'PostgreSQL / JWT / Winston / Jest',
    ],
    metrics: [
      {
        label: '현장실습 결과',
        value: '사내 테스트·시연 활용',
        note: '오션라이트에이아이 현장실습(4인 부팀장) 산출물',
      },
      {
        label: '선정 · 학습 모델',
        value: 'ko-gpt-trinity 1.2B',
        note: '3종 후보 비교 후 4-bit NF4 QLoRA(r=16, alpha=32) SFT 구성',
      },
      {
        label: '데이터 · 저장 구조',
        value: '3단 답변 · DB 이원화',
        note: '대화 전문은 모바일 SQLite(TTL/LRU), 계정·펫 메타는 PostgreSQL 암호화 설계',
      },
    ],
    verificationNote:
      '오션라이트에이아이 현장실습 산출물 기준입니다. 실제 고객 운영 인원이나 정량 정확도 개선 수치는 별도 확인 범위로 구분해 기재하지 않았습니다.',
    architectureLines: [
      '[Google Colab — QLoRA SFT 학습 파이프라인]',
      '  train.json / validation.json (원인 → 가정 대처 → 병원 기준 검수)',
      '       → skt/ko-gpt-trinity-1.2B-v0.5 + BitsAndBytes 4-bit NF4 + LoRA(r=16, alpha=32)',
      '       → final_model adapter → merge.py → GGUF / llama.cpp 연동 로드맵',
      '       ↓',
      '[React Native 모바일 설계 · 가이드]',
      '  LoginScreen → ChatScreen (FlatList · Optimistic UI · TypingIndicator · ModelStatusBar)',
      '  로컬 SQLite / AsyncStorage (30일 또는 500건 초과 시 LRU 정리, 백그라운드 진입 시 메모리 해제)',
      '       ↓ 계정 · 반려동물 프로필 · 세션 메타',
      '[FastAPI + PostgreSQL (Layered Architecture 초안)]',
      '  routes → controllers → services → repositories · JWT 인증 · users.email_enc 암호화 · Winston 로깅',
    ],
    dbSummary: [
      '서버 PostgreSQL: users(email_enc 암호화 저장) · pets(종/품종/생년/체중) · chat_sessions(model_version) · messages(미리보기·추론시간 메타)',
      '모바일 로컬 SQLite: local_messages 테이블에 대화 본문 전체 저장 및 30일/500건 기준 TTL·LRU 정리',
    ],
    coreFeatures: [
      {
        title: '한국어 경량 모델 비교 선정 및 4-bit QLoRA 학습',
        detail:
          '3B 이하·한국어·GGUF 변환 가능 조건으로 3종 모델을 비교해 skt/ko-gpt-trinity-1.2B-v0.5를 선정하고, Colab GPU에서 4-bit NF4 양자화와 SFTTrainer 학습 코드를 구축했습니다.',
      },
      {
        title: '반려동물 증상 Q&A 검수 및 3단 답변 포맷 통일',
        detail:
          '무책임한 진단을 피하기 위해 모든 학습 답변을 가능한 원인 → 가정에서의 대처 → 병원 진료가 필요한 경우 순서와 면책 안내 문구로 통일해 검수했습니다.',
      },
      {
        title: '온디바이스 채팅 상태 머신 & 백엔드 레이어드 설계',
        detail:
          'idle/loading/ready/inferring/error 상태 머신과 플랫폼별 키보드 처리 가이드를 문서화하고, Route-Controller-Service-Repository 분리 구조와 Jest 테스트 기준을 설계했습니다.',
      },
    ],
    troubleshooting: [
      {
        title: '[이슈 1] HuggingFace transformers / peft / trl 버전 충돌',
        problem: 'Colab에서 SFTTrainer import 오류로 학습 스크립트 실행 실패',
        cause: '최신 transformers와 trl·peft 패키지 간 내부 API 불일치',
        solution: 'transformers==4.36.2, trl==0.7.4, peft==0.8.2 호환 버전을 명시 고정',
        result: 'Colab QLoRA SFT 학습 파이프라인 정상 구동 확인',
      },
      {
        title: '[이슈 2] 1.2B 모델 크기와 모바일 스토어 용량 제한',
        problem: '원본 모델과 토크나이저 크기 때문에 Android/iOS 기본 배포 용량 한도를 넘김',
        cause: '비양자화 가중치 용량 부담',
        solution: '4-bit QLoRA 학습 후 GGUF 양자화 및 Android Expansion File 분리 다운로드 로드맵 수립',
        result: '모바일 배포 제약을 고려한 경량화 절차 정리',
      },
      {
        title: '[이슈 3] 온디바이스 추론 대기(2~5초) 중 화면 정체',
        problem: '기기 내 추론 시간 동안 응답이 없으면 앱이 멈춘 것처럼 보임',
        cause: '동기식 응답 대기 UX',
        solution: '사용자 메시지 즉시 렌더링(Optimistic UI) + TypingIndicator + ModelStatusBar(inferring) 상태 분리',
        result: '체감 대기 피로를 줄이는 표준 채팅 UX 가이드 확립',
      },
      {
        title: '[이슈 4] 앱 백그라운드 유지 시 RAM 점유 및 발열',
        problem: 'sLLM 세션이 메모리에 상주하면 보급형 기기에서 메모리 부족 발생 가능',
        cause: '백그라운드 상태에서도 모델 가중치 유지',
        solution: '백그라운드 전환 시 모델 메모리를 해제하고 포그라운드 복귀 시 재로딩 화면을 거치도록 설계',
        result: 'Android 8 / RAM 2GB 보급형 기기 대응 기준 마련',
      },
      {
        title: '[이슈 5] 추가 수집 Q&A 데이터의 템플릿 중복',
        problem: '증상이 달라도 기계적으로 비슷한 문장만 반복되는 데이터 품질 저하',
        cause: '다수 인원 분담 수집 과정의 포맷 편차',
        solution: '검수 단계에서 증상별 원인·대처 내용을 구분하고 병원 방문 기준·면책 문구 필수화로 정제',
        result: 'train.json / validation.json 학습 데이터셋 품질 기준 확립',
      },
      {
        title: '[이슈 6] iOS / Android 키보드 및 뒤로가기 동작 차이',
        problem: '입력창 가림 현상 등 플랫폼별 KeyboardAvoidingView 동작 편차 발생',
        cause: 'iOS와 Android의 소프트 키보드 레이아웃 처리 방식 차이',
        solution: 'Platform.select 분기 및 Android hardwareBackPress 키보드 닫기 처리 규칙 문서화',
        result: 'iPhone SE · Pixel 7 기준 실기기 점검 체크리스트 작성',
      },
    ],
    images: [
      { src: pet03, caption: '반려동물 건강 상담 챗봇 화면설계서 (원인·대처·병원 기준 3단 답변)' },
      { src: petErd, caption: '서버 DB ERD (users, RefreshToken, Threads, Messages)' },
      { src: pet01, caption: '화면설계서 01 — 로그인 화면' },
      { src: pet02, caption: '화면설계서 02 — 회원가입 화면' },
      { src: pet04, caption: '화면설계서 04 — 사이드바 및 라이트/다크 모드 전환' },
    ],
    artworkKind: 'pet-sllm',
  },
];

// 노션 SKILL 데이터베이스 19개 개별 페이지 원문 그대로 반영 + 실제 사용 프로젝트 연결
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai',
    index: '01',
    title: 'AI 엔지니어링',
    description: '상용·로컬 LLM 파이프라인, NLP 군집화, 경량 모델 파인튜닝·양자화, 통계 연산',
    items: [
      {
        name: 'LLM API (OpenAI · Gemini · Ollama)',
        summary: 'GPT-4o 구조화 JSON·Grounded Q&A, Gemini Vision/Flash 2-Stage 추론, 로컬 Ollama Llama 3.2 연동 구현',
        detail: 'JSON 스키마 강제, balanced-brace 파싱 복구 및 규칙 기반 폴백까지 포함한 실서비스형 추론 파이프라인 구축',
        projects: ['영양 관리 플랫폼', '언론 편향·자극성 분석', '통계 분석 플랫폼', '사회 이슈 시각화'],
      },
      {
        name: 'BERTopic · bge-m3',
        summary: '한국어 문장 분리(kss), 다국어 로컬 임베딩(bge-m3), HDBSCAN·UMAP 기반 토픽 군집화 구현',
        detail: '대용량 원문을 LLM에 통째로 넣지 않고 ML 군집화로 구조화한 뒤 대표 스니펫만 라벨링하는 2-Tier 파이프라인 적용',
        projects: ['사회 이슈 시각화'],
      },
      {
        name: 'Hugging Face (Transformers · PEFT · trl)',
        summary: '1.2B 한국어 sLLM 4-bit QLoRA SFT 파인튜닝 및 라이브러리 버전 호환 디버깅',
        detail: 'skt/ko-gpt-trinity-1.2B 대상 transformers 4.36.2 · peft 0.8.2 · trl 0.7.4 학습 파이프라인 구축',
        projects: ['반려동물 건강 sLLM', '사회 이슈 시각화'],
      },
      {
        name: 'llama.cpp (GGUF)',
        summary: '온디바이스 탑재를 위한 4-bit 양자화 변환 및 한국어 단어장(토크나이저) 깨짐 에러 디버깅',
        detail: '반려동물 건강 sLLM의 모바일 기기 내 추론 전환(4-bit QLoRA → GGUF) 파이프라인 및 토크나이저 호환성 점검',
        projects: ['반려동물 건강 sLLM'],
      },
      {
        name: 'Pandas / SciPy',
        summary: '상관·회귀·ANOVA·t-test·χ² 수치 연산 엔진 구현 및 약한 근거 회귀 추천 차단 게이트 설계',
        detail: 'LLM 수치 환각을 막기 위해 통계 계산을 100% SciPy로 분리하고 모든 차트·Q&A·PDF가 동일 근거를 참조하도록 구성',
        projects: ['통계 분석 플랫폼'],
      },
    ],
  },
  {
    id: 'lang',
    index: '02',
    title: '언어 및 프레임워크',
    description: '모바일 앱, 웹 대시보드, Python/Node.js 백엔드 서버',
    items: [
      {
        name: 'React Native',
        summary: '영양 관리 앱, 언론 편향 분석 앱, 펫 헬스케어 등 모바일 클라이언트 개발 및 디버그 APK 최적화',
        detail: '카메라 스캔 플로우, Google/Kakao 네이티브 로그인 연동, 단일 ABI 빌드로 디버그 APK 용량 200MB→65MB 축소',
        projects: ['영양 관리 플랫폼', '언론 편향·자극성 분석', '반려동물 건강 sLLM'],
      },
      {
        name: 'Python',
        summary: 'LLM 파인튜닝(Colab), Pandas/SciPy 통계 연산 엔진, BERTopic NLP 워커 및 FastAPI 개발',
        detail: '비동기 분석 API, AST 자연어 표 수정 샌드박스, 토픽 군집 배치 워커 및 QLoRA 학습 코드 작성',
        projects: ['통계 분석 플랫폼', '사회 이슈 시각화', '반려동물 건강 sLLM'],
      },
      {
        name: 'TypeScript',
        summary: '모바일·웹 프론트엔드와 Node.js/Deno 백엔드 전반의 타입 안정성 및 API 스키마 계약 연동',
        detail: 'React/React Native 클라이언트, Express 서버, Deno Edge Functions 간 JSON 응답 스키마 타입 공유',
        projects: ['전 프로젝트'],
      },
      {
        name: 'JavaScript',
        summary: '웹 프론트엔드·Node.js 비동기 처리, 크롤링·정제 스크립트 및 클라이언트 로직 구현',
        detail: '언론사 원문 수집·Readability 정제, 차트 렌더링 연동 및 모바일·웹 서비스 로직 작성',
        projects: ['언론 편향·자극성 분석', '사회 이슈 시각화', '반려동물 건강 sLLM'],
      },
      {
        name: 'React',
        summary: '웹 분석 대시보드 UI 및 인터랙티브 데이터 시각화 구현',
        detail: 'AG Grid·Recharts 기반 통계 분석 Lab 및 Chart.js·D3 워드클라우드 기반 사회 이슈 대시보드 개발',
        projects: ['통계 분석 플랫폼', '사회 이슈 시각화'],
      },
      {
        name: 'FastAPI',
        summary: '비동기 REST API 서버 및 AI 분석 워커 마이크로서비스 구축',
        detail: '통계·NL 샌드박스 API 운영, NLP 배치 분석 워커 및 Layered Architecture 백엔드 설계',
        projects: ['통계 분석 플랫폼', '사회 이슈 시각화', '반려동물 건강 sLLM'],
      },
      {
        name: 'Node.js (Express)',
        summary: '뉴스 자동 수집·크롤링 스케줄러 및 Redis 스냅샷 API 게이트웨이 설계',
        detail: '589개 키워드 라운드로빈 수집 스케줄러 및 시각화 스냅샷 조회 게이트웨이 구현',
        projects: ['언론 편향·자극성 분석', '사회 이슈 시각화'],
      },
    ],
  },
  {
    id: 'db',
    index: '03',
    title: '데이터베이스',
    description: 'BaaS, 관계형·벡터 DB, 로컬 저장소, 인메모리 캐시',
    items: [
      {
        name: 'Supabase',
        summary: 'PostgreSQL 17테이블 RLS 보안, Deno Edge Functions, 소셜 OAuth 브릿지 및 Storage 풀스택 운영',
        detail: 'SECURITY DEFINER 월간 Quota RPC, Google/Kakao 로그인 브릿지 및 기사·임베딩 DB 구축',
        projects: ['영양 관리 플랫폼', '언론 편향·자극성 분석'],
      },
      {
        name: 'PostgreSQL (pgvector)',
        summary: 'AWS RDS 운영 DB 연동 및 벡터 유사도 검색(HNSW) 확장 모듈 직접 구축',
        detail: '1024d/3072d 벡터 인덱스, JSONB 단일 스냅샷 컬럼, 복합 인덱스 및 이벤트 소싱 테이블 설계',
        projects: ['전 프로젝트'],
      },
      {
        name: 'SQLite',
        summary: '모바일 로컬 대화 저장소(TTL/LRU) 및 개발 환경 경량 DB 활용',
        detail: '통계 플랫폼 로컬 스키마 검증 및 온디바이스 펫 챗봇 로컬 대화 캐시 설계',
        projects: ['통계 분석 플랫폼', '반려동물 건강 sLLM'],
      },
      {
        name: 'Redis',
        summary: '대용량 스냅샷 조회 응답 개선(1.5초 → 0.3초 개발 기록)을 위한 인메모리 캐싱 적용',
        detail: '시각화 JSON 스냅샷을 TTL 1시간 캐시로 서빙해 반복 다중 JOIN 집계 제거',
        projects: ['사회 이슈 시각화'],
      },
    ],
  },
  {
    id: 'infra',
    index: '04',
    title: '클라우드 및 인프라',
    description: 'AWS 클라우드 호스팅, 컨테이너·PaaS 배포, 형상관리 및 테스트',
    items: [
      {
        name: 'AWS (EC2/S3/CloudFront/ALB)',
        summary: '프론트 정적 배포(S3/CloudFront), ALB 로드밸런서 연동 및 EC2/RDS 서버 호스팅',
        detail: '통계 분석 플랫폼(CloudFront+S3+ALB+EC2+RDS) 및 사회 이슈 플랫폼(EC2 Docker Compose+RDS) 배포·시연',
        projects: ['통계 분석 플랫폼', '사회 이슈 시각화'],
      },
      {
        name: 'Docker',
        summary: '백엔드 컨테이너 빌드 및 Docker Compose 기반 3-Tier 서비스 구성',
        detail: 'frontend(Nginx)·backend·db 멀티 컨테이너 구성 및 클라우드 자동 배포 파이프라인 구축',
        projects: ['언론 편향·자극성 분석', '사회 이슈 시각화'],
      },
      {
        name: 'Render · Firebase Hosting',
        summary: 'Docker 기반 백엔드 상시 배포(Render) 및 정적 웹 프리렌더링 호스팅(Firebase)',
        detail: 'healthCheck 연동 백엔드 배포 및 정적 웹 서비스 실서버 운영',
        projects: ['언론 편향·자극성 분석', '포트폴리오 웹'],
      },
      {
        name: 'Git / GitHub',
        summary: '개인·팀 조직 저장소 형상관리, 모노레포 구조화 및 협업 브랜치 관리',
        detail: '프론트·백엔드·DB 마이그레이션 통합 버전 관리 및 배포 스크립트 연동',
        projects: ['전 프로젝트'],
      },
      {
        name: 'Jest',
        summary: '코드 커버리지 관리 및 레이어드 API 검증을 위한 단위 테스트(Mock) 작성',
        detail: '반려동물 건강 sLLM 백엔드 서비스 레이어 검증용 단위 테스트 설계',
        projects: ['반려동물 건강 sLLM'],
      },
    ],
  },
];

export const EXTENDED_TECH_GROUPS: ExtendedTechGroup[] = [
  {
    id: 'ai-nlp',
    title: 'AI 모델 · NLP · 데이터 분석 라이브러리',
    subtitle: '5개 프로젝트 구현에 활용한 AI 모델 및 파이썬 패키지',
    items: [
      { name: 'Google Gemini API (3.1 Flash-Lite · 1.5 Flash)', context: '2-Stage 음식 비전/등급 추론 · 사회 이슈 4관점 라벨링' },
      { name: 'Ollama + Llama 3.2', context: '외부 전송 없는 EC2 로컬 통계 해석·Q&A' },
      { name: 'skt/ko-gpt-trinity-1.2B-v0.5 · PyTorch', context: '반려동물 증상 Q&A Colab SFT 베이스 모델' },
      { name: 'BitsAndBytes (4-bit NF4) · PEFT · trl', context: 'QLoRA(r=16, alpha=32) 메모리 절약 학습 파이프라인' },
      { name: 'BERTopic · HDBSCAN · UMAP · KeyBERT', context: '토픽 추출·의견 군집화·2D 좌표 산출' },
      { name: 'sentence-transformers (bge-m3 · e5-large) · kss', context: '한국어 문장 분절 및 1024차원 로컬 임베딩' },
      { name: 'OpenAI text-embedding-3 · NumPy', context: '기사 청크 벡터 적재 · 통계 수치 배열 연산' },
    ],
  },
  {
    id: 'fe-viz',
    title: '모바일 · 웹 클라이언트 · 시각화 도구',
    subtitle: '화면 구현, 상태 관리, 차트 및 모바일 네이티브 연동에 사용한 기술',
    items: [
      { name: 'Vite · Tailwind CSS', context: '통계 분석·사회 이슈 웹 프론트엔드 빌드 및 UI 스타일링' },
      { name: 'Zustand · React Navigation', context: '모바일 앱 전역 캐시 및 화면 전환 제어' },
      { name: 'VisionCamera · AsyncStorage · Hermes', context: '음식 촬영 크롭 플로우, 세션 영속화, Android New Arch 빌드' },
      { name: 'AG Grid · Recharts', context: '원본/수정본 테이블 비교 및 회귀·상관 차트' },
      { name: 'Chart.js · D3.js', context: '4관점 도넛·주간/월간 타임라인·키워드 워드클라우드' },
      { name: 'FlatList · KeyboardAvoidingView · SafeAreaView', context: '모바일 챗봇 말풍선 리스트 및 OS별 키보드 분기' },
    ],
  },
  {
    id: 'be-ops',
    title: '백엔드 · 인증 · 크롤링 · 리포트 · 배포',
    subtitle: '서버 런타임, 소셜 로그인, 문서 생성 및 운영 스크립트에 사용한 도구',
    items: [
      { name: 'Supabase Edge Functions (Deno)', context: 'analyze-food-image · health-chat · kakao-native-login 서버리스 함수' },
      { name: 'SQLAlchemy · Uvicorn · Winston', context: 'FastAPI ORM 연동, ASGI 서버 구동 및 구조화 로깅' },
      { name: 'Google Sign-In · Kakao Native SDK · JWT', context: '모바일 소셜 OAuth 브릿지 및 토큰 기반 인증' },
      { name: 'Naver News API · axios · jsdom · @mozilla/readability', context: '언론사 원문 수집 및 광고 제거 본문 파싱' },
      { name: 'ReportLab (PDF) · openpyxl (Excel)', context: 'NanumGothic 한글 PDF 및 엑셀 분석 리포트 출력' },
      { name: 'Docker Compose · Nginx · Render · PM2 · APScheduler', context: '컨테이너 멀티 서비스 배포, 상시 수집 프로세스 및 야간 배치' },
      { name: 'Git / GitHub · Gradle · Metro · ADB · react-native-dotenv', context: '모노레포·조직 저장소 형상관리 및 모바일 빌드·디버깅 자동화' },
    ],
  },
];

export const EXPERIENCES: TimelineEntry[] = [
  {
    period: '2026.05',
    title: '달서고등학교 전공체험 프로그램 | 멘토링',
    org: '대구가톨릭대학교 전공체험',
    badge: '멘토링',
    bullets: ['고등학생 대상 AI/빅데이터 기초 개념 설명 및 실습 보조 멘토링 진행'],
  },
  {
    period: '2026.01 ~ 2026.02',
    title: 'LG U+ 구미 일선대리점 | 시스템 개발 (아르바이트)',
    org: 'LG U+ 구미 일선대리점',
    badge: '시스템 개발',
    bullets: [
      '매장 운영·고객·재고 데이터 관리를 위한 LLM 기반 데이터베이스 시각화 및 통계 분석 프로그램을 자발적으로 설계·개발해 실무 조회 업무에 적용',
    ],
  },
  {
    period: '2025.07 ~ 2025.08',
    title: '오션라이트에이아이 | AI 파트 현장실습 (부팀장)',
    org: '오션라이트에이아이 (OceanLight AI)',
    badge: '현장실습',
    bullets: ['펫 헬스케어용 LLM 파인튜닝, 모바일 UI/UX 구현 가이드, 사내 데이터베이스 구축 및 관리'],
  },
  {
    period: '2024.12 ~ 2025.06',
    title: '피씨오브플레이어 | PC 조립·정비 및 납품 (아르바이트)',
    org: '피씨오브플레이어',
    badge: '전역 후 · 7개월',
    bullets: ['군 전역 후 PC·노트북 조립, 고장 정비, 납품 및 고객 기술 응대 업무 수행'],
  },
  {
    period: '2021.01 ~ 2022.03',
    title: '초이스컴 | PC 조립·정비 및 납품 (아르바이트)',
    org: '초이스컴',
    badge: '1년 3개월',
    bullets: ['PC·노트북 조립, 고장 수리, 부품 납품 및 고객 기술 응대 업무 수행'],
  },
];

export const AWARDS: TimelineEntry[] = [
  {
    period: '2026.09',
    title: '대구가톨릭대학교 실전 입사지원 챌린지 우수상',
    org: '대구가톨릭대학교',
    badge: '우수상',
    bullets: ['실전 입사지원 포트폴리오 및 직무 역량 평가 우수상'],
  },
  {
    period: '2026.06',
    title: '한국정보기술학회 우수논문상 동상',
    org: '한국정보기술학회 (KIIT 2026)',
    badge: '우수논문상 동상',
    bullets: ['논문명: 「언론 보도 편향성 및 자극성 분석을 위한 AI 기반 모바일 시스템의 설계 및 구현」'],
  },
  {
    period: '2025.12',
    title: 'DCU 캡스톤 디자인 엑스포 우수상',
    org: '대구가톨릭대학교',
    badge: '우수상 (팀장)',
    bullets: ['과제명: AI빅데이터 기반 사회 이슈 관점 시각화 플랫폼 개발'],
  },
  {
    period: '2025.12',
    title: '제8회 빅人어게인 학술제 우수상',
    org: '대구가톨릭대학교 AI빅데이터공학과',
    badge: '우수상',
    bullets: ['AI빅데이터공학과 제8회 빅人어게인 학술제 우수상'],
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    period: '2021.03 ~ 2027.02',
    title: '대구가톨릭대학교 AI빅데이터공학과 졸업예정',
    org: '학사 과정',
    bullets: ['소프트웨어공학 · 클라우드 컴퓨팅 · 기계학습 · 빅데이터 컴퓨팅 실무 이수'],
  },
  {
    period: '2018.03 ~ 2021.02',
    title: '대구동부고등학교 자연계 졸업',
    org: '고등학교',
    bullets: ['자연계열 졸업'],
  },
];
