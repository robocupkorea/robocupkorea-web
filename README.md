# RoboCup Korea Web

대회·리그·공지·교육기관 콘텐츠를 GitHub의 Markdown으로 관리한다. Next.js가 빌드 시 HTML을 생성하고 Cloudflare Pages는 `out/` 파일을 제공한다. 운영 사이트에 DB, Notion, Google Drive API, middleware, 서버 함수가 필요하지 않다.

- 편집 원본: [content/](content/README.md)
- 사이트 이미지: `public/images/`
- 기존 공개 첨부파일: `public/content-attachments/`
- Google Forms와 Drive 규정 파일은 기존 외부 링크로 연결한다.

```sh
npm ci
npm run dev
npm run content:check
npm run test:content
npm run build
```

개발 모드에서 한국어는 `/ko`, 영어는 `/en`에서 렌더링한다. 배포용 빌드는 한국어를 루트로 옮겨 기존 주소와 `/en`을 유지한다. 기존 주소를 포함한 로컬 확인은 `out/`을 확장자 없는 URL을 지원하는 정적 서버로 열어 진행한다.

Cloudflare Pages의 빌드 명령은 `npm run build`, 출력 디렉터리는 `out`이다. Vercel 설정은 `vercel.json`에 있다. 콘텐츠는 GitHub에서 변경 후 재빌드·배포되면 반영된다. 선택 사항인 브라우저 분석은 `NEXT_PUBLIC_POSTHOG_KEY`가 설정된 경우에만 초기화한다.
