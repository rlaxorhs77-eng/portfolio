import { CaseStory } from "@/components/case-story";
import { WorkShowcase } from "@/components/work-showcase";
import { Header } from "@/components/header";
import { Award, Demo, Diagram, Gallery, Hardware } from "@/components/gallery";
import { Icon } from "@/components/icon";
import { chatbot, email, engineering, github, tablet, watch, youtube } from "@/content/project";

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
              title="직급에 맞는 페이지만 볼 수 있도록 설계"
              scope="페이지 접근 권한과 현장별 조회 권한 설계·검증"
              situation="테스트 중 B 현장 안전 감독관 계정으로 로그인하자 A 현장의 기록까지 보였습니다."
              task="조달청 담당관은 여러 현장을, 현장 안전 감독관은 자신이 맡은 현장만 볼 수 있어야 했습니다."
              action="데이터베이스에서 기록을 읽을 때 계정의 역할과 담당 현장을 확인해, 권한이 있는 사람만 해당 기록을 볼 수 있도록 설계했습니다."
              result={
                <>
                  A 현장과 B 현장에 경보를 한 건씩 등록한 뒤 두 계정으로 차례로 로그인해 조회했습니다.
                  <ul className="access-results" aria-label="계정별로 보인 경보">
                    <li>
                      <span>조달청 담당관</span>
                      <strong>A·B 현장 경보 총 2건</strong>
                    </li>
                    <li>
                      <span>B 현장 안전 감독관</span>
                      <strong>B 현장 경보 1건</strong>
                    </li>
                  </ul>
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
        <article id="chatbot" aria-labelledby="chatbot-title">
          <div className="wrap case">
            <CaseStory
              id="chatbot"
              role="현장 챗봇"
              title="답변과 근거를 한 화면에서"
              scope="질문 분류, 법령 검색과 챗봇 답변 화면 구현"
              situation="현장 관리자가 안전 규정을 물었을 때 요약만으로는 어느 조항에 근거한 답인지 확인하기 어려웠습니다."
              task="관리자가 답변을 읽으면서 바로 해당 조문과 대조할 수 있어야 했습니다."
              action="AI가 요약하는 과정에서 중요한 조건이 빠질 수 있어, 서버가 찾은 조문 원문을 AI의 설명과 구분해 표시했습니다."
              result={
                <>
                  실내 온도와 습도 조절에 관한 질문에 <strong>설명과 근거 조문을 한 화면에</strong>{" "}
                  표시했습니다. 질문 분류 시험에서는 대표 질문 28개가 모두 예상한 유형으로 분류됐습니다.
                </>
              }
              job="현장 업무용 챗봇 개발 · 사내 문서 검색 시스템 구축"
              contribution="작업자가 장비 모델명과 증상을 입력하면 해당 모델의 점검 절차와 매뉴얼 원문을 함께 찾아주는 챗봇을 만들겠습니다."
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
        <h1 id="about-title">자기소개</h1>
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
        <p className="profile-role">IoT 풀스택·DB 및 보안 개발자</p>
        <p className="profile-goal">
          <strong>포부</strong>
          <span>필요한 곳이라면 어디든 직접 발로 뛰는 개발자가 되겠습니다.</span>
        </p>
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
