# Markdown 콘텐츠 관리

앞으로 편집하는 콘텐츠 원본은 이 디렉터리의 `.md` 파일이다. 별도 DB나 JSON 데이터 파일을 직접 관리할 필요가 없다. 메타데이터는 파일 상단 YAML frontmatter, 본문은 Markdown으로 작성한다.

홈·대회·리그·공지·연혁·교육기관 페이지는 이 디렉터리에서 데이터를 읽어 빌드할 때 정적 HTML을 생성한다. 방문 시 DB·Notion 조회는 없다. UI 번역과 코드로 작성된 협회 소개·위원회 등의 기존 콘텐츠는 `src/`에 있다.

```text
content/
  events/
    2027/robocup-korea-open-2027/
      index.md                 # 공통 일정·등록 기간
      ko.md                    # 한국어 제목·장소·노출 설정·본문
      en.md                    # 영어 상세
  leagues/
    robocup-soccer/
      index.md                 # 상위 리그 이름·정렬 순서
      humanoid/
        ko.md                  # 종목 설명·이미지 URL·규정 링크
        en.md
  notices/
    2026/
      2026-11-01-40bb8588.ko.md # 날짜 + 기존 ID 일부 + 언어
  learning-centers/
    01-광진-lc.md              # 기관 정보
  resources/
    tdp-2026/
      index.md
      soccer.ko.md
      soccer.en.md
  legacy/                      # 기존 비활성·레거시 종목, 공개 대상 아님

public/content-attachments/     # 실제 Notion 업로드였던 파일 10개만 보존
src/lib/content/               # 빌드할 때 Markdown을 읽는 로더
```

## 무엇을 수정하는가

| 변경 사항 | 수정할 파일·필드 |
| --- | --- |
| 대회 일정·등록 기간 | 해당 대회의 `index.md` |
| 대회 제목·장소·주소·포스터 | 해당 대회의 `ko.md` 또는 `en.md` |
| 홈·대회 목록 표시 | `showInMain`, `showInEvents` |
| 공지 내용·발행 상태 | `notices/`의 해당 `.md`, `status` |
| 리그 설명·이미지·규정 링크 | 해당 종목의 `ko.md` 또는 `en.md` |
| 리그 그룹 이름·정렬 | 상위 리그의 `index.md` |
| 교육기관 | `learning-centers/`의 해당 `.md` |
| TDP 양식 | `resources/tdp-2026/` |

예를 들어 대회 공통 정보는 다음처럼 관리한다.

```yaml
---
kind: event
id: robocup-korea-open-2027
year: "2027"
dateStart: "2027-02-01T00:00:00.000Z"
dateEnd: "2027-02-03T00:00:00.000Z"
registrationStart: null
registrationEnd: null
---
```

위 날짜는 문법 설명용 예시다. 실제 일정은 각 콘텐츠 파일을 기준으로 한다. 기존 DB의 날짜는 UTC 기준 ISO 문자열로 보존했다. `Z`는 UTC이므로 한국 시각을 입력할 때는 `2027-02-01T09:00:00+09:00`처럼 시간대를 명시해도 된다. 공지의 `date`는 `"2026-11-01"` 같은 날짜 문자열이다.

## 본문과 관계

- `kind`, `id`는 레코드 종류와 고유 ID다. 그룹 연결은 `event`·`league`로 표현한다.
- `locale`은 `ko`·`en`이다. 언어별 파일이 없는 경우는 임의로 번역해 채우지 않았다.
- 제목·목록·인용·표·체크리스트·링크·이미지는 Markdown으로 작성한다. 표는 GFM 문법을 사용한다.
- Notion에서 쓰던 밑줄·색상은 `<u>`, `<span data-color="...">`로 보존했다.
- 콜아웃은 `:::callout {"color":"gray_background","icon":...}`, 다단은 `:::columns`와 중첩된 `::::column` 지시문으로 보존했다. 여는 지시문과 같은 개수의 콜론으로 닫는다. 서버 Markdown 렌더러가 이 제한된 확장 문법을 지원한다. 임의의 React·MDX 코드는 사용하지 않는다.
- `content:resources/tdp-2026/soccer.ko.md` 같은 링크는 콘텐츠 파일 간 참조다. 서버 렌더러가 해당 파일의 공개 URL로 변환한다.

`bodyRef`가 있으면 지정한 `.md`의 본문을 공유한다. 경로는 `content/` 기준이다.

```yaml
bodyRef: notices/2026/2026-09-19-3e1b8588.ko.md
```

공유 본문은 참조 대상에서 수정한다. 별도 본문이 필요하면 `bodyRef`를 제거하고 파일에 본문을 작성한다. `bodyRef`와 본문을 동시에 작성하면 검증에서 실패한다. 현재 2027 대회 안내 한국어·영어가 각각 공지 본문을 공유한다.

## 이미지·외부 링크

사이트 이미지는 `public/images/`에 저장하고 아래처럼 주소를 작성한다.

```md
![](/images/leagues/robocup-soccer/humanoid.webp)
```

포스터와 리그 이미지의 frontmatter도 같은 로컬 경로를 사용한다. `/content-attachments/`에는 기존 공개 TDP 이미지와 일정표 PDF가 있다. 신청 폼과 외부 규정 파일은 기존 링크를 사용한다. 홈 배경 영상은 기존 R2 HLS 스트림을 사용하고, 미리보기와 대체 이미지는 정적 파일로 제공한다.

## 발행과 기존 URL

- 공지는 `status: Published`만 공개 대상이다. `Draft`, `Deleted`는 보관한다.
- `legacy/`는 `published: false`를 유지한다.
- 대회 목록과 홈 노출은 각각 `showInEvents`, `showInMain`으로 관리한다. 연혁용 기록도 삭제하지 않는다.
- `legacyPaths`는 기존 웹 주소다. 파일 이름을 바꾸더라도 유지해야 한다. 기존 경로와 ID 별칭을 정적 생성하며 canonical URL은 기본 경로를 가리킨다. 새 콘텐츠는 Notion ID 없이 `id`를 주소로 사용한다.
- `notionId`, `sourceRecordId`는 이관 대조용이다. 새 콘텐츠에는 필요하지 않다. 기존 파일에서는 이관 검증이 끝날 때까지 유지한다.

## 확인 명령

```sh
npm run content:check
npm run test:content
npm run build
```

필수값, 중복 ID·기존 URL, 언어, 대회·리그 연결, 날짜 순서, 본문 참조 누락·순환, 콘텐츠 링크, 로컬 첨부파일 경로, 만료되는 Notion 파일 URL 잔존, 확장 지시문 짝을 검사한다. 외부 링크의 현재 응답은 확인하지 않는다.

## 배포와 반영

GitHub에서 Markdown을 수정하면 다음 빌드에서 반영된다. `npm run build`가 콘텐츠를 검증하고 `out/`에 정적 파일을 생성한다. Vercel은 이 폴더를 그대로 제공하므로 방문 시 Notion·DB·Google Drive API 요청이 없다. 읽는 사람이 외부 Drive 파일이나 신청 링크를 누르면 해당 서비스로 이동한다.

공지의 새 글 표시와 대회 상태는 방문자의 브라우저에서 현재 날짜로 계산한다. 한국어 기본 주소와 `/en`, 기존 공개 상세 주소를 유지한다.

`out/`을 확장자 없는 URL을 지원하는 정적 서버로 제공한 뒤 `npm run test:routes -- http://localhost:3100`으로 기존 주소와 비공개 공지의 404를 검증할 수 있다.
