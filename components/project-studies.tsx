import { assets } from "@/content/assets";
import { ImageGallery } from "./image-gallery";
import { UiIcon } from "./ui-icon";

// 농넷 경제모형 검증 기록 (2026-10-18). 두 열은 2023–2025년 동일 모형의 내부 평가다.
const forecastErrors = [
  { crop: "배추", autumn: "11.53", year: "14.83" },
  { crop: "무", autumn: "13.51", year: "14.78" },
  { crop: "양파", autumn: "2.74", year: "7.26" },
  { crop: "깐마늘", autumn: "5.53", year: "5.22" },
  { crop: "건고추", autumn: "6.30", year: "13.62" },
];

export function ProjectStudies() {
  return (
    <>
      <div className="study-pair">
        <article className="work-study">
          <p className="study-context">VitAlGuard · 시장조사와 사업계획서</p>
          <h3>발주기관과 시공사에 서로 다른 과금 방식을 제안했습니다</h3>
          <div className="study-exhibit">
            <ImageGallery images={[assets.revenueProposal]} />
          </div>
          <p>국내 AI 안전 솔루션 6개사의 공개 자료를 영상 감지, 생체 측정, 가스 감지 항목으로 비교했습니다. 우리 팀은 현장 기록을 안전관리비 지출 서류와 대조하는 기능에 집중했습니다.</p>
          <p>저는 기관 회신에서 플랫폼 이용료만 청구할 때의 제약을 확인했습니다. 사업계획서와 발표자료에는 발주기관용 연간 구독과 시공사용 현장별 월 임대안을 나눠 담았습니다. 후속 기획에서는 제조·건설기업 대표가 여러 현장의 안전 현황과 근태 보고를 함께 보는 월 구독안을 제안했습니다.</p>
        </article>
        <article className="work-study">
          <p className="study-context">VitAlGuard · HyperCLOVA X</p>
          <h3>현장 관리자가 안전 규정을 물으면 답변의 근거를 함께 보여줍니다</h3>
          <div className="study-exhibit">
            <ImageGallery images={[assets.lawChat]} />
          </div>
          <p>현장 날씨와 안전 규정을 묻는 챗봇을 만들었습니다. 날씨는 서버에서 조회한 수치를 모델에 전달했고, 법령 질문에는 관리자가 설명과 조문 원문을 한 화면에서 확인할 수 있게 했습니다.</p>
          <p>검수 중 공고문에서 위험작업을 찾아 달라는 요청이 작업자 조회로 분류됐습니다. 질문이 어느 기능으로 연결됐는지 확인하고, 본선 발표에는 실제로 답을 확인한 법령 질의 화면을 실었습니다.</p>
        </article>
      </div>

      <article className="forecast-study" id="농넷">
        <div>
          <p className="study-context">농넷 가격예측 해커톤 · 2026.10</p>
          <h3>건고추 예측은 어느 기간에 평가하느냐에 따라 달랐습니다</h3>
          <p>Python으로 농산물 다섯 품목의 도매가격 예측을 검토했습니다. 같은 3년의 자료에서도 건고추 오차는 가을 6.30%, 연중 13.62%였고 깐마늘은 두 기간 모두 5%대였습니다. 기술서에 품목별 오차와 평가 기간을 함께 기록했습니다.</p>
        </div>
        <table className="forecast-table">
          <caption>평균 절대백분율오차(MAPE, %)</caption>
          <thead><tr><th scope="col">품목</th><th scope="col">가을</th><th scope="col">연중</th></tr></thead>
          <tbody>{forecastErrors.map(({ crop, autumn, year }) => (
            <tr key={crop}><th scope="row">{crop}</th><td>{autumn}</td><td>{year}</td></tr>
          ))}</tbody>
        </table>
        <p className="forecast-note">2023–2025년 자체 평가. 가을 구간의 예측 기준일은 매년 10월 26일~11월 8일입니다. 일별 예측 10개와 순별 예측 2개에 같은 비중을 뒀습니다.</p>
      </article>
      <a className="inline-action study-pdf" href="/files/kim-taegon-projects.pdf" download="김태곤_프로젝트_포트폴리오.pdf">
        프로젝트 포트폴리오 다운로드 (PDF, 3쪽)<UiIcon name="arrow" />
      </a>
    </>
  );
}
