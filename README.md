# 김태곤 포트폴리오

2인 팀 VitAlGuard에서 맡은 DB 설계, 현장 하드웨어, 담당관 태블릿 요구정의·검수, 워치 ML 작업을 소개하는 한국어 포트폴리오입니다.

사이트: https://kimtaegon.kr · [크레딧 · 출처](https://kimtaegon.kr/credits/)

Next.js 16 App Router · React 19 · TypeScript strict · Tailwind CSS v4.

## 로컬 실행

Node 22와 pnpm 11.1.2를 사용합니다.

```sh
corepack enable
corepack prepare pnpm@11.1.2 --activate
pnpm install
pnpm dev
```

```sh
pnpm typecheck
pnpm build
pnpm start
```

`pnpm start`는 빌드된 `out/`을 로컬에서 확인하는 정적 서버입니다. 첫 설치로 생성된 `pnpm-lock.yaml`을 커밋한 뒤 Amplify에 연결합니다. `amplify.yml`이 잠금 파일 기준 설치 → 빌드 → `out/` 배포를 수행합니다.

문구·이미지·캡션은 `content/*.ts`에서 수정합니다. `content/site.ts`의 `SITE_URL`은 `https://kimtaegon.kr`입니다. 조직 저장소 공개 후 `ORG_REPO_PUBLIC`을 켜면 산출물·Release 링크가 함께 표시됩니다. 내부 기록은 Git에서 제외됩니다.

## 김태곤의 작업실(포트폴리오 개요)

소개 다음에 있는 작업실에서 캐릭터를 고르고 방에 들어갈 수 있습니다. W(↗)·A(↖)·S(↙)·D(↘)로 바닥 모서리를 따라 걷고, 물건 가까이에 작은 안내가 뜨면 F를 누릅니다. 휴대폰에서는 스틱으로 걷습니다. 마우스 휠로 방을 확대·축소할 수 있습니다. 소파에서 TV를 보면 재생 중이던 장면부터 이어지고, 선반의 액자에서는 GasPod와 AED-alert 실물 사진을 넘길 수 있습니다. 왼쪽 앞 침대에서는 F로 이불 안에 눕고 다시 일어날 수 있습니다. 오른쪽 벽 노트북의 액정에서 이전·넘기기·처음으로를 눌러 작업 기록을 읽습니다. 노트북은 오른쪽 벽 중앙에 있고 계절 스위치는 TV 벽 끝에 있습니다. 탁자와 소파 사이를 지나 양쪽 팔걸이에서 앉을 수 있습니다. 벽시계는 기기의 현지 시각을 3분마다 반영합니다.

래서판다의 작업실 안내는 기획 노트, 기술 스택 액자2, 대상 트로피, 장치 사진 액자, 개발 기록 노트북, 시연 영상 TV 순서로 진행됩니다.

모델은 Fusion에서 설계하고 Blender에서 재질과 동작을 작업했습니다. Unreal에서 검증한 모델을 웹에서는 Three.js로 표시합니다. 3D 모델과 영상은 방문자가 방에 들어갈 때 불러옵니다.

## 콘텐츠 권리

이미지·영상·로고는 팀 VitAlGuard의 자산이며, 팀원 포트폴리오 사용 범위로 게시합니다. 원본의 공개·재배포 범위는 조직 저장소 포트폴리오 폴더의 공개 전환 결정과 연동합니다. 글은 김태곤의 저작물입니다.

코드 라이선스는 김태곤의 결정 대기 중입니다. 자체 코드와 글은 **별도 고지 전까지 All rights reserved**입니다. 외부 의존성에는 각 원 라이선스가 적용됩니다. [에셋 출처 대장](THIRD_PARTY_ASSETS.md)에 파일별 출처·변환·권리 조건을 기록합니다.
