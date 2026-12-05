# Brown (`drimdrim2002.github.io`)

조합최적화 엔지니어 Brown의 개인 홈페이지 및 공개 글 아카이브 (한국어 메인 + `/en` 영문 1페이지 요약 · Astro + TypeScript + KaTeX).

## 페이지 구성

- `/` **홈**: 1인칭 자기소개, 전 과정 역량, 최근 글 피드
- `/about` **소개**: 배경, 주요 도구 및 연락처
- `/writing` · `/writing/[slug]` **글**: Markdown + KaTeX 수식 지원 공개 글 아카이브
- `/en` **English Summary**: 해외 공유용 1페이지 영문 요약

## 로컬 실행

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + 정적 빌드 (dist/)
npm run preview   # 빌드 결과 미리보기
```

## 새 공개 글 추가

`src/content/writing/` 폴더에 `.md` 파일을 추가하고 `main`에 push하면 `.github/workflows/deploy.yml`이 GitHub Pages로 자동 배포합니다.

```markdown
---
title: "글 제목"
subtitle: "부제목 (선택)"
date: 2026-12-06
tags: ["차량배차", "ALNS"]
summary: "목록에 표시될 1~2줄 요약"
readingMinutes: 5
---

본문 작성... 인라인 수식 $s_i \le b_i$ 및 블록 수식 `$$ ... $$` 지원.
```
