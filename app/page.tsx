import { PortfolioGuide } from "@/components/portfolio-guide";
import { CaseResults, CaseStory } from "@/components/case-story";
import { WorkShowcase } from "@/components/work-showcase";
import { Header } from "@/components/header";
import { Award, Demo, Diagram, Gallery, Hardware } from "@/components/gallery";
import { Icon } from "@/components/icon";
import { chatbot, email, engineering, github, tablet, watch, watchRole, youtube } from "@/content/project";

function Introduction() {
  return (
    <section id="intro" className="hello" aria-labelledby="headline">
      <p>IoT 풀스택·DB 및 보안 개발자 김태곤</p>
      <h1 id="headline">
        <span>필요한 곳이라면 어디든</span>
        <em>직접 발로 뛰는</em> 개발자가 되겠습니다.
      </h1>
      <a href="#work">
        제가 맡은 일 보기
        <Icon name="arrow-right" mod="down" />
      </a>
    </section>
  );
}

function Project() {
  return (
    <section id="project" aria-labelledby="title" className="hero">
      <img
        className="scene"
        src="/img/field.webp"
        alt="팀 시연 영상에서 안전모와 조끼를 착용한 작업자가 해 질 무렵 현장을 나서는 장면"
        fetchPriority="high"
      />
      <div className="wrap intro">
        <Award />
        <h2 id="title">
          안전관리비 사용처를
          <br />
          현장 기록으로 검증
        </h2>
        <p>
          저희 팀은 서류에 적힌 안전장비가 실제로 쓰였는지
          <br className="wide" /> 장치 기록과 점검 사진으로 확인하는 <strong>VitAlGuard</strong>를 만들었습니다.
        </p>
        <Demo />
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-heading">
      <WorkShowcase>
        <article id="db" aria-labelledby="db-title">
          <div className="wrap case">
            <CaseStory
              id="db"
              role="DB 설계"
              title="직급에 맞는 페이지만 볼 수 있도록 설계"
              scope="페이지 접근 권한과 현장별 조회 권한 설계·검증"
              situation="테스트 중 B 현장 안전 감독관 계정으로 로그인하자 A 현장의 기록까지 보였습니다."
              task="조달청 담당관은 여러 현장을, 현장 안전 감독관은 자신이 맡은 현장만 볼 수 있어야 했습니다."
              action="데이터베이스에서 기록을 읽을 때 계정의 역할과 담당 현장을 확인해, 권한이 있는 사람만 해당 기록을 볼 수 있도록 설계했습니다."
              result={
                <>
                  A 현장과 B 현장에 경보를 한 건씩 등록한 뒤 두 계정으로 차례로 로그인해 조회했습니다.
                  <CaseResults
                    label="계정별로 보인 경보"
                    rows={[
                      ["조달청 담당관", "A·B 현장 경보 총 2건"],
                      ["B 현장 안전 감독관", "B 현장 경보 1건"],
                    ]}
                  />
                  두 계정 모두 담당 현장의 경보만 볼 수 있어, 설계한 대로 조회 권한이 적용된 것을 확인했습니다.
                </>
              }
              job="장비 이력 관리 시스템 개발 · 데이터 접근 권한 관리"
              contribution="장비 번호로 출하 검사표, 설치 사진, 수리 내역을 연결하겠습니다. 정비 담당자가 이전 고장과 교체 부품을 한 번에 찾을 수 있습니다."
            />
            <Diagram />
          </div>
        </article>
        <article id="hardware" aria-labelledby="hardware-title">
          <Hardware
            gasStory={
              <CaseStory
                id="hardware"
                role="현장 하드웨어"
                title="전원이 꺼졌는데 잔량은 63%"
                scope="GasPod 제어 프로그램과 케이스 제작, 배터리 잔량 보정"
                situation="가스 감지기 GasPod가 꺼졌는데도 관제 화면에는 배터리가 63% 남았다고 표시됐습니다."
                task="작업자가 충전 시점을 놓치지 않도록 잔량 표시를 실제 작동 상태에 맞춰야 했습니다."
                action="시제품을 직접 방전시켜 전송이 멈춘 3.7V를 잔량 0%의 기준으로 잡았습니다. 충전 중에는 전압이 올라 잔량이 부풀려지고, 통신이 끊기면 이전 수치만 남아 두 경우 모두 잔량을 숨기도록 했습니다."
                result={
                  <>
                    <CaseResults
                      label="방전, 충전기 연결, 통신 두절 시 관제 화면 표시"
                      rows={[
                        ["방전 시점(3.7V)", "전원이 꺼졌을 때 잔량 63% → 0%"],
                        ["충전기 연결", "‘충전’으로 전환하고 잔량과 남은 사용 시간은 숨김"],
                        ["통신 두절 5분 초과", "상세 화면에 ‘수신 부족’, 잔량 칸에 ‘—’ 표시"],
                      ]}
                    />
                    실측 전압을 바탕으로 만든 전원 판정 자동 테스트 17건을 모두 통과했습니다.
                  </>
                }
                job="센서 장치 펌웨어 개발 · PLC 기반 자동화 설비 제어 개발 지원"
                contribution={
                  <>
                    <p>
                      현장의 소리를 먼저 듣고 아크릴 커팅기와 3D 프린팅 기술을 기반으로 현장에 최적화된 형태로
                      프로토타입을 만들어 개발 효율을 높이겠습니다.
                    </p>
                    <p>
                      또한 Arduino IDE를 활용해 센서의 입력부터 장치의 출력까지 직접 제어한 경험을 바탕으로,
                      PLC 기반 생산설비의 자동화 및 제어 프로그램 개발까지 업무 범위를 확장하겠습니다.
                    </p>
                  </>
                }
              />
            }
            aedStory={
              <CaseStory
                id="hardware"
                role="현장 하드웨어"
                title="워치 낙상 감지 시 제세동기 위치 안내"
                scope="제세동기 위치 알림 장치(AED-alert) 제작"
                situation="두 사람이 함께 일하다 한 명이 쓰러졌을 때, 동료가 제세동기 보관 장소를 모르면 골든 타임을 놓치게 됩니다."
                task="워치의 AI 모델이 낙상을 감지하면 주변 작업자가 제세동기 위치를 바로 알 수 있어야 합니다. 또한 관제 플랫폼에서 AED-alert의 상태를 현장 안전 감독관이 한눈에 확인할 수 있게끔 해야 합니다."
                action="현장 소음에 부저 소리가 묻히거나 설비가 시야를 가릴 수 있어, 제세동기가 있는 곳에서 경광등과 부저가 함께 작동하도록 제어 프로그램을 만들었습니다."
                result={
                  <CaseResults
                    label="제세동기 위치 알림 시제품 동작"
                    rows={[
                      ["알림 신호 수신", "빨간 경광등이 깜빡이고 부저 4개가 차례로 울림"],
                      ["현장 안전 담당관이 보고 있는 페이지", "AED-alert 상태 확인 가능"],
                    ]}
                  />
                }
              />
            }
          />
        </article>
        <article id="tablet" aria-labelledby="tablet-title">
          <div className="wrap case">
            <CaseStory
              id="tablet"
              role="담당관 태블릿 앱"
              title="순찰 중에도 경보 확인부터 점검 보고까지"
              scope="안전 담당관의 현장 점검·보고 절차 설계와 태블릿 앱 검수"
              situation="안전 담당관은 현장에 있을 때 PC에 뜨는 경보를 알아차릴 수 없습니다. 점검 사진도 사무실에 돌아와 PC에서 보고해야만 했습니다."
              task="안전 담당관이 현장 출동 중에도 경보 확인 및 작업자 보호구 착용 상태 보고가 가능하게 해야 합니다."
              action="경보 확인, 사진 보고, 일정표 확인 등 일괄적인 업무를 하나의 앱으로 수행할 수 있도록 설계했습니다. 특히 안전조끼나 안전모에 펜으로 표시를 하는 방식을 채택하여 보고 단계의 시간을 축소하였습니다."
              result={
                <>
                  태블릿으로 점검 사진을 보내자 사무실 관제 화면에도 담당관이 펜으로 표시한 부분이 그대로 보였습니다.
                  <CaseResults
                    label="태블릿에서 처리한 업무와 사무실에서 확인한 기록"
                    rows={[
                      ["경보 확인", "담당자와 확인 시각이 기록됨"],
                      ["노트 기능", "사진 촬영부터 사진 보고까지 이어지는 시간 감축"],
                    ]}
                  />
                </>
              }
              job="안드로이드 기반 앱 기획 · 사용자 화면 설계"
              contribution="사내 웹 플랫폼과 연동되는 안드로이드 앱을 개발하겠습니다. 전달자가 사진과 메모를 올리면 수신자가 웹에서 바로 확인하고, 수신자가 조치 결과를 등록하면 총괄 기획자가 한눈에 확인할 수 있는 앱을 목표로 하겠습니다."
            />
            <Gallery label="담당관 태블릿 앱 화면" variant="tablet" items={tablet} />
          </div>
        </article>
        <article id="watch" aria-labelledby="watch-title">
          <div className="wrap case">
            <CaseStory
              id="watch"
              role={watchRole}
              title="낙상 오탐 약 87% 감소"
              scope="낙상 AI 모델 학습 및 검증"
              situation="실제 낙상이 한 건도 없었던 7일 동안 갤럭시 워치는 시간당 평균 11건 넘게 낙상 의심 신호를 기록했습니다."
              task="모델 학습에 필요한 작은 충격은 계속 기록하면서, 일상 동작이 경보로 이어지는 경우를 줄여야 했습니다."
              action="충격이 감지되면 사용자의 활동을 2차적으로 감지하여 일상 동작과 낙상을 구분하는 규칙을 세웠습니다. 같은 워치 기록 1,431건에 변경 전후 기준을 적용해 갤럭시 워치의 낙상 오탐 횟수를 비교하고 낙상 기준을 변경했습니다."
              result={
                <div className="watch-comparison">
                  <CaseResults
                    label="갤럭시 워치의 시간당 낙상 오탐 후보"
                    rows={[
                      ["기존 기준 1.8G", "시간당 11.32건"],
                      ["변경 기준 2.8G", "시간당 1.43건"],
                    ]}
                  />
                  <strong className="watch-decrease">
                    약 <span>87%</span> 감소
                  </strong>
                </div>
              }
              job="자동 선별 장비의 판정 검증 · 오류 데이터 분석"
              contribution="수산물 선별 장비와 작업자의 판정을 대조해 정상품을 걸러낸 경우와 불량을 놓친 경우를 따로 집계하겠습니다. 같은 표본으로 기준 변경 전후를 비교하겠습니다."
            />
            <div className="watch-media">
              <Gallery label="갤럭시 워치 서비스 화면" variant="watch" items={watch} />
              <p className="caption">
                갤럭시 워치 앱 안의 모델 기계학습을 맡아서 했습니다.
                <br />
                서비스 화면과 모듈 연동은 팀원이 맡아서 했습니다.
              </p>
            </div>
          </div>
        </article>
        <article id="chatbot" aria-labelledby="chatbot-title">
          <div className="wrap case">
            <CaseStory
              id="chatbot"
              role="현장 챗봇"
              title="안전 규정의 예외 조건까지 확인하는 챗봇"
              scope="질문 유형 분류, 법령 검색과 챗봇 답변 화면 구현"
              situation="“실내 온도·습도 조절 의무를 한 문장으로 설명해 주세요.” 요약만 보면 예외 조건이 빠졌는지 확인하려고 규정집을 다시 찾아야 합니다."
              task="현장 관리자가 한 화면에서 답변과 근거 조문을 대조할 수 있어야 했습니다."
              action="AI가 조문을 다시 쓰면 표현이나 숫자가 달라질 수 있어 설명만 맡겼습니다. 원문은 서버에서 조문 번호나 키워드로 찾아 그대로 표시했습니다."
              result={
                <>
                  시연에서 챗봇 답변 바로 아래에 제560조 원문을 표시했습니다. 원문이 있는 경우와 없는 경우도
                  각각 시험했습니다.
                  <CaseResults
                    label="조문 번호별 검색 테스트"
                    rows={[
                      ["제560조 검색", "해당 조문 1건만 표시"],
                      ["미등록 조문 검색", "검색 결과 0건"],
                    ]}
                  />
                </>
              }
              job="현장 업무용 챗봇 개발 · 사내 문서 검색 시스템 구축"
              contribution="작업자가 장비 모델명과 오류 코드를 입력하면 점검 순서와 해당 매뉴얼 원문을 함께 보여주겠습니다. 근거를 찾지 못한 경우에는 담당자가 확인하도록 안내하겠습니다."
            />
            <div>
              <Gallery label="현장 챗봇 시연 화면" variant="chatbot" items={chatbot} />
              <p className="caption">VitAlGuard 현장 어시스턴트 · 프로젝트 시연 당시 화면</p>
            </div>
          </div>
        </article>
      </WorkShowcase>
    </section>
  );
}

