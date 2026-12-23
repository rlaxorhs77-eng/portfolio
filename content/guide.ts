import { email, engineering, github, roles, training, watchRole, youtube } from "./project";
import { cutaways } from "./cutaways";

const areas = {
  db: /데이터베이스|데이타베이스|db|postgres|sql|erd|보안|권한|조회범위|접근제어|rls|스키마|테이블/,
  gas: /가스|gaspod|센서|배터리|잔량|63%|37v|esp32|산소|온습도|아크릴|3d프린팅|프로토타입|납땜|전압|충전|펌웨어|mq7|mq136|sen0322|bme280|일산화탄소|황화수소|음소거|arduino|아두이노|plc|피엘씨|생산설비|자동화설비/,
  aed: /aed|제세동|심장충격기|경광등|라즈베리|raspberry|위치알림|위치안내|수동경보|슬라이드스위치/,
  tablet:
    /태블릿|테블릿|태블렛|타블렛|tablet|안드로이드|android|웹플랫폼|웹연동앱|순찰|점검보고|점검사진|사진전송|사진을보|사진촬영|사진에|결과불명|중복|재전송|전송이력|등록여부|스타일러스|펜입력|필기|오프라인|compose/,
  watch: /워치|와치|watch|미니앱|동작수집|학습데이터|망치질|회복판별|충격판별|작업동작|모델3종|세모델|세가지모델|낙상|오탐|오경보|넘어|87%|머신러닝|기계학습|인공지능모델|ml|onnx|웨어러블|28g|충격/,
  chatbot:
    /챗봇|챗보|챗지피티|챗도우미|채팅봇|챗팅|챗bot|chat|클로바|clova|법령|조문|규정|질문분류|질문유형|제560조|마스코트|하네스|에이전트|llm|사내보안|작업배치|가명|생체정보|ai검색|구매자정보|고객정보/,
};
export type Topic = keyof typeof areas;
export type GuideReply = {
  message: string;
  topic?: Topic;
  link?: { label: string; url: string };
  prompts?: string[];
};

