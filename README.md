# 김태곤 포트폴리오

공공조달데이터·AI 활용 창업경진대회 아이디어 기획 부문 대상 수상작 VitAlGuard를 소개합니다. 현장별 기록 조회, 장치 제작, 태블릿 앱 검수, 워치 낙상 판정의 네 사례와 제조 현장에서 맡을 수 있는 업무를 담았습니다.

역할 소개는 스크롤, 하단의 업무 선택 버튼, 좌우 방향키와 터치 스와이프로 전환됩니다. ‘사례 보기’는 해당 업무의 상황·과제·행동·결과와 직무, 기여 방안으로 이동합니다. 기기의 동작 줄이기가 켜져 있으면 애니메이션이 멈추고 버튼으로 전환할 수 있습니다.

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

Amplify가 `amplify.yml`을 따라 정적 결과물 `out/`을 배포합니다. 이전 버전의 Git 커밋은 `04bedf3`입니다.

- 문장과 자료는 `app/page.tsx` 및 `content/project.ts`에서 수정합니다.
- `public/examples/erd.mmd.txt`에는 옵시디언의 전체 골격만 담았습니다. 관계가 바뀌면 `scripts/render-erd.mjs`의 한글 이름과 배치를 맞춘 뒤 `pnpm diagram`을 실행합니다.
- `public/examples/field-access.sql.txt`는 가상 데이터로 배정과 경보 조회를 설명하는 독립 예제입니다. 로컬에서 `sqlite3 :memory: < public/examples/field-access.sql.txt`로 실행할 수 있습니다.
- 새 글자 추가 시 fonttools와 brotli를 설치한 환경에서 `python3 scripts/subset-font.py <PretendardVariable.woff2 경로>`로 폰트를 갱신합니다. 미포함 글자는 기기 기본 글꼴로 표시됩니다.
- 공개 자료와 라이선스는 [자료 출처](./THIRD_PARTY_ASSETS.md)에 정리했습니다. 팀 저장소와 개별 현장의 운영 자료는 포함하지 않습니다.
