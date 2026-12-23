# 김태곤 포트폴리오

공공조달데이터·AI 활용 창업경진대회 아이디어 기획 부문 대상 수상작 VitAlGuard를 소개합니다. 현장별 기록 조회, 장치 제작, 태블릿 앱 검수, 워치 학습용 미니앱과 AI 모델 3종, 현장 챗봇의 정보 보호의 다섯 사례와 제조 현장에서 맡을 수 있는 업무를 담았습니다.

첫 화면에서 스크롤하면 중앙의 직무와 포부가 왼쪽으로 이동하며 현장 사진과 프로젝트 소개가 펼쳐집니다. 마지막에는 이름·나이·학력·수료 내역과 시상식 사진을 배치했습니다. 수상작 소개 다음에 나오는 다섯 업무는 스크롤, 업무 선택 버튼, 좌우 방향키와 터치 스와이프로 전환할 수 있습니다. 그 아래 업무별 사례 영역(`#cases`)에서는 독자를 중심으로 다섯 권의 책을 펼칩니다.

- 책 표지는 좌우 버튼, 드래그, 스와이프와 트랙패드 가로 스크롤로 넘깁니다.
- 표지 또는 ‘사례 보기’를 선택하면 현재 위치에서 상세 창이 열립니다. 사진을 클릭한 뒤 휠이나 두 손가락으로 확대할 수 있습니다.
- 하드웨어 사례의 ‘단면도 보러가기’는 기기별 부품 안내를 엽니다. `#gas-cutaway`와 `#aed-cutaway`로도 바로 열 수 있습니다. 작은 화면에서는 번호나 화살표로 부품을 고릅니다.
- 오른쪽 아래 마스코트의 말풍선 버튼을 누르면 공개된 포트폴리오에 관해 질문하고 관련 사례를 볼 수 있습니다. `content/guide.ts`에서 검색어와 답변을 관리합니다. 질문은 현재 페이지의 메모리에서만 처리하며 외부 AI 서비스나 저장소로 전송하지 않습니다. 현장 챗봇 개발 사례에 나오는 HyperCLOVA X는 팀 프로젝트에 사용했습니다.
- 상세 창은 닫기 버튼, 바깥 영역 클릭, Esc로 닫습니다. 동작 줄이기를 선택한 기기에서는 전환 애니메이션 없이 내용을 확인할 수 있습니다.

## 실행

Node.js 22 및 pnpm 11.1.2를 사용합니다.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## 확인과 배포

```sh
pnpm typecheck
pnpm check
pnpm build
node scripts/secure-export.mjs
pnpm start
```

Amplify가 `amplify.yml`을 따라 정적 결과물 `out/`을 배포합니다. 이전 버전은 `archive/portfolio-2026-12-23` 브랜치의 `04bedf3` 커밋에 보관했습니다.

- 첫 화면은 `components/cover.tsx`와 `app/cover.css`에서 관리합니다. F 키로 전체 화면을 전환할 수 있습니다.
- 문장과 자료는 `app/page.tsx` 및 `content/project.ts`에서 수정합니다.
- 단면도 원본 비율은 1:1입니다. 렌더링 구도가 바뀌면 `content/cutaways.ts`에서 부품 좌표를 이미지 왼쪽 위 기준 백분율로 갱신합니다. `side`와 `level`은 큰 화면에서 말풍선을 배치할 방향과 높이입니다.
- `public/examples/erd.mmd.txt`에는 옵시디언의 신규 스키마 중 계정·현장 배정·현장·경보의 관련 필드만 담았습니다. Archify로 검증한 조회 순서는 `scripts/field-access.architecture.json`에 있습니다. 관계가 바뀌면 두 파일과 `scripts/render-erd.mjs`를 맞춘 뒤 `pnpm diagram`을 실행합니다.
- `public/examples/field-access.sql.txt`는 가상 데이터로 배정과 경보 조회를 설명하는 독립 예제입니다. 로컬에서 `sqlite3 :memory: < public/examples/field-access.sql.txt`로 실행할 수 있습니다.
- 새 글자 추가 시 fonttools와 brotli를 설치한 환경에서 `python3 scripts/subset-font.py <PretendardVariable.woff2 경로>`로 폰트를 갱신합니다. 미포함 글자는 기기 기본 글꼴로 표시됩니다.
- 공개 자료와 라이선스는 [자료 출처](./THIRD_PARTY_ASSETS.md)에 정리했습니다. 팀 저장소와 개별 현장의 운영 자료는 포함하지 않습니다.