function Engineering() {
  return (
    <section id="engineering" aria-labelledby="tech-title">
      <div className="wrap technical">
        <div>
          <h2 id="tech-title">개발 기록</h2>
          <p>
            안전관리비가 제대로 쓰였는지 확인하기 위해 저희 팀은 장부와 현장 기록을 대조하는 기능을
            만들었습니다. 증빙이 부족하면 ‘검토 필요’로 표시해 담당관이 직접 확인하도록 했습니다.
          </p>
          <p>
            팀원은 관제 화면과 기본 서버를 만들었습니다. 저는 현장별 접근 권한과 판정 기준을 설계하고 새
            데이터베이스와의 연동을 시험했습니다.
          </p>
          <div className="references">
            <a href="/examples/erd.mmd.txt" className="link" target="_blank" rel="noreferrer">
              ERD 원문
              <Icon name="arrow-up-right" />
            </a>
            <a href="/examples/field-access.sql.txt" className="link" target="_blank" rel="noreferrer">
              권한 조회 SQL 예제
              <Icon name="arrow-up-right" />
            </a>
          </div>
          <p className="small">팀 소스 코드는 비공개입니다. 예제는 가상 데이터로 설계 원리를 재현합니다.</p>
        </div>
        <div className="tech-list">
          {engineering.map((item) => (
            <details key={item.title}>
              <summary>
                {item.title}
                <Icon name="chevron-down" />
              </summary>
              <div>
                <strong>{item.stack}</strong>
                <p>{item.text}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="wrap profile">
        <h2 id="about-title">자기소개</h2>
        <dl>
          <div>
            <dt>이름</dt>
            <dd>김태곤</dd>
          </div>
          <div>
            <dt>나이</dt>
            <dd>만 27세</dd>
          </div>
          <div>
            <dt>학력</dt>
            <dd>
              전남대학교 경제학부 졸업 <span>철학과 부전공</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact">
      <div className="wrap footer-row">
        <div>
          <h2>김태곤</h2>
          <a className="address" href={"mailto:" + email}>
            {email}
            <Icon name="arrow-up-right" />
          </a>
        </div>
        <div className="foot-links">
          <a href={github} target="_blank" rel="noreferrer">
            <Icon name="brand-github" />
            GitHub
          </a>
          <a href={youtube} target="_blank" rel="noreferrer">
            팀 시연 영상
            <Icon name="arrow-up-right" />
          </a>
          <a href="#intro">
            맨 위로
            <Icon name="arrow-right" mod="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <a href="#work" className="skip">
        담당 업무 바로 가기
      </a>
      <Header />
      <main>
        <Introduction />
        <Project />
        <Work />
        <Engineering />
        <About />
      </main>
      <Contact />
      <PortfolioGuide />
    </>
  );
}
