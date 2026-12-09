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

## 이미지 원본과 웹용 파일

원본은 기존 R2와 그 로컬 동기화 폴더에 보관한다. 이미지 추가·교체 시 로컬에 `cwebp`를 설치하고 다음처럼 최적화한다.

```sh
npm run media:optimize -- "/Users/jiuuoo/Desktop/Cloudflare R2/robocupkorea-media" images/landing/fallback.png
```

이 명령은 원본을 읽고 `public/images/landing/fallback.webp`를 생성한다. Markdown은 `/images/landing/fallback.webp`를 참조한다. 생성된 WebP는 정적 파일로 제공한다. 홈 배경 영상만 기존 R2 HLS 스트림을 사용한다. SNS 공유용 JPG는 호환성을 위해 별도로 보관한다.

## Cloudflare Pages에서 Drive 콘텐츠 발행

1. 기존 `content/` 구조를 Drive의 웹사이트 콘텐츠 전용 폴더로 올린다. 파일은 Google Docs로 변환하지 않고 `.md`를 유지한다.
2. Google Cloud에서 Drive API를 켜고 전용 서비스 계정을 만든다. 해당 계정 이메일에 콘텐츠 폴더만 **뷰어**로 공유한다.
3. Pages Git 프로젝트에 `DRIVE_CONTENT_FOLDER_ID`, `DRIVE_SERVICE_ACCOUNT_JSON`을 빌드 환경 변수로 등록한다. JSON 키는 저장소에 올리지 않는다.
4. 빌드 명령은 `npm run build:pages`, 출력 디렉터리는 `out`으로 지정한다. 발행 시 새 빌드를 실행한다.

Drive 콘텐츠는 빌드 동안 임시 디렉터리에 다운로드된다. 다운로드나 콘텐츠 검증이 실패하면 빌드를 중단한다. 로컬 `npm run build`는 Git의 기존 Markdown으로 확인할 수 있다.