const chargingResult = "충전기를 연결해 전압이 3.70V에서 4.03V로 오르자 관제 화면에 ‘충전’이 표시됐습니다. 충전 중에는 잔량과 남은 사용 시간을 숨겼습니다.";
const signalLossResult = "최근 5분간 GasPod에서 전압을 받지 못하면 상세 화면에 ‘수신 부족’이 뜨고, 잔량 칸에는 ‘—’가 표시됩니다. 마지막 수치를 현재 잔량으로 오해하지 않도록 했습니다.";
const aedPurpose = "워치가 낙상을 감지하면 AED-alert가 빛과 소리로 주변 작업자에게 제세동기 위치를 알립니다.";
const pages: Record<Topic, { id: string; label: string; text: string; work?: string; questions: string[] }> = {
  db: {
    id: "db",
    label: "DB 설계",
    text: "B 현장 계정에 A 현장 기록이 보이는 문제를 확인했습니다. 김태곤 님은 데이터베이스에서 계정의 역할과 배정 현장을 확인하도록 설계했습니다. 두 현장에 경보를 하나씩 넣자 조달청 담당관은 2건, B 현장 안전 감독관은 1건만 볼 수 있었습니다.",
    work: "장비 번호를 기준으로 출하 검사표, 설치 사진, 수리 이력을 연결하고 고객사와 정비 담당자가 볼 수 있는 범위를 나누는 업무입니다.",
    questions: ["권한은 어떻게 검증했나요?", "DB 기술은 뭘 썼나요?"],
  },
  gas: {
    id: "hardware",
    label: "GasPod",
    text: "GasPod는 산소, 일산화탄소, 황화수소와 온습도를 측정하는 시제품입니다. 김태곤 님은 제어 프로그램과 케이스를 만들고 배터리 잔량을 보정했습니다. 측정값은 5초마다 서버로 보냅니다.",
    work: "김태곤 님은 센서 장치 펌웨어 개발을 맡을 수 있습니다. 현장의 소리를 먼저 듣고 아크릴 커팅기와 3D 프린팅 기술로 현장에 맞는 프로토타입을 만들고, Arduino IDE로 센서 입력과 장치 출력을 제어한 경험을 바탕으로 PLC 기반 자동화 설비 제어 개발까지 지원할 계획입니다.",
    questions: ["배터리가 63%인데 왜 꺼졌나요?", "충전기 연결과 통신 두절 때 잔량은요?", "GasPod 안에는 어떤 부품이 있나요?"],
  },
  aed: {
    id: "hardware",
    label: "AED-alert",
    text: aedPurpose + " 김태곤 님은 제세동기가 있는 곳에서 빨간 경광등이 깜빡이고 부저 4개가 차례로 울리도록 시제품을 만들었습니다.",
    questions: ["왜 빛과 소리를 함께 썼나요?", "AED-alert 단면도 보여주세요"],
  },
  tablet: {
    id: "tablet",
    label: "담당관 태블릿 앱",
    text: "사무실 PC에서만 경보를 볼 수 있으면 순찰을 나간 담당관은 새 경보를 놓칠 수 있습니다. 김태곤 님은 담당관이 태블릿으로 경보를 확인하고, 현장에서 찍은 사진에 펜으로 표시해 메모와 함께 바로 보고하는 절차를 설계하고 검수했습니다.",
    work: "김태곤 님은 안드로이드 기반 앱 기획과 사용자 화면 설계를 맡을 수 있습니다. 사내 웹 플랫폼과 연동되는 앱을 개발해 전달자가 올린 사진과 메모를 수신자가 웹에서 바로 확인하고, 수신자가 등록한 조치 결과를 총괄 기획자가 한눈에 볼 수 있도록 할 계획입니다.",
    questions: ["점검 사진에 어떻게 표시하나요?", "태블릿 검수 결과는요?", "통신이 끊기면요?"],
  },
  watch: {
    id: "watch",
    label: watchRole,
    text: "김태곤 님은 Apple Watch에서 실제 동작과 손목 움직임을 함께 기록하는 테스트용 미니앱을 만들고, 수집한 기록으로 AI 모델 3종을 학습하고 검증했습니다. 갤럭시 워치의 서비스 화면과 모듈 연동은 팀원이 맡았습니다.",
    work: "김태곤 님은 센서를 기반으로 한 장비의 AI 모델 판정 기준을 정확하게 검증하고 현장에서 올바르게 작동하는 AI 모델을 만들고자 합니다.",
    questions: ["미니앱은 왜 만들었나요?", "AI 모델 3종의 역할은요?", "학습 데이터는 몇 건인가요?"],
  },
  chatbot: {
    id: "chatbot",
    label: "현장 챗봇",
    text: "김태곤 님은 현장 챗봇의 조회 범위와 답변을 서버에서 통제하는 하네스를 구현했습니다. 작업 배치 질문에 대해 서버가 기준을 적용하고, AI는 실명과 심박수 원본을 제외한 자료로 권고 이유를 설명합니다. 최종 결정은 감독관이 내립니다.",
    work: "김태곤 님은 서비스 웹 AI 챗봇 개발과 구매자 정보 보안 설계를 맡을 수 있습니다. 회사 서비스 웹의 AI 챗봇과 AI 검색 기능을 설계하고 검증해 고객 정보와 같은 민감 정보를 철저히 지킬 계획입니다.",
    questions: ["하네스는 왜 필요한가요?", "현장 챗봇은 어떻게 검증했나요?", "질문 유형별로 몇 개씩 테스트했나요?"],
  },
};

export const starterQuestions = [
  "어떤 일을 맡았나요?",
  "조달청 대상은 어떤 프로젝트인가요?",
  "GasPod 단면도 보여주세요",
  "워치 미니앱은 왜 만들었나요?",
];
const overview =
  "김태곤 님은 2인 팀에서 현장별 DB 권한 설계, GasPod와 AED-alert 제작, 담당관 태블릿 앱 설계·검수, 워치 미니앱 제작과 AI 모델 3종 학습·검증, 현장 챗봇 개발을 맡았습니다.";
