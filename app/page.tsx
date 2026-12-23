import { Header } from "@/components/header";
import { Award, Demo, Diagram, Gallery, Hardware } from "@/components/gallery";
import { Icon } from "@/components/icon";
import { email, engineering, github, roles, tablet, watch, youtube } from "@/content/project";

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
        <h1 id="title">
          안전관리비, 현장에서
          <br />
          제대로 쓰였을까요?
        </h1>
        <p>
          저희 팀은 서류에 적힌 안전장비가 실제로 쓰였는지
          <br className="wide" /> 장치 기록과 점검 사진으로 확인하는 <strong>VitAlGuard</strong>를 만들었습니다.
        </p>
        <Demo />
      </div>
    </section>
  );
}

function Contents() {
  return (
    <div className="index">
      <div className="wrap">
        <div className="index-heading">
          <h2 id="work-heading">제가 맡은 일</h2>
          <p>
            VitAlGuard <span>2인 팀</span> 2026. 06 – 10
          </p>
        </div>
        <nav className="roles" aria-label="역할별 사례">
          {roles.map((role) => (
            <a key={role.id} className="role-link" href={"#" + role.id}>
              <strong>{role.name}</strong>
              <span className="brief">{role.summary}</span>
              <span className="jump">
                <Icon name="arrow-right" mod="down" />
              </span>
              <img src={`/img/roles/${role.art}.webp`} width="320" height="282" alt="" />
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-heading">
      <Contents />
      <div className="cases">
        <article id="db" aria-labelledby="db-title">
          <div className="wrap case">
            <div className="story">
              <h3 id="db-title">DB 설계</h3>
              <h4>담당 현장의 기록만 보이게 했습니다</h4>
              <p>
                장비가 쓰인 현장을 찾기 위해 계약과 장치, 점검 사진을 현장별로 묶었습니다. 화면마다 권한을 따로
                정하면 한 곳에서라도 빠뜨릴 수 있어, 데이터를 꺼낼 때 담당 현장을 먼저 확인하게 했습니다.
              </p>
              <p>
                검증용 현장 두 곳에 경보를 하나씩 넣고 계정을 바꿔 봤습니다.{" "}
                <strong>두 곳을 맡은 담당관은 2건, 각 관리자는 자기 현장의 1건</strong>만 볼 수 있었습니다.
                로그인 전에는 한 건도 보이지 않았습니다.
              </p>
              <p className="scope">
                <b>제 역할</b> 데이터 구조 설계, 접근 권한 설정과 검증
              </p>
              <div className="future">
                <strong>장비 이력 관리</strong>
                <p>
                  장비 번호별로 출하 검사, 설치 사진, 수리 내역을 연결하고 고객사와 정비 담당자의 조회 범위를
                  나눌 수 있습니다.
                </p>
              </div>
            </div>
            <Diagram />
          </div>
        </article>
        <article id="hardware" aria-labelledby="hardware-title">
          <div className="wrap case">
            <div className="story">
              <h3 id="hardware-title">현장 하드웨어</h3>
              <h4>배터리가 63%인데 왜 꺼졌을까요?</h4>
              <p>
                가스 감지기 GasPod가 꺼졌는데도 화면에는 잔량이 63%로 표시됐습니다. 현장에서 충전 시점을 놓칠 수
                있어 시제품을 직접 방전시켜 봤습니다.
              </p>
              <p>
                잔량 계산식은 3.0V를 방전 시점으로 삼았지만 시제품은 약 3.7V에서 멈췄습니다.{" "}
                <strong>3.7V에서 잔량이 0%로 표시되도록</strong> 고친 뒤 충전, 방전, 통신 두절 등 10가지 상황을
                재현해 확인했습니다.
              </p>
              <p>
                제세동기 상태를 알리는 AED-alert는 통신이 끊기는 상황에 대비했습니다. 장치가
                해제 신호를 받을 때까지 경광등과 부저가 마지막 경보를 유지하도록 했습니다.
              </p>
              <p className="scope">
                <b>제 역할</b> GasPod 제어 프로그램과 케이스 제작, AED-alert 알람 구현
              </p>
              <div className="future">
                <strong>장비 제어와 출하 검사</strong>
                <p>
                  출하 전에 전원과 통신 상태를 바꿔 가며 센서 표시와 경보를 시험하고, 이상이 생기는 조건을 찾아
                  제어 프로그램을 수정할 수 있습니다.
                </p>
              </div>
            </div>
            <Hardware />
          </div>
        </article>
        <article id="tablet" aria-labelledby="tablet-title">
          <div className="wrap case">
            <div className="story">
              <h3 id="tablet-title">담당관 태블릿 앱</h3>
              <h4>보낸 사진을 또 보내지 않도록</h4>
              <p>
                점검 사진을 보낸 직후 통신이 끊기면 서버에 사진이 도착했어도 담당관은 알 수 없습니다. 전송
                실패로 처리해 바로 다시 보내면 사진이 중복될 수 있습니다.
              </p>
              <p>
                저는 사진과 메모를 기기에 보관하고, 연결이 돌아오면 서버에 같은 기록이 있는지 먼저 확인하도록
                입력 절차를 설계했습니다.
              </p>
              <p>
                담당관은 전송 이력에서 <strong>완료·전송 중·실패·결과 불명</strong>을 구분하고, 등록되지 않은
                사진만 다시 보낼 수 있게 됐습니다.
              </p>
              <p className="scope">
                <b>제 역할</b> 요구사항 정의, 화면과 입력 흐름 설계, 실기기 검수
              </p>
              <div className="future">
                <strong>현장 점검 앱 기획·검수</strong>
                <p>
                  설치 기사가 장비 번호와 점검 사진을 한 번에 등록하도록 화면을 설계하고, 통신이 복구될 때
                  기록이 빠지거나 중복되는지 검수할 수 있습니다.
                </p>
              </div>
            </div>
            <Gallery label="담당관 태블릿 앱 화면" variant="tablet" items={tablet} />
          </div>
        </article>
        <article id="watch" aria-labelledby="watch-title">
          <div className="wrap case">
            <div className="story">
              <h3 id="watch-title">워치 ML</h3>
              <h4>작업 동작과 낙상을 구분하는 기준</h4>
              <p>
                작은 충격까지 학습용으로 기록하다 보니 평소 작업 동작도 낙상 경보 후보에 올랐습니다. 학습에
                필요한 기록은 남기되, 큰 충격이 감지됐을 때만 30초 동안 착용자가 움직이거나 경보를 취소하는지
                확인하도록 했습니다.
              </p>
              <p>
                팀이 7일간 수집한 워치 기록 1,431건에 변경 전후 기준을 적용했습니다. 갤럭시 워치가 작업 동작
                등을 낙상으로 잘못 판단한 횟수가{" "}
                <strong>시간당 11.32건에서 1.43건으로 약 87% 줄었습니다.</strong>
              </p>
              <p className="caveat">
                실제 낙상이 없었던 기간이라 이 비교로는 낙상을 놓치는 비율을 알 수 없습니다.
              </p>
              <p className="scope">
                <b>제 역할</b> 낙상 모델 학습·검증, 판정 모듈 제작
              </p>
              <div className="future">
                <strong>자동 선별 결과 검증</strong>
                <p>
                  수산물 선별 장비와 작업자의 판정을 비교해 정상품을 걸러낸 경우와 불량을 놓친 경우를 따로 셀 수
                  있습니다. 조명이나 크기에 따라 어떤 오류가 늘어나는지도 확인할 수 있습니다.
                </p>
              </div>
            </div>
            <div className="watch-media">
              <Gallery label="갤럭시 워치 서비스 화면" variant="watch" items={watch} />
              <p className="caption">갤럭시 워치 서비스 화면 · 앱 화면과 모듈 연동은 팀원이 맡았습니다.</p>
            </div>
          </div>
        </article>
      </div>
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
            안전관리비가 제대로 쓰였는지 확인하기 위해 저희 팀은 장부와 현장 기록을 대조하는 기능을 만들었습니다. 증빙이
            부족하면 ‘검토 필요’로 표시해 담당관이 직접 확인하도록 했습니다.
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
          <h2 id="about-title">자기소개</h2>
          <h3>
            맡은 일에 대한 애착이
            <br />제 책임감의 출발점입니다.
          </h3>
        </div>
        <div>
          <p>
            현장 장치와 소프트웨어를 만드는 김태곤입니다. 제가 만든 장비를 믿고 일할 사람을 생각하면 센서가 보낸
            값이 담당자의 화면에 어떻게 표시되는지까지 확인하게 됩니다.
          </p>
          <p>
            GasPod 시연을 준비할 때 장치와 관제 화면이 같은 가스 농도를 서로 다른 위험 단계로 표시했습니다.
            팀원과 양쪽의 기준값을 하나씩 대조해 예전 기준이 남은 곳을 찾아내고, 같은 상황에서 같은 경고가
            뜨도록 맞췄습니다.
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
          <a href="#project">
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
        <Project />
        <Work />
        <Engineering />
        <About />
      </main>
      <Contact />
    </>
  );
}
