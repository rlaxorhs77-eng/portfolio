import { CaseStory } from "@/components/case-story";
import { WorkShowcase } from "@/components/work-showcase";
import { Header } from "@/components/header";
import { Award, Demo, Diagram, Gallery, Hardware } from "@/components/gallery";
import { Icon } from "@/components/icon";
import { email, engineering, github, tablet, watch, youtube } from "@/content/project";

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
          안전관리비, 현장에서
          <br />
          제대로 쓰였을까요?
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
              title="담당 현장의 기록만 보이도록"
              scope="데이터 구조 설계와 현장별 접근 권한 검증"
              situation="여러 현장의 계약과 장비, 경보 기록을 한 시스템에 모았습니다."
              task="담당관은 여러 현장을, 현장 관리자는 자신이 맡은 곳만 볼 수 있어야 했습니다."
              action="어느 화면에서든 같은 기준을 적용하려고, 데이터베이스에서 기록을 읽을 때 담당 현장을 확인하게 했습니다."
              result={
                <>
                  두 현장에 경보를 하나씩 넣고 계정을 바꿔 봤습니다.{" "}
                  <strong>담당관에게는 2건, 각 관리자에게는 1건</strong>만 보였습니다. 로그인 전에는
                  0건이었습니다.
                </>
              }
              job="장비 이력 관리 시스템 개발 · 데이터 접근 권한 관리"
              contribution="장비 번호로 출하 검사표, 설치 사진, 수리 내역을 연결하겠습니다. 정비 담당자가 이전 고장과 교체 부품을 한 번에 찾을 수 있습니다."
            />
            <Diagram />
          </div>
        </article>
        <article id="hardware" aria-labelledby="hardware-title">
          <div className="wrap case">
            <CaseStory
              id="hardware"
              role="현장 하드웨어"
              title="배터리가 63%인데 왜 꺼졌을까요?"
              scope="GasPod 제어 프로그램과 케이스 제작, AED-alert 경보 구현"
              situation="가스 감지기 GasPod가 꺼진 뒤에도 화면에는 배터리 잔량이 63%로 표시됐습니다."
              task="작업자가 충전 시점을 놓치지 않도록 화면 표시를 실제 장치 상태와 맞춰야 했습니다."
              action="시제품을 직접 방전해 보니 예상했던 3.0V보다 높은 3.7V에서 멈췄습니다. 이 실측값을 기준으로 잔량 계산식을 고쳤습니다."
              result={
                <>
                  장치가 멈추는 <strong>3.7V에서 잔량이 0%</strong>로 표시되도록 맞췄습니다. 충전, 방전, 통신
                  두절 등 10가지 상황에서 동작을 확인했습니다.
                </>
              }
              job="센서 장치 제어 프로그램 개발 · 출하 전 기능 검사"
              contribution="전원과 통신이 불안정한 상황을 출하 검사표에 넣겠습니다. 센서값과 경보가 어긋나는 조건을 찾아 출하 전에 수정하고 재시험하겠습니다."
            />
            <Hardware />
          </div>
        </article>
        <article id="tablet" aria-labelledby="tablet-title">
          <div className="wrap case">
            <CaseStory
              id="tablet"
              role="담당관 태블릿 앱"
              title="보낸 사진을 또 보내지 않도록"
              scope="요구사항 정의, 화면과 입력 절차 설계, 실기기 검수"
              situation="점검 사진을 보낸 직후 통신이 끊기면 담당관은 사진이 서버에 도착했는지 알 수 없었습니다."
              task="사진을 잃어버리지 않으면서 같은 사진이 두 번 등록되는 일도 막아야 했습니다."
              action="응답이 없을 때는 사진을 기기에 보관하고, 통신이 복구되면 다시 보내기 전에 서버에 등록됐는지 확인하도록 설계했습니다."
              result={
                <>
                  전송 이력에서 <strong>완료·전송 중·실패·결과 불명</strong>을 구분해, 등록되지 않은 사진만 다시
                  보낼 수 있게 됐습니다.
                </>
              }
              job="현장 점검 앱 기획 · 사용자 화면 설계 · 기능 검수"
              contribution="설치 기사가 장비 번호와 점검 사진을 함께 등록하도록 화면을 설계하겠습니다. 통신이 끊겼다 복구돼도 기록이 빠지거나 중복되지 않는지 검수하겠습니다."
            />
            <Gallery label="담당관 태블릿 앱 화면" variant="tablet" items={tablet} />
          </div>
        </article>
        <article id="watch" aria-labelledby="watch-title">
          <div className="wrap case">
            <CaseStory
              id="watch"
              role="워치 ML"
              title="작업 동작과 낙상을 구분하는 기준"
              scope="낙상 모델 학습과 검증, 워치용 판정 모듈 제작"
              situation="워치가 작은 충격에도 반응해 일상적인 작업 동작까지 낙상으로 판단했습니다."
              task="학습에 필요한 기록은 보존하면서 불필요한 경보를 줄여야 했습니다."
              action="작은 충격도 기록하되, 큰 충격이 감지됐을 때만 30초 동안 착용자가 움직이거나 경보를 취소하는지 확인하도록 했습니다."
              result={
                <>
                  7일치 워치 기록 1,431건에 변경 전후 기준을 적용했습니다. 갤럭시 워치가 낙상으로 잘못 판단한
                  횟수가 시간당 <strong>11.32건에서 1.43건으로 약 87% 줄었습니다.</strong>
                </>
              }
              caveat="실제 낙상이 없었던 기간이라 낙상을 놓치는 비율은 확인할 수 없었습니다."
              job="자동 선별 장비의 판정 검증 · 오류 데이터 분석"
              contribution="수산물 선별 장비와 작업자의 판정을 비교해 정상품을 걸러낸 경우와 불량을 놓친 경우를 따로 집계하겠습니다. 오류가 잦은 조명과 크기 조건을 재시험에 반영하겠습니다."
            />
            <div className="watch-media">
              <Gallery label="갤럭시 워치 서비스 화면" variant="watch" items={watch} />
              <p className="caption">갤럭시 워치 서비스 화면 · 앱 화면과 모듈 연동은 팀원이 맡았습니다.</p>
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
      <div className="wrap about">
        <div>
          <p className="about-heading" id="about-title">
            자기소개
          </p>
          <h1>
            맡은 일에 대한 애착이
            <br />제 책임감의 출발점입니다.
          </h1>
        </div>
        <div>
          <p>
            현장 장치와 소프트웨어를 만드는 김태곤입니다. 제가 만든 장비를 믿고 일할 사람을 생각하면 센서가 보낸
            값이 담당자의 화면에 어떻게 표시되는지까지 확인하게 됩니다.
          </p>
          <p>
            가스 감지기 GasPod의 시연을 준비할 때 장치와 관제 화면이 같은 가스 농도를 서로 다른 위험 단계로
            표시했습니다. 팀원과 양쪽의 기준값을 하나씩 대조해 예전 기준이 남은 곳을 찾아내고, 같은 상황에서
            같은 경고가 뜨도록 맞췄습니다.
          </p>
          <p>
            제조 현장에서도 장비 한 대가 출하된 뒤 어디서 어떻게 쓰이는지 살피겠습니다. 문제가 생기면 원인을
            찾아 고치고 다음 담당자가 같은 조건에서 다시 시험할 수 있도록 기록을 남기겠습니다.
          </p>
        </div>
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
          <a href="#about">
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
        <About />
        <Project />
        <Work />
        <Engineering />
      </main>
      <Contact />
    </>
  );
}