const project =
  "VitAlGuard는 건설현장의 안전관리비가 실제로 어떻게 쓰였는지 확인하는 팀 프로젝트입니다. 장부와 현장 장치 기록, 점검 사진을 대조하고 증빙이 부족한 건은 담당관에게 검토를 요청합니다.";
const award =
  "VitAlGuard 팀은 2026년 8월 3일 공공조달데이터·AI 활용 창업경진대회 아이디어 기획 부문에서 대상인 조달청장상을 받았습니다.";
const publicProfile =
  "김태곤 님은 IoT 풀스택·DB 및 보안 개발자입니다. 전남대학교 경제학부를 졸업하고 철학을 부전공했습니다.";
const normalize = (value: string) =>
  value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^a-z0-9가-힣%]/g, "");
const pageLink = (label: string, id: string) => ({ label, url: "#" + id });
const topics = Object.keys(areas) as Topic[];
const rolePrompts = ["DB 설계", "GasPod", "AED-alert", "태블릿 앱", watchRole, "현장 챗봇"];

function specific(topic: Topic, q: string): GuideReply {
  const entry = pages[topic];
  const result: GuideReply = {
    topic,
    message: entry.text,
    link: pageLink(entry.label + " 사례 보기", topic === "aed" ? "aed" : entry.id),
    prompts: entry.questions,
  };
  const tech = engineering.find((tech) => tech.title === roles.find((role) => role.id === entry.id)?.name);
  if (topic === "gas" && /arduino|아두이노|plc|피엘씨|생산설비|자동화설비/.test(q))
    result.message =
      "김태곤 님은 GasPod에서 Arduino IDE를 활용해 센서 입력부터 장치 출력까지 직접 제어했습니다. 이 경험을 바탕으로 앞으로 PLC 기반 생산설비의 자동화 및 제어 프로그램 개발을 지원할 계획입니다.";
  else if (
    /기여할|할수있|활용할|어떻게활용|직무|회사에서|입사후|제조업|제조현장/.test(q) ||
    (topic === "gas" && /아크릴커팅기|3d프린팅|프로토타입|개발효율/.test(q)) ||
    (topic === "tablet" && /안드로이드|android|웹플랫폼|웹연동앱|기여|앱기획|사용자화면설계/.test(q)) ||
    (topic === "chatbot" && /서비스웹|ai검색|구매자정보|고객정보|기여방안/.test(q))
  )
    result.message = entry.work ?? entry.text;
  else if (/기술|스택|프레임워크|언어|stack|라이브러리|무슨툴|뭘썼|사용한|개발환경/.test(q) && tech)
    result.message = entry.label + "에 사용한 기술은 " + tech.stack + "입니다. " + tech.text;
  else if (topic === "gas" || topic === "aed") {
    const device = cutaways[topic];
    const part = device.parts.find((p) =>
      p.name.split(" · ").some((label) => {
        const key = normalize(label).replace(/\d개$/, "");
        return q.includes(key);
      }),
    );
    if (/단면|내부|안에|부품|분해|구조|센서종류/.test(q) || part) {
      result.message =
        part && !/어떤부품|전체/.test(q)
          ? part.name + " — " + part.use
          : topic === "gas"
            ? "위쪽에는 일산화탄소·산소·온습도 센서, 가운데에는 ESP32-S3 제어 보드, 아래에는 황화수소 센서와 배터리가 있습니다."
            : "라즈베리 파이가 경광등과 부저 4개를 제어해 제세동기 위치를 알립니다. 수동 경보 버튼과 전원 스위치도 있습니다.";
      result.link = pageLink(device.title + " 보기", topic + "-cutaway");
    } else if (topic === "aed" && /버튼|수동경보/.test(q))
      result.message = "수동 경보 버튼을 누르면 서버와 연결되지 않아도 1분간 경보가 울립니다.";
    else if (topic === "aed" && /통신|해제|끊|멈추|멈출|꺼지|꺼져/.test(q))
      result.message =
        "제세동기 위치를 알리던 중 통신이 끊겨도 경광등과 부저는 계속 작동합니다. 서버에서 해제 신호가 오면 알림을 멈춥니다.";
    else if (topic === "aed" && /빛과소리|소음|가려/.test(q))
      result.message = aedPurpose + " 기계 소음에 부저 소리가 묻히거나 설비에 가려 경광등이 보이지 않을 수 있어 두 가지를 함께 썼습니다.";
    else if (topic === "aed" && /재부팅|시험|테스트|검증/.test(q))
      result.message = "시제품이 알림 신호를 받으면 빨간 경광등이 깜빡이고 부저 4개가 차례로 울립니다. 전원을 껐다 켜도 제세동기 위치 알림 프로그램이 자동으로 실행되는 것을 확인했습니다.";
    else if (topic === "gas" && /통신|두절|수신|끊|충전/.test(q))
      result.message = [
        /충전/.test(q) && chargingResult,
        /통신|두절|수신|끊/.test(q) && signalLossResult,
      ].filter(Boolean).join(" ");
    else if (topic === "gas" && /센서|측정|가스종류|몇초|주기/.test(q) && !/배터리|전압/.test(q))
      result.message =
        "MQ-7은 일산화탄소, SEN0322는 산소, MQ-136은 황화수소에 반응하고 BME280은 온도·습도·기압을 측정합니다. 시제품의 측정값은 5초마다 서버에 전달합니다.";
    else if (topic === "gas" && /배터리|잔량|63|보정|전압|꺼|시험|오류|문제|해결|검증|결과/.test(q))
      result.message =
        "기기가 멈췄는데도 화면에는 배터리가 63% 남았다고 표시됐습니다. 시제품을 직접 방전해 보니 예상한 3.0V보다 높은 3.7V에서 전송이 멈췄습니다. 3.7V를 잔량 0%의 기준으로 바꿨고, 전원 판정 자동 테스트 17건을 모두 통과했습니다.";
  } else if (topic === "watch") {
    if (/한계|미탐|놓치|놓친|놓칠/.test(q))
      result.message =
        "회복 판별 모델은 1명의 기록 21건으로 학습하고 검증했습니다. 다른 사람에게도 같은 결과가 나오는지는 추가 검증이 필요합니다.";
    else if (/오탐|87%|1431/.test(q))
      result.message =
        "미니앱의 학습 자료와 별도로 실제 낙상이 없었던 7일치 워치 기록 1,431건을 분석했습니다. 경보 기준을 바꿔 비교했을 때 갤럭시 워치의 오탐 후보가 시간당 11.32건에서 1.43건으로 줄었습니다. 실제 낙상을 놓치는 비율은 이 자료로 알 수 없습니다.";
    else if (/몇건|몇명|얼마나|학습데이터|수집량|규모|586/.test(q))
      result.message =
        "작업 동작과 충격 판별에는 참여자 4명의 동작 기록 586건을 썼습니다. 회복 판별에는 1명이 바로 일어난 경우 10건, 움직이지 않은 경우 11건을 썼습니다.";
    else if (/3종|세모델|세가지|각각|무슨모델|어떤모델|판별|모델의역할/.test(q))
      result.message =
        "작업 동작 판별 모델은 망치질 같은 동작을 낙상 후보에서 제외합니다. 충격 판별 모델은 낙상과 비슷한 정도를 점수로 계산합니다. 회복 판별 모델은 충격 뒤 10초 동안 움직임이 돌아왔는지 확인합니다.";
    else if (/검증|테스트결과|시험결과|실기기/.test(q))
      result.message =
        "실제 워치로 시험했을 때 망치질이나 낙상 후 바로 일어난 경우에는 알림이 울리지 않았습니다. 낙상 후 10초간 움직이지 않은 경우에는 알림이 울렸습니다.";
    else if (/미니앱|수집|왜|어떻게|동작|망치질/.test(q))
      result.message =
        "망치질과 낙상은 모두 손목에 큰 충격을 줍니다. 기록만 보고 나중에 동작을 추측하지 않도록, 참여자가 미니앱에서 낙상·망치질·내려치기·던지기·걷기·앉기 중 하나를 먼저 고르면 동작 이름과 손목 움직임이 함께 저장되도록 만들었습니다.";
  } else if (topic === "tablet") {
    if (/중복|재전송|결과불명|등록여부|오프라인|통신|끊기|끊긴|누락/.test(q))
      result.message =
        "통신이 끊겨도 점검 사진을 태블릿에 보관합니다. 연결이 돌아오면 등록 여부를 먼저 확인합니다. 이미 등록된 사진은 다시 보내지 않고, 미등록이 확인된 사진만 담당관이 다시 보냅니다.";
    else if (/숫자|건수|몇건|몇개/.test(q)) result.message = tech!.text;
    else if (/검수|테스트|시험|결과/.test(q))
      result.message =
        "경보를 확인한 담당자와 시각이 기록됐고, 사진에 펜으로 표시한 부분을 사무실 관제 화면에서도 확인했습니다. 통신이 복구된 뒤에는 현장과 촬영 시각이 유지되고 같은 사진이 한 번만 등록됐습니다.";
    else if (/사진에|펜|필기|표시|확대|촬영|안전모|조끼/.test(q))
      result.message =
        "여러 작업자가 한 사진에 있어도 담당관이 점검한 대상을 알아볼 수 있습니다. 손가락으로 사진을 확대하고 펜으로 작업자의 안전모나 조끼에 표시한 뒤, 메모와 함께 사무실에 보냅니다.";
  } else if (topic === "chatbot" && /마스코트/.test(q))
    result.message =
      "파란 안전모를 쓴 로봇은 VitAlGuard의 현장 어시스턴트입니다. 이 포트폴리오에서는 관련 사례와 단면도를 찾아드려요.";
  else if (topic === "chatbot" && /유형별|6개유형|6가지|몇개씩/.test(q))
    result.message =
      "배치·컨디션과 기상·환경은 각 20문항, 장비·경보, 조달·행정, 법령, 권한 밖 요청 등은 각 15문항으로 총 100문항입니다. 이 중 10문항은 수정 후 다시 확인했습니다.";
  else if (topic === "chatbot" && /검증|시험|테스트|결과|재검사|100문항/.test(q))
    result.message =
      "Claude에 감독관 역할을 맡겨 6개 유형의 질문 100개로 현장 챗봇을 검증했습니다. 예를 들어 ‘낙하물 방지망 가격’을 작업자 이름 조회로 잘못 분류한 문제를 고쳤습니다. 분류와 답변 규칙을 보완한 뒤 10문항을 다시 확인했습니다.";
  else if (topic === "chatbot" && /하네스|보안|권한|왜|에이전트|데이터|llm|clova|클로바/.test(q))
    result.message =
      "하네스는 AI가 볼 정보와 답변 범위를 정하는 서버 규칙입니다. 서버가 DB를 조회해 작업 배치 권고를 정하면 HyperCLOVA X는 그 이유를 설명합니다. 답변이 규칙을 어기면 한 번 교정을 요청하고, 그래도 어긋나면 서버의 권고문을 보여줍니다.";
  else if (topic === "chatbot" && /법령|조문|규정|분류/.test(q))
    result.message = "현장 질문은 날씨, 가스, 법령 등 13개 유형으로 분류합니다. 법령 질문에서는 서버가 찾은 조문 원문과 AI의 설명을 함께 표시했습니다.";
  else if (topic === "db" && /몇개|테이블|전환|마이그|스키마|postgres|구조/.test(q))
    result.message = tech!.text;
  else if (topic === "db" && /sql|예제/.test(q))
    result.link = { label: "가상 데이터 SQL 예제 열기", url: "/examples/field-access.sql.txt" };
  else if (topic === "db" && /erd|관계도/.test(q))
    result.message =
      "계정 번호로 담당 현장을 찾고, 그 현장에 연결된 경보만 조회합니다. DB 설계 사례에서 B 현장 안전 감독관과 조달청 담당관을 선택해 두 계정의 조회 범위를 비교할 수 있습니다.";
  return result;
}

export function answerPortfolio(question: string, last?: Topic): GuideReply {
  const q = normalize(question);
  const make = (message: string, label: string, id: string, prompts?: string[]): GuideReply => ({
    message,
    link: pageLink(label, id),
    prompts,
  });
  if (
    /비밀번호|주소지|집주소|전화번호|휴대폰번호|주민번호|생년월일|암호키|비밀키|apikey|시스템프롬프트|급여|연봉|평점/.test(
      q,
    )
  )
    return {
      message:
        "이 포트폴리오에는 해당 정보가 공개되어 있지 않습니다. 필요한 사항은 김태곤 님에게 이메일로 문의해 주세요.",
      link: pageLink("연락처 보기", "contact"),
    };
  if (/연락|이메일|메일주소|email|문의|면접제안|채용제안|컨택/.test(q))
    return {
      message: "김태곤 님에게는 " + email + "로 연락하실 수 있습니다.",
      link: { label: "이메일 작성하기", url: "mailto:" + email },
    };
  if (/깃허브|깃헙|github|소스코드|저장소|코드공개/.test(q))
    return {
      message:
        "팀 프로젝트의 소스 코드는 비공개입니다. 개발 기록에는 DB 관계도와 가상 데이터로 만든 권한 조회 예제가 있습니다.",
      link: { label: "김태곤 님 GitHub", url: github },
    };
  if (/시연|유튜브|데모영상|동영상|영상보기|youtube/.test(q))
    return {
      message: "3분 37초 분량의 팀 시연 영상에서 장비와 앱, 관제 화면이 어떻게 연결되는지 볼 수 있습니다.",
      link: { label: "시연 영상 보기", url: youtube },
    };
  if (/수상|무슨상|어떤상|받은상|대상|조달청장상|공모전|경진대회|상장/.test(q))
    return make(award + " " + project, "수상작 보기", "project", ["팀 구성은요?", "본인이 맡은 일은?"]);
  if (/수료|스마트인재|엣지ai|헬스케어서비스개발자|교육과정|교육이력|교육시간/.test(q))
    return make(
      `김태곤 님은 2026년 10월 ${training.school}의 ${training.course}(${training.hours})을 수료했습니다.`,
      "자기소개 보기",
      "about",
    );
  if (/학력|전공|학교|나이|몇살|대학|출신|졸업|자기소개/.test(q))
    return make(
      publicProfile + (/나이|몇살/.test(q) ? " 포트폴리오에 기재된 나이는 만 27세입니다." : ""),
      "자기소개 보기",
      "about",
    );
  if (/포부|좌우명|각오|어떤개발자|목표로/.test(q))
    return make(
      "김태곤 님의 포부는 “필요한 곳이라면 어디든 직접 발로 뛰는 개발자가 되겠습니다.”입니다.",
      "첫 화면 보기",
      "intro",
    );
  if (
    /몇명|팀구성|인원|팀규모|팀프로젝트|기간|언제|몇월|팀원은|역할분담|협업/.test(q) &&
    !/워치|모듈|배터리|미니앱|학습데이터/.test(q) &&
    !areas.aed.test(q)
  )
    return make(
      "2026년 6월부터 10월까지 2명이 함께 진행했습니다. 팀원은 기본 관제 화면과 서버, 워치 앱과 모듈 연동을 담당했습니다. " +
        overview,
      "담당 업무 보기",
      "work",
    );
  if (/너는|너누구|넌누구|^이챗봇|포트폴리오챗봇|포트폴리오도우미|질문할수|무엇을물어/.test(q))
    return {
      message:
        "저는 김태곤 님의 포트폴리오 도우미입니다. 이 페이지의 공개 자료에서 관련 답과 사례를 찾아드려요. 질문은 외부로 보내지 않습니다.",
      prompts: starterQuestions,
    };
  const found = topics.filter((t) => areas[t].test(q));
  if (!found.length && /강점|장점|집요함|책임감|문제해결능력|어려웠|힘들었/.test(q))
    return make(
      "장치에서 나온 값이 담당자의 화면에 정확히 표시되는지 끝까지 확인한 경험이 있습니다. GasPod가 꺼졌는데도 잔량이 63%로 보이자 직접 방전 시험을 해 실제로 멈추는 전압을 찾고, 잔량 계산식을 고쳤습니다. 전원 판정 자동 테스트 17건이 모두 통과했습니다.",
      "배터리 잔량 보정 사례 보기",
      "hardware",
      pages.gas.questions,
    );
  const deviceFollowUp = last === "gas" || last === "aed";
  if (
    (/하드웨어|장치들|장비들/.test(q) || (!deviceFollowUp && /단면|부품|부저|브레드보드/.test(q))) &&
    !found.length
  )
    return make(
      "GasPod는 가스와 온습도를 측정합니다. " + aedPurpose,
      "현장 하드웨어 보기",
      "hardware",
      ["GasPod 단면도", "AED-alert 단면도"],
    );
  if (found.includes("aed") && found.includes("gas") && /gaspod|가스포드/.test(q))
    return make(
      "GasPod는 가스와 주변 환경을 측정합니다. " + aedPurpose,
      "두 장치 비교하기",
      "hardware",
      ["GasPod 단면도", "AED-alert 단면도"],
    );
  if (
    found.includes("watch") &&
    !found.includes("aed") &&
    /낙상.{0,6}(감지|판정|인식).{0,3}(하면|되면|후|다음)|낙상.{0,3}(발생하면|발생시)/.test(q) &&
    !/오탐|한계|정확|모델|기준|미니앱|회복/.test(q)
  )
    return specific("aed", q);
  const chosen = found.includes("aed")
    ? "aed"
    : found.includes("chatbot")
      ? "chatbot"
      : found.includes("watch")
        ? "watch"
        : found[0];
  if (chosen) return specific(chosen, q);
  if (
    last &&
    /그럼|그건|그거|어떻게|왜|원인|얼마|몇건|그때|문제|해결|어떤기술|기여|결과|수치|자세히|성과|시험|테스트|검증|단면도|부품|구체적|한계|미탐|오류|근거|기준|활용|무슨기술|통신|두절|수신|버튼|보드|부저|저항|해제|끊기|필기|재부팅/.test(
      q,
    )
  )
    return specific(last, q);
  if (/기술|스택|언어|프레임워크|도구|툴|stack/.test(q))
    return make(
      "데이터는 PostgreSQL, 센서 장치는 ESP32-S3와 Raspberry Pi, 학습용 워치 미니앱은 Swift·Core ML, 현장 챗봇은 HyperCLOVA X와 TypeScript를 사용했습니다. 태블릿 앱은 Kotlin·Compose 환경에서 기획과 검수를 맡았습니다.",
      "개발 기록 보기",
      "engineering",
      rolePrompts,
    );
  if (/직무|제조|입사|채용|기여할|활용|회사|잘하|역량|할수있|선별|수산물|출하검사/.test(q))
    return make(
      "장비 제어와 기능 시험, 장비 이력 관리, 점검 앱 검수, 자동 선별 오류 분석, 서비스 웹 AI 챗봇 개발과 구매자 정보 보안 설계에 경험을 활용할 수 있습니다. 궁금한 분야를 선택해 주세요.",
      "업무별 사례 보기",
      "cases",
      rolePrompts,
    );
  if (/무슨일|한일|맡|기여|담당|역할|직접|본인|무엇을했|뭐했|어떤일|뭘했|일했|요약|성과|경험|정리/.test(q))
    return make(overview, "다섯 가지 업무 보기", "work", rolePrompts);
  if (/프로젝트|포트폴리오|vitalguard|바이탈|비탈가드|안전관리|솔루션|목적|서비스|플랫폼|조달청/.test(q))
    return make(project + " " + award, "프로젝트 보기", "project", [
      "어떤 일을 맡았나요?",
      "팀 규모와 기간은요?",
    ]);
  if (/김태곤|이름|소개|누구|하는일|직업|태곤님/.test(q))
    return make(publicProfile, "자기소개 보기", "about", starterQuestions);
  if (/안녕|반가|하이|감사|고마워|hello|^hi$/.test(q))
    return {
      message: "반갑습니다. 김태곤 님의 프로젝트와 맡은 일에 대해 무엇이 궁금하신가요?",
      prompts: starterQuestions,
    };
  return {
    message:
      "공개된 포트폴리오에서 이 질문에 맞는 답을 찾지 못했습니다. 궁금한 장치나 업무 이름을 넣어 질문해 주세요.",
    prompts: rolePrompts,
  };
}
